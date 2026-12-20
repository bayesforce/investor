"""Geographic extent regressions; no network or GIS dependencies required."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location(
    "geographic_bounds", Path(__file__).parents[1] / "geographic_bounds.py"
)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class GeographicBoundsTests(unittest.TestCase):
    def test_ordinary_polygon_keeps_its_extent(self):
        geometry = {"coordinates": [[[68, 7], [97, 7], [97, 36], [68, 36], [68, 7]]]}
        self.assertEqual(module.bounds(geometry), [68, 7, 97, 36])

    def test_negative_longitudes_remain_in_the_western_hemisphere(self):
        geometry = {"coordinates": [[[-125, 25], [-65, 25], [-65, 50], [-125, 25]]]}
        self.assertEqual(module.bounds(geometry), [-125, 25, -65, 50])

    def test_split_antimeridian_geometry_uses_the_short_arc(self):
        geometry = {"coordinates": [
            [[[178, -19], [180, -19], [178, -17], [178, -19]]],
            [[[-180, -19], [-178, -19], [-180, -17], [-180, -19]]],
        ]}
        self.assertEqual(module.bounds(geometry), [178, -19, 182, -17])


if __name__ == "__main__":
    unittest.main()
