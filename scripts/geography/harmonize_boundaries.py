"""Build a nested display partition while retaining source identities and policy.

Country masks retain Natural Earth's de facto policy. Detailed children take
precedence inside those masks; parent display geometries roll up their children.
Original source files remain unchanged. These are derived cartographic shapes.
"""
from collections import defaultdict
from shapely import make_valid, set_precision, union_all, get_parts, constrained_delaunay_triangles
from shapely.geometry import shape, mapping, Polygon
from shapely.strtree import STRtree
from geographic_bounds import bounds

GRID = 0.000001


def area_geometry(value):
    value = set_precision(make_valid(value), GRID)
    if value.geom_type in ('Polygon', 'MultiPolygon'):
        return value
    if not hasattr(value, 'geoms'):
        return Polygon()
    return union_all([area_geometry(part) for part in value.geoms if part.geom_type in ('Polygon', 'MultiPolygon', 'GeometryCollection')])


def partition_children(parent, entries):
    """Stable, non-overlapping children plus explicitly unassigned coverage."""
    ordered = sorted(entries, key=lambda item: item[0])
    tree = STRtree([item[1] for item in ordered])
    output = []
    accepted = {}
    for index, (key, geometry) in enumerate(ordered):
        clipped = area_geometry(geometry.intersection(parent))
        neighbours = [accepted[int(i)] for i in tree.query(geometry) if int(i) < index and int(i) in accepted]
        if neighbours and not clipped.is_empty:
            clipped = area_geometry(clipped.difference(union_all(neighbours)))
        if not clipped.is_empty:
            accepted[index] = clipped
            output.append((key, clipped))
    remaining = area_geometry(parent.difference(union_all(list(accepted.values()))))
    return output, remaining


def conform_complete_coverage(parent, entries, unavailable=None):
    """Reconcile a declared complete display coverage before building topology.

    Independent simplification leaves gaps between a complete child snapshot
    and its admitted country extent. Conflate those gaps to adjacent children,
    rather than retaining a second coarse outline as a parent-only sliver.
    Explicit no-data and detached components remain unassigned. This changes
    derived display geometry only; it is not an administrative crosswalk.
    """
    children, remaining = partition_children(parent, entries)
    unavailable = unavailable if unavailable is not None else Polygon()
    gaps = area_geometry(remaining.difference(unavailable))
    if not children or gaps.is_empty:
        return children, remaining, []
    tree = STRtree([geometry for _, geometry in children])
    additions = defaultdict(list)
    for gap in get_parts(gaps):
        neighbours = tree.query(gap.buffer(GRID * 2), predicate='intersects')
        if not len(neighbours):
            continue
        if len(neighbours) == 1:
            additions[int(neighbours[0])].append(gap)
            continue
        # Constrained triangles preserve every input boundary vertex. Local
        # assignment avoids allocating a long perimeter gap to a single unit.
        local = STRtree([children[int(i)][1] for i in neighbours])
        for patch in get_parts(constrained_delaunay_triangles(gap)):
            index = int(neighbours[int(local.nearest(patch.representative_point()))])
            additions[index].append(patch)
    changes = []
    output = []
    for index, (key, geometry) in enumerate(children):
        patches = additions.get(index)
        if patches:
            added = union_all(patches)
            changes.append({'placeId': key, 'areaSquareDegrees': added.area})
            geometry = area_geometry(union_all([geometry, added]))
        output.append((key, geometry))
    residual = area_geometry(parent.difference(union_all([g for _, g in output])))
    return output, residual, changes


def reconcile(countries, regions, region_shapes, catalogues, normalized, inputs, project, cache_dir=None):
    india = next(country for country in countries if country['iso3'] == 'IND')
    india_id = india['id']
    # This reference only establishes a conservative spatial parent candidate.
    # It does not replace the country's boundary policy or assert legal validity.
    iso_regions = {f['properties']['iso_3166_2']: f'ne:adm1:{f["properties"]["ne_id"]}'
                   for f in inputs['regions']['features'] if f['properties']['adm0_a3'] == 'IND'}
    refs = inputs['india-parent-reference']['features']
    import unicodedata
    fold = lambda text: ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if not unicodedata.combining(c))
    names = {fold(place['name']): place['id'] for place in regions.values() if place['countryId'] == india_id}
    reference_ids = [iso_regions.get(f['properties']['shapeISO']) or names.get(fold(f['properties']['shapeName'])) for f in refs]
    reference_shapes = [project(shape(f['geometry'])) for f in refs]
    tree = STRtree(reference_shapes)
    original_districts = {f['properties']['placeId']: shape(f['geometry']) for f in normalized['india-districts']}
    uncertain, excluded = [], []
    for place in catalogues[india_id]:
        if place['level'] != 'district':
            continue
        polygon = project(original_districts[place['id']])
        scores = sorted(((polygon.intersection(reference_shapes[i]).area / polygon.area, i)
                         for i in tree.query(polygon)), reverse=True)
        raw_ratio, index = scores[0] if scores else (0, -1)
        reference_coverage = sum(score for score, _ in scores)
        ratio = raw_ratio / reference_coverage if reference_coverage else 0
        parent = reference_ids[index] if index >= 0 else None
        place['parentId'] = parent if parent and ratio >= .9 and reference_coverage >= .5 else india_id
        place['parentOverlap'] = round(ratio, 4)
        place['parentReferenceCoverage'] = round(reference_coverage, 4)
        place['parentRawOverlap'] = round(raw_ratio, 4)
        place['parentMethod'] = 'derived-reference-overlap'
        if place['parentId'] == india_id:
            uncertain.append({'name': place['name'], 'overlap': place['parentOverlap']})

    by_country = defaultdict(list)
    for place in regions.values():
        by_country[place['countryId']].append(place)
    output_regions, output_districts = {}, {}
    accepted_leaves = []
    country_lookup={country['id']:country for country in countries}
    unassigned, coverage_adjustments = [], []
    for country_index, country in enumerate(countries):
        if country_index % 25 == 0 or country['id'] == india_id:
            print(f"Reconciling {country['name']} ({country_index + 1}/{len(countries)})", flush=True)
        country_id = country['id']
        base = next(f for f in normalized['countries'] if f['properties']['placeId'] == country_id)
        mask = area_geometry(shape(base['geometry']))
        def ancestry(place):
            result=[[0,country_id,country['name']]]
            if place['level']=='region':
                result.append([1,place['id'],place['name']])
            else:
                parent=regions.get(place['parentId'])
                if parent: result.append([1,parent['id'],parent['name']])
                result.append([2,place['id'],place['name']])
            return result
        occupied_districts = Polygon()
        if country_id == india_id:
            places = {p['id']: p for p in catalogues[india_id] if p['level'] == 'district'}
            valid = []
            for key, polygon in original_districts.items():
                if places[key]['name'].strip().upper() == 'DATA NOT AVAILABLE':
                    excluded.append({'id': key, 'name': places[key]['name'], 'reason': 'Source no-data placeholder, not a named district.'})
                else:
                    valid.append((key, area_geometry(polygon)))
            unavailable = union_all([polygon for key, polygon in original_districts.items()
                                     if places[key]['name'].strip().upper() == 'DATA NOT AVAILABLE'])
            districts, _, adjustments = conform_complete_coverage(mask, valid, unavailable)
            coverage_adjustments.extend(adjustments)
            for key, polygon in districts:
                output_districts[key] = polygon
                accepted_leaves.append({'geometry':polygon,'path':ancestry(places[key])})
            present = set(output_districts)
            for key in places.keys() - present:
                if not any(item['id'] == key for item in excluded):
                    excluded.append({'id': key, 'name': places[key]['name'], 'reason': 'Outside the retained country boundary policy.'})
            occupied_districts = union_all(list(output_districts.values()))
        # A district never gets clipped to an unrelated coarse state shape.
        # States roll up their assigned districts, then retain source coverage
        # only in areas for which district coverage is unavailable.
        remainder_mask = area_geometry(mask.difference(occupied_districts))
        entries = [(place['id'], area_geometry(region_shapes[place['id']]))
                   for place in by_country[country_id]]
        residual_regions, residual, adjustments = conform_complete_coverage(remainder_mask, entries)
        coverage_adjustments.extend(adjustments)
        for key, polygon in residual_regions:
            accepted_leaves.append({'geometry':polygon,'path':ancestry(regions[key])})
        if not residual.is_empty:
            accepted_leaves.append({'geometry':residual,'path':[[0,country_id,country['name']]]})
        if not residual.is_empty:
            unassigned.append({'countryId': country_id, 'areaSquareDegrees': residual.area})

    from leaf_topology import build_topology, build_display_lods
    cells, borders, rolled_up, graph_report = build_topology(accepted_leaves, cache_dir)
    normalized['cells'] = build_display_lods(cells, borders)
    graph_report['displayCells'] = len(normalized['cells'])
    normalized['borders'] = borders
    output_regions = {key: rolled_up[key] for key in regions if key in rolled_up}
    output_districts = {key: rolled_up[key] for key in output_districts if key in rolled_up}
    for feature in normalized['countries']:
        place_id = feature['properties']['placeId']
        if place_id not in rolled_up:
            raise ValueError(f'Country has no unambiguous leaf coverage: {place_id}')
        if place_id in rolled_up:
            feature['geometry'] = mapping(rolled_up[place_id])
            country_lookup[place_id]['bounds'] = bounds(feature['geometry'])

    def update(place, polygon):
        geometry = mapping(polygon)
        place['bounds'] = bounds(geometry)
        point = polygon.representative_point()
        place['label'] = [point.x, point.y]
        place['geometryMethod'] = 'bottom-up-leaf-union'
        return geometry

    normalized['regions'] = []
    normalized['region-labels'] = []
    normalized['india-districts'] = []
    normalized['district-labels'] = []
    def append(place, polygon, key, labels):
        geometry = update(place, polygon)
        properties = {'placeId': place['id'], 'name': place['name'],
                      'parentId': place['parentId'], 'countryId': place['countryId'], 'rank': 0}
        normalized[key].append({'type': 'Feature', 'properties': properties, 'geometry': geometry})
        if place['name'] != 'Unnamed administrative area':
            normalized[labels].append({'type': 'Feature', 'properties': properties,
                                      'geometry': {'type': 'Point', 'coordinates': place['label']}})
    for country_id, places in catalogues.items():
        kept = []
        for place in places:
            collection = output_regions if place['level'] == 'region' else output_districts
            polygon = collection.get(place['id'])
            if polygon is None or polygon.is_empty:
                continue
            append(place, polygon, 'regions' if place['level'] == 'region' else 'india-districts',
                   'region-labels' if place['level'] == 'region' else 'district-labels')
            kept.append(place)
        catalogues[country_id] = kept
    included_names={p['name'] for p in catalogues[india_id] if p['level']=='district'}
    uncertain=[entry for entry in uncertain if entry['name'] in included_names]
    return {
        'graph': graph_report,
        'displayCoverageAdjustments': coverage_adjustments,
        'coverageDeclarations': {
            'regions': 'Complete Natural Earth display coverage within admitted country extents; detached gaps retain country-only coverage.',
            'india-districts': 'Complete source snapshot within admitted India extent, excluding the explicit DATA NOT AVAILABLE shape and detached gaps.',
        },
        'geometryModel': 'global-bottom-up-leaf-topology-v1',
        'parentReference': inputs['india-parent-metadata'],
        'method': 'Complete display coverages are conflated to admitted country extents, preserving explicit no-data and detached unassigned coverage. Accepted leaf areas form a global noded cell mesh. Ancestors roll up from cells; borders are emitted once from adjacent ownership. Country masks are admission policy only, never independent displayed outlines.',
        'countryPolicy': 'Natural Earth de facto masks retained; original source geometry is not modified.',
        'unassignedCountryCoverage': unassigned,
        'excludedDistrictShapes': excluded,
        'uncertainParents': uncertain,
        'precisionGridDegrees': GRID,
    }
