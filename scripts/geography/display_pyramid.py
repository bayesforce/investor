"""Precompute zoom-specific, edge-matched display coverages.

GEOS coverage simplification applies constrained Visvalingam–Whyatt to shared
edges. Simplify the whole coverage before tiling, so neighbouring tiles never
make independent decisions about an administrative border.
"""
import json
import hashlib
from pathlib import Path

from shapely import coverage_is_valid, coverage_simplify, transform, is_valid
from shapely.geometry import mapping
from projected_coverage import prepare_coverage, unproject, WORLD_SCALE, dissolve_paths, world_scale_for_zoom
from shapely import geos_version_string

PIXEL_TOLERANCE = 0.6
ZOOMS_PER_LEVEL = 3


def zoom_for_depth(depth):
    return depth * ZOOMS_PER_LEVEL


def pixel_tolerance(zoom):
    # First reveal is a compact overview of the new level. One zoom later the
    # usual tolerance returns, while shared edges remain a single coverage.
    first_reveal = zoom > 0 and zoom % ZOOMS_PER_LEVEL == 0
    return PIXEL_TOLERANCE * (2 if first_reveal else 1)


def simplify_coverage(geometries, zoom, maximum, world_scale=WORLD_SCALE):
    """Area-based pixel tolerance; finest source geometry stays unsimplified."""
    if zoom == maximum:
        return geometries
    tolerance = pixel_tolerance(zoom) * world_scale / (512 * 2 ** zoom)
    result = coverage_simplify(geometries, tolerance)
    if not coverage_is_valid(result):
        raise ValueError(f'Invalid shared coverage after simplification at zoom {zoom}')
    return result


def write_zoom_cells(cells, destination, maximum, source_digest=None):
    """Checkpoint only a complete pyramid with matching input and algorithm."""
    if source_digest is None:
        return _write_zoom_cells(cells,destination,maximum)
    code=Path(__file__).read_bytes()+Path(__file__).with_name('projected_coverage.py').read_bytes()
    key=hashlib.sha256(code+f'{source_digest}:{maximum}:{geos_version_string}'.encode()).hexdigest()
    receipt=destination.with_suffix('.receipt.json')
    if destination.exists() and receipt.exists():
        saved=json.loads(receipt.read_text())
        with destination.open('rb') as stream:
            checksum=hashlib.file_digest(stream,'sha256').hexdigest()
        if saved['key']==key and saved['sha256']==checksum:
            print('Reusing verified zoom-pyramid checkpoint',flush=True)
            return saved['report']
    temporary=destination.with_suffix('.tmp')
    report=_write_zoom_cells(cells,temporary,maximum)
    with temporary.open('rb') as stream:
        checksum=hashlib.file_digest(stream,'sha256').hexdigest()
    temporary.replace(destination)
    receipt_tmp=receipt.with_suffix('.tmp')
    receipt_tmp.write_text(json.dumps({'key':key,'sha256':checksum,'report':report}))
    receipt_tmp.replace(receipt)
    return report


def _write_zoom_cells(cells, destination, maximum):
    world_scale=world_scale_for_zoom(maximum)
    depths = sorted({f['properties']['displayLevel'] for f in cells})
    previous, geometries, features = None, None, None
    report = []
    with destination.open('w', encoding='utf-8') as stream:
        for zoom in range(maximum + 1):
            depth = max(d for d in depths if zoom_for_depth(d) <= zoom)
            if depth != previous:
                features = [f for f in cells if f['properties']['displayLevel'] == depth]
                features,geometries=prepare_coverage(features,world_scale)
                previous = depth
            simplified = simplify_coverage(geometries, zoom, maximum,world_scale)
            # Contact-ring triangles are processing faces, not administrative
            # features. Reassemble equal ownership after shared simplification,
            # so the browser never pays for those internal helper partitions.
            render_features,render_geometries=dissolve_paths(features,simplified)
            if not is_valid(render_geometries).all():
                raise ValueError(f'Invalid dissolved display geometry at zoom {zoom}')
            display = transform(render_geometries,lambda coordinates:unproject(coordinates,world_scale))
            count = 0
            for feature, geometry in zip(render_features, display):
                if geometry.is_empty:
                    continue
                properties = {key: value for key, value in feature['properties'].items()
                              if key not in ('cellId',)}
                properties['displayZoom'] = zoom
                output = {'type': 'Feature', 'properties': properties,
                          'geometry': mapping(geometry),
                          'tippecanoe': {'minzoom': zoom, 'maxzoom': zoom}}
                stream.write(json.dumps(output, separators=(',', ':')) + '\n')
                count += 1
            report.append({'zoom': zoom, 'depth': depth, 'cells': count,
                           'pixelAreaTolerance': 0 if zoom == maximum else pixel_tolerance(zoom)})
            print(f'Prepared shared coverage for zoom {zoom} (depth {depth})', flush=True)
    return report
