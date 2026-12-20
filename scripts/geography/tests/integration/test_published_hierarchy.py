"""Validate global rollups and the actual cell/border vector tiles after a build."""
import gzip
import json
import math
import os
from pathlib import Path
import unittest
from collections import defaultdict

from shapely.geometry import shape
from shapely import union_all, get_parts
from shapely.strtree import STRtree
from pmtiles.reader import Reader, MmapSource
import mapbox_vector_tile

ROOT=Path(__file__).resolve().parents[4]
CACHE=Path(os.environ.get('INVESTOR_GEOGRAPHY_CACHE',str(Path.home()/'.cache/investor/geography')))


def off_network_length(geometry, network, index):
    """The same one-grid-unit corridor check without buffering a whole tile.

    Exact shared arcs need no tolerance. Only unmatched fragments query nearby
    arcs; edges farther than one unit cannot affect their buffered coverage.
    """
    remaining=geometry.difference(network)
    if remaining.length<1:
        return remaining.length
    uncovered=0
    for part in get_parts(remaining):
        nearby=index.query(part,predicate='dwithin',distance=1)
        corridor=union_all(index.geometries[nearby]).buffer(1)
        uncovered+=part.difference(corridor).length
    return uncovered


class PublishedHierarchyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest=json.loads((ROOT/'frontend/src/lib/data/economic-atlas/geography/mapManifest.json').read_text())
        cls.cells=json.loads((CACHE/'cells-harmonized.geojson').read_text())['features']
        cls.maximum=max(f['properties']['displayLevel'] for f in cls.cells)
        cls.leaves=[f for f in cls.cells if f['properties']['displayLevel']==cls.maximum]
        cls.parents={}
        for key in ['countries','regions','india-districts']:
            for feature in json.loads((CACHE/f'{key}-harmonized.geojson').read_text())['features']:
                cls.parents[feature['properties']['placeId']]=feature

    def test_every_global_parent_is_exactly_its_leaf_union(self):
        descendants=defaultdict(list)
        for feature in self.leaves:
            for _,place_id,_ in json.loads(feature['properties']['path']):
                descendants[place_id].append(shape(feature['geometry']))
        self.assertGreater(len(descendants),5000)
        for place_id, parts in descendants.items():
            parent=shape(self.parents[place_id]['geometry'])
            self.assertLess(parent.symmetric_difference(union_all(parts)).area,1e-9,place_id)

    def test_all_world_countries_have_accepted_cells(self):
        ids={entry[1] for f in self.leaves for entry in json.loads(f['properties']['path']) if entry[0]==0}
        countries=json.loads((ROOT/'frontend/src/lib/data/economic-atlas/geography/worldPlaces.json').read_text())
        self.assertEqual(ids,{country['id'] for country in countries})

    def test_world_country_footprints_are_identical_at_every_display_depth(self):
        countries=defaultdict(lambda: defaultdict(list))
        for feature in self.cells:
            for level, place_id, _ in json.loads(feature['properties']['path']):
                if level==0:
                    countries[place_id][feature['properties']['displayLevel']].append(shape(feature['geometry']))
        for place_id, depths in countries.items():
            finest=union_all(depths[self.maximum])
            for depth, parts in depths.items():
                self.assertLess(union_all(parts).symmetric_difference(finest).area,1e-9,(place_id,depth))

    def test_border_segments_are_stored_once(self):
        features=json.loads((CACHE/'borders-harmonized.geojson').read_text())['features']
        seen=set()
        for feature in features:
            geometry=shape(feature['geometry'])
            lines=list(geometry.geoms) if geometry.geom_type=='MultiLineString' else [geometry]
            for line in lines:
                coords=list(line.coords)
                for a,b in zip(coords,coords[1:]):
                    key=(a,b) if a<b else(b,a)
                    self.assertNotIn(key,seen,'a boundary segment must not be drawn at two levels')
                    seen.add(key)
        self.assertGreater(len(seen),10000)

    def test_decoded_tiles_use_the_same_edges_for_ancestor_fills_and_borders(self):
        archive=next(a for a in self.manifest['archives'] if a['id']=='countries')
        with (ROOT/'frontend/static'/archive['file']).open('rb') as stream:
            reader=Reader(MmapSource(stream))
            # India/Pakistan seam, Delhi, Pune, France/Germany, US/Canada, Brazil.
            points=[(74.6,31.5),(77.15,28.65),(73.85,18.52),(7.7,48.6),(-123,49),(-47,-16)]
            seen=set()
            for zoom in [0,2,3,4,5,6,7,8]:
                for lon,lat in points:
                    x=int((lon+180)/360*2**zoom)
                    y=int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*2**zoom)
                    if (zoom,x,y) in seen:continue
                    seen.add((zoom,x,y))
                    raw=reader.get(zoom,x,y)
                    self.assertIsNotNone(raw)
                    if raw[:2]==b'\x1f\x8b':raw=gzip.decompress(raw)
                    tile=mapbox_vector_tile.decode(raw)
                    cells=tile['cells']['features']
                    cell_edges=union_all([shape(f['geometry']).boundary for f in cells])
                    cell_index=STRtree(get_parts(cell_edges))
                    interior=shape({'type':'Polygon','coordinates':[[[1,1],[4095,1],[4095,4095],[1,4095],[1,1]]]})
                    for feature in tile.get('borders',{}).get('features',[]):
                        line=shape(feature['geometry']).intersection(interior)
                        # Geometry comes from the same arcs; a one-grid-unit
                        # envelope accounts for integer clipping at tile edges.
                        self.assertLess(off_network_length(line,cell_edges,cell_index),1,(zoom,lon,lat))
                    borders=union_all([shape(f['geometry']) for f in tile.get('borders',{}).get('features',[])])
                    border_index=STRtree(get_parts(borders))
                    parents=defaultdict(list)
                    for feature in cells:
                        for _,place_id,_ in json.loads(feature['properties']['path']):
                            parents[place_id].append(shape(feature['geometry']))
                    for place_id,parts in parents.items():
                        boundary=union_all(parts).boundary.intersection(interior)
                        self.assertLess(off_network_length(boundary,borders,border_index),1,(zoom,place_id,'missing border'))
                    if zoom<6:
                        self.assertTrue(all(all(entry[0]<2 for entry in json.loads(f['properties']['path'])) for f in cells))
                    if zoom<3:
                        self.assertTrue(all(all(entry[0]==0 for entry in json.loads(f['properties']['path'])) for f in cells))
                    if zoom==3:
                        self.assertTrue(any(any(entry[0]==1 for entry in json.loads(f['properties']['path'])) for f in cells))
                    if zoom==6 and (lon,lat)==(73.85,18.52):
                        self.assertTrue(any(any(entry[0]==2 for entry in json.loads(f['properties']['path'])) for f in cells))
