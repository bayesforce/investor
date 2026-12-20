import json
from pathlib import Path
import sys
import unittest

import numpy as np
from shapely import coverage_is_valid, bounds,union_all
from shapely.geometry import Polygon,box,mapping,MultiPolygon

sys.path.insert(0,str(Path(__file__).parents[1]))
from projected_coverage import prepare_coverage,project,unproject,split_touching_holes


def feature(geometry,identifier):
    return {'geometry':mapping(geometry),'properties':{
        'path':json.dumps([[0,identifier,identifier]]),'lineage':f'|{identifier}|'}}


class ProjectedCoverageTests(unittest.TestCase):
    def test_touching_coastal_holes_keep_their_area_and_administrative_owners(self):
        hole=Polygon([(0,0),(2,1),(1,2)])
        coast=Polygon([(0,0),(8,0),(8,8),(0,8)],holes=[list(hole.exterior.coords)])
        island=MultiPolygon([hole,Polygon([(-2,-2),(0,0),(-2,0)])])
        inputs=[feature(island,'A'),feature(coast,'B')]
        output,geometries=split_touching_holes(inputs,[island,coast])
        self.assertTrue(coverage_is_valid(geometries))
        for identifier,original in [('A',island),('B',coast)]:
            owned=[g for f,g in zip(output,geometries) if json.loads(f['properties']['path'])[0][1]==identifier]
            self.assertEqual(union_all(owned).symmetric_difference(original).area,0)

    def test_pixel_projection_round_trips_and_clips_the_mercator_limit(self):
        points=np.array([[-179,-80],[0,0],[77,28],[120,80]])
        np.testing.assert_allclose(unproject(project(points)),points,atol=1e-10)
        _,geometries=prepare_coverage([feature(box(0,84,10,89),'A')])
        self.assertTrue(np.isfinite(bounds(geometries)).all())
        self.assertTrue(coverage_is_valid(geometries))

    def test_near_coincident_borders_remain_a_shared_projected_partition(self):
        epsilon=1e-8
        cells=[feature(Polygon([(0,60),(1,61),(0,61)]),'A'),
               feature(Polygon([(0,60),(1,61),(1,61-epsilon),(0,60-epsilon)]),'B'),
               feature(Polygon([(0,60-epsilon),(1,61-epsilon),(1,60)]),'C')]
        output,geometries=prepare_coverage(cells)
        self.assertTrue(coverage_is_valid(geometries))
        self.assertTrue(all(entry[1] in ['A','B','C'] for f in output for entry in json.loads(f['properties']['path'])))
