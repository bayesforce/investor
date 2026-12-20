from pathlib import Path
import sys
import unittest

from shapely import get_parts, union_all
from shapely.geometry import LineString
from shapely.strtree import STRtree

sys.path.insert(0,str(Path(__file__).parent))
from integration.test_published_hierarchy import off_network_length


class EdgeVerificationTests(unittest.TestCase):
    def test_spatially_indexed_check_preserves_the_full_corridor_acceptance(self):
        network=union_all([LineString([(0,0),(100,0)]),
                           LineString([(50,-10),(50,10)]),
                           LineString([(200,200),(300,300)])])
        index=STRtree(get_parts(network))
        corridor=network.buffer(1)
        for offset in [0,.5,.999,1,1.001,1.5,10]:
            line=LineString([(1,offset),(99,offset)])
            expected=line.difference(corridor).length
            actual=off_network_length(line,network,index)
            self.assertAlmostEqual(actual,expected,places=8)
        for line in [LineString([(100,0),(100.5,0)]),
                     LineString([(0,0),(0,20)]),
                     LineString([(10,0),(20,0),(20,2),(30,2)])]:
            expected=line.difference(corridor).length
            actual=off_network_length(line,network,index)
            self.assertEqual(actual<1,expected<1)
