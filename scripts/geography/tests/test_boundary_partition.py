"""Small deterministic tests for the display hierarchy's geometry rules."""
from pathlib import Path
import sys
import unittest
from shapely.geometry import box, LineString
from shapely import union_all

sys.path.insert(0, str(Path(__file__).parents[1]))
from harmonize_boundaries import partition_children, area_geometry, conform_complete_coverage


class BoundaryPartitionTests(unittest.TestCase):
    def test_complete_child_coverage_does_not_retain_a_coarse_parent_strip(self):
        parent = box(0, 0, 10, 10)
        children, residual, changes = conform_complete_coverage(parent, [
            ('north', box(1, 5, 10, 10)), ('south', box(1, 0, 10, 5))])
        self.assertTrue(residual.is_empty)
        self.assertEqual(union_all([g for _, g in children]).symmetric_difference(parent).area, 0)
        self.assertEqual(children[0][1].intersection(children[1][1]).area, 0)
        self.assertTrue(all(g.intersects(box(0, 0, .5, 10)) for _, g in children))
        self.assertEqual(len(changes), 2)

    def test_explicit_missing_coverage_and_detached_islands_are_not_fabricated(self):
        parent = union_all([box(0, 0, 10, 10), box(20, 0, 21, 1)])
        unavailable = box(0, 0, 1, 10)
        children, residual, changes = conform_complete_coverage(parent,
            [('known', box(1, 0, 10, 10))], unavailable)
        self.assertEqual(changes, [])
        self.assertEqual(residual.area, 11)
        self.assertEqual(children[0][1].area, 90)

    def test_children_stay_inside_the_parent_mask(self):
        original = box(-2, 2, 5, 8)
        parent = box(0, 0, 10, 10)
        children, residual = partition_children(parent, [('a', original)])
        self.assertEqual(children[0][1].difference(parent).area, 0)
        self.assertEqual(original.bounds, (-2, 2, 5, 8))
        self.assertEqual(union_all([children[0][1], residual]).symmetric_difference(parent).area, 0)

    def test_overlapping_siblings_form_a_stable_partition(self):
        parent = box(0, 0, 10, 10)
        entries = [('b', box(4, 0, 10, 10)), ('a', box(0, 0, 6, 10))]
        first, missing = partition_children(parent, entries)
        second, _ = partition_children(parent, list(reversed(entries)))
        self.assertTrue(missing.is_empty)
        self.assertEqual(first[0][1].intersection(first[1][1]).area, 0)
        self.assertEqual([(key, value.wkt) for key, value in first], [(key, value.wkt) for key, value in second])

    def test_unassigned_coverage_is_retained_without_inventing_a_child(self):
        children, residual = partition_children(box(0, 0, 10, 10), [('known', box(0, 0, 5, 10))])
        self.assertEqual(len(children), 1)
        self.assertEqual(residual.area, 50)
        self.assertEqual(children[0][1].intersection(residual).area, 0)

    def test_line_only_contacts_do_not_become_administrative_areas(self):
        self.assertTrue(area_geometry(LineString([(0, 0), (1, 1)])).is_empty)
        children, residual = partition_children(box(0, 0, 1, 1), [('touch', box(1, 0, 2, 1))])
        self.assertEqual(children, [])
        self.assertEqual(residual.area, 1)
