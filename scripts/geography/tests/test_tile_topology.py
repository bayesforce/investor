import gzip
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

import mapbox_vector_tile
from shapely.geometry import box, mapping, shape, Polygon
from shapely import union_all

sys.path.insert(0, str(Path(__file__).parents[1]))
from tile_topology import borders_from_cells, encode_tile


def cell(geometry, path):
    return {'geometry': mapping(geometry), 'properties': {'path': json.dumps(path)}}


class TileTopologyTests(unittest.TestCase):
    def test_oversized_tiles_are_rejected_before_publication(self):
        raw=mapbox_vector_tile.encode([{'name':'cells','features':[cell(box(0,0,100,100),[[0,'A','A']])]}])
        with patch('tile_topology.MAX_TILE_VERTICES',1):
            with self.assertRaisesRegex(ValueError,'rendering budget'):
                encode_tile(((0,0,0),raw))
    def test_diagonal_cell_edges_survive_floating_point_midpoint_rounding(self):
        polygon = Polygon([(0, 0), (97, 11), (51, 101)])
        borders = borders_from_cells([cell(polygon, [[0, 'A', 'A']])])
        self.assertAlmostEqual(sum(shape(b['geometry']).length for b in borders), polygon.length)

    def test_quantized_borders_use_fill_edges_and_one_shared_segment(self):
        cells = [cell(box(0, 0, 100, 100), [[0, 'A', 'A'], [1, 'a', 'a']]),
                 cell(box(100, 0, 200, 100), [[0, 'A', 'A'], [1, 'b', 'b']])]
        borders = borders_from_cells(cells)
        edges = union_all([shape(c['geometry']).boundary for c in cells])
        self.assertEqual(union_all([shape(b['geometry']) for b in borders]).difference(edges).length, 0)
        internal = next(b for b in borders if b['properties']['adminLevel'] == 1)
        self.assertEqual(shape(internal['geometry']).length, 100)

    def test_same_owner_cell_seam_is_not_a_visible_boundary(self):
        borders = borders_from_cells([cell(box(0, 0, 100, 100), [[0, 'A', 'A']]),
                                      cell(box(100, 0, 200, 100), [[0, 'A', 'A']])])
        self.assertEqual(sum(shape(b['geometry']).length for b in borders), 600)

    def test_final_tile_replaces_independently_quantized_lines_and_keeps_labels(self):
        raw = mapbox_vector_tile.encode([
            {'name': 'cells', 'features': [cell(box(0, 0, 100, 100), [[0, 'A', 'A']])]},
            {'name': 'borders', 'features': [{'geometry': {'type': 'LineString', 'coordinates': [[200, 0], [200, 100]]}, 'properties': {'adminLevel': 0}}]},
            {'name': 'region-labels', 'features': [{'geometry': {'type': 'Point', 'coordinates': [50, 50]}, 'properties': {'name': 'A'}}]}
        ])
        _, encoded, stats = encode_tile(((0, 0, 0), raw))
        result = mapbox_vector_tile.decode(gzip.decompress(encoded))
        self.assertEqual(shape(result['borders']['features'][0]['geometry']).bounds, (0, 0, 100, 100))
        self.assertEqual(result['region-labels']['features'][0]['properties']['name'], 'A')
