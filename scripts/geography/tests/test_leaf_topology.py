from pathlib import Path
import sys
import unittest
from shapely.geometry import box, shape
from shapely import union_all
sys.path.insert(0, str(Path(__file__).parents[1]))
from leaf_topology import build_topology, edge_level


class BottomUpTopologyTests(unittest.TestCase):
    def test_global_parent_areas_are_exact_unions_of_descendant_cells(self):
        leaves = [
            {'geometry':box(0,0,1,2),'path':[[0,'A','Country A'],[1,'S','State'],[2,'D1','District 1']]},
            {'geometry':box(1,0,2,2),'path':[[0,'A','Country A'],[1,'S','State'],[2,'D2','District 2']]},
            {'geometry':box(2,0,3,2),'path':[[0,'B','Country B'],[1,'T','Region B']]},
        ]
        cells, borders, parents, _ = build_topology(leaves)
        self.assertEqual(parents['A'].symmetric_difference(box(0,0,2,2)).area,0)
        self.assertEqual(parents['S'].symmetric_difference(parents['A']).area,0)
        self.assertEqual(parents['B'].symmetric_difference(box(2,0,3,2)).area,0)
        levels={f['properties']['adminLevel'] for f in borders}
        self.assertEqual(levels,{0,2})
        district_edge=union_all([shape(f['geometry']) for f in borders if f['properties']['adminLevel']==2])
        self.assertEqual(district_edge.length,2)
        self.assertEqual(len(cells),3)

    def test_finer_data_rebuilds_all_ancestors_without_a_new_parent_outline(self):
        path=[[0,'C','Country'],[1,'S','State'],[2,'D','District']]
        leaves=[{'geometry':box(0,0,1,1),'path':path+[[3,'L1','Local 1']]},
                {'geometry':box(1,0,2,1),'path':path+[[3,'L2','Local 2']]}]
        cells, borders, parents, _=build_topology(leaves)
        for parent in ['C','S','D']:
            self.assertEqual(parents[parent].symmetric_difference(box(0,0,2,1)).area,0)
        self.assertIn(3,{f['properties']['adminLevel'] for f in borders})
        self.assertTrue(all('|D|' in f['properties']['lineage'] for f in cells))

    def test_t_junction_is_noded_and_shared_border_is_emitted_once(self):
        leaves=[{'geometry':box(0,0,1,2),'path':[[0,'C','Country'],[1,'A','Left']]},
                {'geometry':box(1,0,2,1),'path':[[0,'C','Country'],[1,'B','Right bottom']]},
                {'geometry':box(1,1,2,2),'path':[[0,'C','Country'],[1,'D','Right top']]}]
        _,borders,_,_=build_topology(leaves)
        internal=union_all([shape(f['geometry']) for f in borders if f['properties']['adminLevel']==1])
        self.assertEqual(internal.length,3)

    def test_conflicting_country_ownership_is_neutral_not_arbitrarily_assigned(self):
        leaves=[{'geometry':box(0,0,2,1),'path':[[0,'A','A']]},
                {'geometry':box(1,0,3,1),'path':[[0,'B','B']]}]
        cells,_,parents,report=build_topology(leaves)
        self.assertEqual(report['overlapConflictCells'],1)
        self.assertEqual(parents['A'].area,1)
        self.assertEqual(parents['B'].area,1)
        self.assertEqual(sum(f['properties']['coverageConflict'] for f in cells),1)


class TopologicalLodTests(unittest.TestCase):
    def test_zoom_levels_coarsen_shared_arcs_and_keep_the_same_country_footprint(self):
        from leaf_topology import build_display_lods
        leaves=[{'geometry':box(0,0,1,1),'path':[[0,'C','Country'],[1,'S','State'],[2,'D1','District1']]},
                {'geometry':box(1,0,2,1),'path':[[0,'C','Country'],[1,'S','State'],[2,'D2','District2']]}]
        cells,borders,_,_=build_topology(leaves)
        lods=build_display_lods(cells,borders)
        for level in [0,1,2]:
            entries=[f for f in lods if f['properties']['displayLevel']==level]
            geometry=union_all([shape(f['geometry']) for f in entries])
            self.assertEqual(geometry.symmetric_difference(box(0,0,2,1)).area,0)
            self.assertTrue(all('|C|' in f['properties']['lineage'] for f in entries))
        self.assertEqual(len([f for f in lods if f['properties']['displayLevel']==0]),1)
        self.assertEqual(len([f for f in lods if f['properties']['displayLevel']==2]),2)
