"""Normalize shared display cells once in Web Mercator before generalization.

Nonlinear projection and floating point round-off can invert microscopic source
slivers. Snap-round and re-node the shared graph, retaining common ownership in
the rare overlapping display faces. Canonical source geography is unchanged.
"""
import json
from collections import defaultdict
import numpy as np
from shapely import (coverage_is_valid, get_parts, intersection, make_valid,
                     polygonize, set_precision, transform, union_all,
                     constrained_delaunay_triangles)
from shapely.geometry import box, shape
from shapely.strtree import STRtree

from leaf_topology import common_path

LIMIT = 85.0511287798066
# Sixteen times finer than the finest current MVT coordinate grid (zoom 8,
# extent 4096). Binary fixed point avoids retaining meaningless micro-slivers.
def world_scale_for_zoom(tile_zoom):
    return 2 ** (tile_zoom + 16)  # MVT's 12 extent bits plus 4 guard bits.


WORLD_SCALE = world_scale_for_zoom(8)
DISPLAY_GRID = 1 / WORLD_SCALE


def project(coordinates,world_scale=WORLD_SCALE):
    lon, lat = coordinates[:,0], coordinates[:,1]
    return np.column_stack(((lon+180)/360,
                            (1-np.arcsinh(np.tan(np.radians(lat)))/np.pi)/2)) * world_scale


def unproject(coordinates,world_scale=WORLD_SCALE):
    x,y=coordinates[:,0]/world_scale,coordinates[:,1]/world_scale
    return np.column_stack((x*360-180,np.degrees(np.arctan(np.sinh(np.pi*(1-2*y))))))


def polygonal(geometry):
    if geometry.geom_type in ('Polygon','MultiPolygon'):
        return geometry
    return union_all([part for part in get_parts(geometry)
                      if part.geom_type in ('Polygon','MultiPolygon')])


def dissolve_paths(features,geometries):
    """Adjacent cells with identical ancestry have no visible internal edge."""
    groups=defaultdict(list)
    properties={}
    for feature,geometry in zip(features,geometries):
        key=(feature['properties']['path'],feature['properties'].get('coverageConflict',0))
        groups[key].append(geometry)
        properties[key]=feature['properties']
    return ([{'properties':properties[key]} for key in groups],
            np.array([parts[0] if len(parts)==1 else union_all(parts) for parts in groups.values()],dtype=object))


def split_touching_holes(features,geometries):
    """Normalize valid OGC rings that the coverage model cannot simplify.

    CDT introduces no new boundary vertices. Adjacent owners keep matching
    edges, and these interior triangles retain the original ownership path.
    """
    output,parts=[],[]
    for feature,geometry in zip(features,geometries):
        polygons=list(get_parts(geometry))
        touching=[any(not polygon.exterior.intersection(ring).is_empty
                      for ring in polygon.interiors) for polygon in polygons]
        if not any(touching):
            output.append(feature);parts.append(geometry)
            continue
        for polygon,needs_split in zip(polygons,touching):
            triangles=get_parts(constrained_delaunay_triangles(polygon)) if needs_split else [polygon]
            for triangle in triangles:
                output.append(feature);parts.append(triangle)
    return output,np.array(parts,dtype=object)


def prepare_coverage(features,world_scale=WORLD_SCALE):
    original=np.array([shape(f['geometry']) for f in features],dtype=object)
    clipped=intersection(original,box(-180,-LIMIT,180,LIMIT))
    projected=make_valid(transform(clipped,lambda coordinates:project(coordinates,world_scale)))
    pairs=[(f,polygonal(g)) for f,g in zip(features,projected)]
    pairs=[(f,g) for f,g in pairs if not g.is_empty]
    features=[f for f,_ in pairs]
    # Integer-valued world coordinates avoid floating collinearity failures.
    # Input precision stays sixteen times finer than the finest encoded tile,
    # including when another administrative depth increases the tile zoom.
    geometries=set_precision(np.array([g for _,g in pairs],dtype=object),1.0)
    geometries=set_precision(geometries,0.0)
    if coverage_is_valid(geometries):
        features,geometries=dissolve_paths(features,geometries)
        features,geometries=split_touching_holes(features,geometries)
        if coverage_is_valid(geometries):
            return features,geometries
    else:
        features,geometries=split_touching_holes(features,geometries)
        if coverage_is_valid(geometries):
            return features,geometries
    tree=STRtree(geometries)
    lines=[part for geometry in geometries for part in get_parts(geometry.boundary)]
    # Fixed-precision OverlayNG uses snap-rounding noding, including near-node
    # intersections created by projection. Floating noding alone is inadequate
    # for sub-millimetre source slivers on a world-sized coordinate domain.
    network=union_all(lines,grid_size=1.0)
    output,faces=[],[]
    for face in get_parts(polygonize(get_parts(network))):
        owners=tree.query(face.representative_point(),predicate='covered_by')
        if not len(owners):
            continue
        properties=dict(features[int(owners[0])]['properties'])
        if len(owners)>1:
            paths=[json.loads(features[int(i)]['properties']['path']) for i in owners]
            path=common_path(paths)
            properties.update(path=json.dumps(path,separators=(',',':')),
                              lineage=''.join(f'|{entry[1]}|' for entry in path))
            if any(path != paths[0] for path in paths[1:]):
                properties['coverageConflict']=1
        output.append({'properties':properties})
        faces.append(face)
    geometries=np.array(faces,dtype=object)
    output,geometries=dissolve_paths(output,geometries)
    output,geometries=split_touching_holes(output,geometries)
    # Quantization is complete. Do not carry the rounding precision model into
    # coverage validation/simplification, where subsequent geometric predicates
    # must inspect the existing shared coordinates without rounding them again.
    geometries=set_precision(geometries,0.0)
    if not coverage_is_valid(geometries):
        from shapely import coverage_invalid_edges
        bad=coverage_invalid_edges(geometries)
        invalid=[g for g in bad if not g.is_empty]
        raise ValueError(f'Projected display graph is not a valid coverage ({len(invalid)} edges; {invalid[0].wkt[:200]})')
    return output,geometries
