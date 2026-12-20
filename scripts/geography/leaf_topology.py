"""A global, depth-independent boundary graph built exclusively from leaf areas.

Parents have no input geometry here. They are unions of the atomic cells which
name them as ancestors. Every visible border is owned by adjacent cells once.
"""
from collections import defaultdict
import hashlib
import json
import gzip
from pathlib import Path

from shapely import get_parts, node, polygonize, set_precision, union_all, line_merge
from shapely.geometry import MultiLineString, mapping, Polygon
from shapely.strtree import STRtree

GRID = 0.000001


def common_path(paths):
    """Keep only ancestry agreed by every overlapping input leaf."""
    first = paths[0]
    return [item for item in first if all(item in path for path in paths[1:])]


def edge_level(left, right):
    left = {item[0]: item[1] for item in left}
    right = {item[0]: item[1] for item in right}
    for level in sorted(left.keys() | right.keys()):
        if left.get(level) != right.get(level):
            return level
    return None


def build_topology(leaves, cache_dir=None):
    """Return canonical cells, unique borders and bottom-up ancestor geometries.

    A leaf is {geometry: Polygon|MultiPolygon, path: [[level,id,name], ...]}.
    The input admission process owns source/policy decisions. This function
    neither clips children to parents nor accepts a separate parent polygon.
    """
    checkpoint = None
    if cache_dir is not None:
        fingerprint = hashlib.sha256(Path(__file__).read_bytes())
        for leaf in leaves:
            fingerprint.update(leaf['geometry'].wkb)
            fingerprint.update(json.dumps(leaf['path']).encode())
        checkpoint = Path(cache_dir) / f'leaf-mesh-{fingerprint.hexdigest()[:16]}.json.gz'
        if checkpoint.exists():
            print('Reusing verified-input leaf mesh checkpoint', flush=True)
            with gzip.open(checkpoint, 'rt') as stream:
                saved = json.load(stream)
            return saved['cells'], saved['borders'], {key: shape_feature({'geometry': value}) for key, value in saved['ancestors'].items()}, saved['report']
    geometries = [set_precision(leaf['geometry'], GRID) for leaf in leaves]
    tree = STRtree(geometries)
    lines = []
    for geometry in geometries:
        for polygon in get_parts(geometry):
            lines.append(list(polygon.exterior.coords))
            lines.extend(list(ring.coords) for ring in polygon.interiors)
    print('Noding the global leaf boundary graph', flush=True)
    network = node(MultiLineString(lines))
    faces = list(get_parts(polygonize(get_parts(network))))
    cells, ancestors, conflicts = [], defaultdict(list), 0
    # Each segment is keyed without direction. Polygonization has already
    # inserted all junctions, including a child meeting a neighbouring border.
    owners = {}
    for face in faces:
        indices = tree.query(face.representative_point(), predicate='covered_by')
        if not len(indices):
            continue  # Water/holes have no administrative ownership.
        paths = [leaves[int(index)]['path'] for index in indices]
        path = common_path(paths)
        if any(other != paths[0] for other in paths[1:]):
            conflicts += 1
        encoded = json.dumps(path, separators=(',', ':'))
        cell_id = 'cell:' + hashlib.sha256(face.wkb + encoded.encode()).hexdigest()[:16]
        properties = {
            'cellId': cell_id, 'path': encoded,
            'lineage': ''.join(f'|{item[1]}|' for item in path),
            'coverageConflict': int(any(other != paths[0] for other in paths[1:])),
        }
        cells.append({'type': 'Feature', 'properties': properties, 'geometry': mapping(face)})
        for _, place_id, _ in path:
            ancestors[place_id].append(face)
        for ring in [face.exterior, *face.interiors]:
            coords = list(ring.coords)
            for a, b in zip(coords, coords[1:]):
                key = (a, b) if a < b else (b, a)
                if key in owners:
                    previous, existing = owners[key]
                    level = edge_level(previous, path)
                    owners[key] = (previous, level)
                else:
                    owners[key] = (path, -1)
    grouped = defaultdict(list)
    for (a, b), (path, level) in owners.items():
        if level == -1:
            level = edge_level(path, []) if path else 0
        if level is not None:
            grouped[level].append((a, b))
    borders = []
    for level, segments in sorted(grouped.items()):
        merged = line_merge(MultiLineString(segments))
        borders.append({'type': 'Feature', 'properties': {'adminLevel': level}, 'geometry': mapping(merged)})
    rolled_up = {place_id: union_all(parts) for place_id, parts in ancestors.items()}
    report = {'atomicCells': len(cells), 'borderSegments': sum(map(len, grouped.values())), 'overlapConflictCells': conflicts}
    if checkpoint is not None:
        temporary = checkpoint.with_suffix('.tmp')
        with gzip.open(temporary, 'wt') as stream:
            json.dump({'cells': cells, 'borders': borders,
                       'ancestors': {key: mapping(value) for key, value in rolled_up.items()},
                       'report': report}, stream, separators=(',', ':'))
        temporary.replace(checkpoint)
        print('Saved leaf mesh checkpoint', flush=True)
    return cells, borders, rolled_up, report


def build_display_lods(cells, borders):
    """Coarsen by removing internal graph edges, never simplifying parent rings.

    Low zooms transmit country cells, then regional cells, then atomic leaves.
    Every LOD is polygonized from the same arcs used for visible borders.
    """
    geometries = [shape_feature(feature) for feature in cells]
    tree = STRtree(geometries)
    paths = [json.loads(feature['properties']['path']) for feature in cells]
    maximum = max((entry[0] for path in paths for entry in path), default=0)
    output = []
    for level in range(maximum + 1):
        if level == maximum:
            for feature in cells:
                output.append({**feature, 'properties': {**feature['properties'], 'displayLevel': level}})
            continue
        lines = []
        for feature in borders:
            if feature['properties']['adminLevel'] <= level:
                lines.extend(get_parts(shape_feature(feature)))
        # Merging each boundary level can turn a regional junction into an
        # interior vertex on a country arc. Re-node the retained graph before
        # polygonizing, so no face silently bridges that junction.
        network = node(MultiLineString(lines))
        for polygon in get_parts(polygonize(get_parts(network))):
            owners = tree.query(polygon.representative_point(), predicate='covered_by')
            if not len(owners):
                continue
            path = [entry for entry in paths[int(owners[0])] if entry[0] <= level]
            encoded = json.dumps(path, separators=(',', ':'))
            properties = {'cellId': f'lod{level}:' + hashlib.sha256(polygon.wkb + encoded.encode()).hexdigest()[:16],
                          'path': encoded, 'lineage': ''.join(f'|{entry[1]}|' for entry in path),
                          'displayLevel': level, 'coverageConflict': int(not path)}
            output.append({'type': 'Feature', 'properties': properties, 'geometry': mapping(polygon)})
    return output


def shape_feature(feature):
    from shapely.geometry import shape
    return shape(feature['geometry'])
