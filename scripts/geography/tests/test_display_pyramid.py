import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest

import numpy as np
from shapely import coverage_is_valid
from shapely.geometry import Polygon, mapping, shape

sys.path.insert(0,str(Path(__file__).parents[1]))
from display_pyramid import write_zoom_cells, zoom_for_depth, simplify_coverage, pixel_tolerance


class DisplayPyramidTests(unittest.TestCase):
    def test_the_finest_coverage_keeps_its_source_geometry(self):
        geometries=np.array([Polygon([(0,0),(1,0),(1,1),(0,1)])],dtype=object)
        self.assertIs(simplify_coverage(geometries,8,8),geometries)

    def test_shared_simplification_keeps_both_sides_of_a_border_matched(self):
        shared=[(1,0),(1.001,.25),(.999,.5),(1.001,.75),(1,1)]
        geometries=[Polygon([(0,0),*shared,(0,1)]),Polygon([*shared,(2,1),(2,0)])]
        cells=[]
        for depth in [0,1,2]:
            for index,geometry in enumerate(geometries):
                path=[[0,str(index),str(index)]]
                cells.append({'type':'Feature','geometry':mapping(geometry),
                              'properties':{'displayLevel':depth,'path':json.dumps(path),'lineage':f'|{index}|'}})
        original=json.dumps(cells)
        with TemporaryDirectory() as folder:
            output=Path(folder)/'cells.jsonl'
            report=write_zoom_cells(cells,output,8)
            features=[json.loads(line) for line in output.read_text().splitlines()]
        self.assertEqual(json.dumps(cells),original)
        self.assertEqual([row['depth'] for row in report],[0,0,0,1,1,1,2,2,2])
        for zoom in range(9):
            parts=[shape(f['geometry']) for f in features if f['properties']['displayZoom']==zoom]
            self.assertTrue(coverage_is_valid(parts),zoom)
            self.assertEqual(parts[0].intersection(parts[1]).area,0)
            self.assertGreater(parts[0].boundary.intersection(parts[1].boundary).length,0)
        self.assertLess(sum(len(shape(f['geometry']).exterior.coords) for f in features if f['properties']['displayZoom']==0),sum(len(g.exterior.coords) for g in geometries))

    def test_finer_depths_get_their_own_reveal_scale(self):
        self.assertEqual([zoom_for_depth(d) for d in range(4)],[0,3,6,9])
        for depth in range(1,5):
            self.assertEqual(pixel_tolerance(zoom_for_depth(depth)),1.2)
            self.assertEqual(pixel_tolerance(zoom_for_depth(depth)+1),.6)
