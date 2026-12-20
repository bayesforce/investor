"""Build versioned map archives, catalogues and source metadata.

Python 3.12+, Shapely 2.1.2 and Tippecanoe 2.79.0 are build-time tools only.
The application consumes PMTiles and compact identity catalogues, never the
upstream geometry downloads. See the geography README for reproducible usage.
"""
import argparse
from collections import defaultdict
from datetime import datetime, timezone
import hashlib
import gc
import json
from pathlib import Path
import subprocess
import urllib.request

from shapely.geometry import shape
from shapely.ops import transform
from shapely import make_valid
import numpy as np

from geographic_bounds import bounds
from harmonize_boundaries import reconcile
from tile_topology import finalize_mesh_tiles
from display_pyramid import write_zoom_cells, zoom_for_depth
from projected_coverage import world_scale_for_zoom
from shapely import geos_version_string, __version__ as shapely_version

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'frontend/src/lib/data/economic-atlas/geography'
STATIC = ROOT / 'frontend/static/maps'
NE_BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/'
GB_BASE = ('https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/'
           '9469f09/releaseData/gbOpen/IND/ADM2/')
SOURCES = {
    'countries': NE_BASE + 'ne_10m_admin_0_countries.geojson',
    'regions': NE_BASE + 'ne_10m_admin_1_states_provinces.geojson',
    'cities': NE_BASE + 'ne_10m_populated_places.geojson',
    'india-districts': GB_BASE + 'geoBoundaries-IND-ADM2_simplified.geojson',
    'india-parent-reference': GB_BASE.replace('/ADM2/', '/ADM1/') + 'geoBoundaries-IND-ADM1_simplified.geojson',
    'india-parent-metadata': GB_BASE.replace('/ADM2/', '/ADM1/') + 'geoBoundaries-IND-ADM1-metaData.json',
    'district-metadata': GB_BASE + 'geoBoundaries-IND-ADM2-metaData.json',
}
ARCHIVES = [
    ('countries', 'countries', 0, 7, [-180, -85.051129, 180, 85.051129]),
    ('regions', 'regions', 3, 8, [-180, -85.051129, 180, 85.051129]),
    ('cities', 'cities', 2, 9, [-180, -85.051129, 180, 85.051129]),
    ('india-districts', 'districts', 6, 10, [67, 6, 98, 37.5]),
]


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + '.tmp')
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temporary.replace(path)


def equal_area(geometry):
    # Spherical cylindrical equal-area coordinates suffice for the parent
    # overlap ratio. Never measure polygon overlap in longitude/latitude units.
    return transform(lambda x, y, z=None: (np.radians(x), np.sin(np.radians(y))), geometry)


def feature(place, geometry):
    return {'type': 'Feature', 'properties': {
        'placeId': place['id'], 'name': place['name'],
        'parentId': place['parentId'] or '',
        'rank': place.get('labelRank', 0),
    }, 'geometry': geometry}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache-dir', type=Path, default=Path.home() / '.cache/investor/geography')
    parser.add_argument('--tippecanoe', default='tippecanoe')
    args = parser.parse_args()
    version = subprocess.check_output([args.tippecanoe, '--version'], stderr=subprocess.STDOUT, text=True).strip()
    if version != 'tippecanoe v2.79.0':
        raise ValueError(f'Expected tippecanoe v2.79.0; received {version}')
    args.cache_dir.mkdir(parents=True, exist_ok=True)
    old_path = DATA / 'mapManifest.json'
    previous = json.loads(old_path.read_text()) if old_path.exists() else {}
    inputs, provenance = {}, {}
    for source_id, url in SOURCES.items():
        path = args.cache_dir / f'{source_id}.json'
        if not path.exists():
            print(f'Downloading {source_id}', flush=True)
            with urllib.request.urlopen(url, timeout=120) as response:
                path.write_bytes(response.read())
        raw = path.read_bytes()
        checksum = hashlib.sha256(raw).hexdigest()
        old = previous.get('sources', {}).get(source_id)
        if old and old['url'] == url and old['sha256'] != checksum:
            raise ValueError(f'Pinned source changed: {source_id}. Review before replacing the manifest.')
        inputs[source_id] = json.loads(raw)
        provenance[source_id] = {'url': url, 'sha256': checksum}

    countries, country_shapes, country_codes = [], {}, {}
    normalized = defaultdict(list)
    for f in inputs['countries']['features']:
        p, geometry = f['properties'], f['geometry']
        iso3 = p.get('ISO_A3_EH') or p.get('ISO_A3')
        place = {
            'id': f"ne:adm0:{p['NE_ID']}", 'name': p.get('NAME_EN') or p['NAME'],
            'level': 'country', 'sourceId': 'countries', 'parentId': None,
            'sourceName': p['NAME'], 'sourceCode': p['ADM0_A3'],
            'iso3': None if iso3 == '-99' else iso3,
            'region': p['CONTINENT'], 'subregion': p['SUBREGION'],
            'classification': p['TYPE'], 'sovereign': p['SOVEREIGNT'],
            'bounds': bounds(geometry), 'label': [p['LABEL_X'], p['LABEL_Y']],
            'labelRank': p['LABELRANK'],
        }
        countries.append(place)
        country_shapes[place['id']] = geometry
        country_codes[place['sourceCode']] = place
        normalized['countries'].append(feature(place, geometry))

    catalogues, regions, region_shapes = defaultdict(list), {}, {}
    for f in inputs['regions']['features']:
        p, geometry = f['properties'], f['geometry']
        country = country_codes.get(p['adm0_a3'])
        if not country:
            raise ValueError(f"Region has no country identity: {p['name']} ({p['adm0_a3']})")
        polygon = make_valid(shape(geometry))
        point = polygon.representative_point()
        place = {
            'id': f"ne:adm1:{p['ne_id']}", 'name': p.get('name_en') or p.get('name') or 'Unnamed administrative area',
            'level': 'region', 'sourceId': 'regions', 'parentId': country['id'],
            'countryId': country['id'], 'bounds': bounds(geometry),
            'label': [point.x, point.y], 'classification': p.get('type_en') or 'Region',
        }
        if place['id'] in regions:
            raise ValueError(f"Duplicate region identity: {place['id']}")
        regions[place['id']] = place
        region_shapes[place['id']] = polygon
        catalogues[country['id']].append(place)
        normalized['regions'].append(feature(place, geometry))
        if place['name'] != 'Unnamed administrative area':
            normalized['region-labels'].append(feature(place, {'type': 'Point', 'coordinates': place['label']}))

    india = country_codes['IND']
    district_unassigned = []
    for f in inputs['india-districts']['features']:
        p, geometry = f['properties'], f['geometry']
        polygon = make_valid(shape(geometry))
        parent_id = india['id']
        overlap = 0
        point = polygon.representative_point()
        place = {
            'id': f"gb:adm2:{p['shapeID']}", 'name': p['shapeName'],
            'level': 'district', 'sourceId': 'india-districts',
            'parentId': parent_id, 'countryId': india['id'],
            'bounds': bounds(geometry), 'label': [point.x, point.y],
            'parentMethod': 'derived-area-overlap', 'parentOverlap': round(overlap, 4),
        }
        catalogues[india['id']].append(place)
        normalized['india-districts'].append(feature(place, geometry))
        normalized['district-labels'].append(feature(place, {'type': 'Point', 'coordinates': place['label']}))

    topology_report = reconcile(countries, regions, region_shapes, catalogues, normalized, inputs, equal_area, args.cache_dir)
    district_unassigned = topology_report['uncertainParents']

    for f in inputs['cities']['features']:
        p = f['properties']
        min_zoom = max(2.8, min(10, p.get('MIN_ZOOM') or 8))
        if p.get('ADM0CAP') == 1:
            min_zoom = min(min_zoom, 3.2)
        normalized['cities'].append({'type': 'Feature', 'properties': {
            'placeId': f"ne:city:{p['NE_ID']}", 'name': p['NAME'],
            'minLabelZoom': min_zoom, 'rank': p.get('SCALERANK', 10),
            'capital': int(p.get('ADM0CAP') == 1),
        }, 'geometry': f['geometry']})

    output = STATIC / 'tiles'
    output.mkdir(parents=True, exist_ok=True)
    manifest_archives = []
    for source_id, layer, min_zoom, max_zoom, extent in ARCHIVES:
        layer_names = [source_id]
        if source_id == 'regions':
            layer_names.append('region-labels')
        if source_id == 'india-districts':
            layer_names.append('district-labels')
        if source_id != 'cities':
            continue
        tile_path = args.cache_dir / f'{source_id}.pmtiles'
        staged = []
        command = [args.tippecanoe, '--force', '--quiet', '--no-tiny-polygon-reduction', '--drop-rate=1',
                   '--minimum-zoom', str(min_zoom), '--maximum-zoom', str(max_zoom),
                   '--output', str(tile_path), '--name', f'Investor {source_id}']
        for name in layer_names:
            stage = args.cache_dir / f'{name}-normalized.geojson'
            stage.write_text(json.dumps({'type': 'FeatureCollection', 'features': normalized[name]}, separators=(',', ':')), encoding='utf-8')
            staged.append(stage.read_bytes())
            output_layer = layer if name == source_id else name
            command += ['--named-layer', f'{output_layer}:{stage}']
        fingerprint = hashlib.sha256(b''.join(staged) + f'{version}:{min_zoom}:{max_zoom}:drop-rate=1'.encode()).hexdigest()[:12]
        destination = output / f'{source_id}-{fingerprint}.pmtiles'
        if not destination.exists():
            print(f'Building {source_id} ({len(normalized[source_id])} features)', flush=True)
            subprocess.run(command, check=True)
            tile_path.replace(destination)
        tile_path = destination
        manifest_archives.append({
            'id': source_id, 'sourceLayer': layer,
            'level': {'countries': 'country', 'regions': 'region', 'cities': 'city', 'india-districts': 'district'}[source_id],
            'countryId': india['id'] if source_id == 'india-districts' else None,
            'file': f'maps/tiles/{tile_path.name}',
            'minZoom': min_zoom, 'maxZoom': max_zoom, 'bounds': extent,
            'featureCount': len(normalized[source_id]),
            'bytes': tile_path.stat().st_size,
            'sha256': hashlib.sha256(tile_path.read_bytes()).hexdigest(),
        })

    for key in ['countries','regions','india-districts','borders']:
        (args.cache_dir/f'{key}-harmonized.geojson').write_text(json.dumps({'type':'FeatureCollection','features':normalized[key]},separators=(',',':')))
    admin_layers = [('cells','cells'),('region-labels','region-labels'),('district-labels','district-labels')]
    deepest = max(f['properties']['displayLevel'] for f in normalized['cells'])
    admin_max_zoom = max(8, zoom_for_depth(deepest) + 1)
    topology_report['displayGeneralization'] = {
        'algorithm': 'GEOS topology-preserving coverage Visvalingam-Whyatt',
        'coordinateSpace': 'Normalized Web Mercator',
        'projectionNoding': 'OverlayNG fixed-precision snap rounding',
        'touchingRings': 'Constrained Delaunay triangulation with unchanged ownership',
        'projectionGridWorldUnits': 1 / world_scale_for_zoom(admin_max_zoom),
        'shapely': shapely_version, 'geos': geos_version_string,
        'finestZoom': admin_max_zoom,
    }
    payloads = []
    command = [args.tippecanoe, '--force', '--quiet', '--no-line-simplification',
               '--no-tiny-polygon-reduction', '--no-feature-limit', '--no-tile-size-limit',
               '--drop-rate=1', '--minimum-zoom=0', f'--maximum-zoom={admin_max_zoom}',
               '--output', str(args.cache_dir / 'administration.pmtiles')]
    for key, layer_name in admin_layers:
        features = normalized[key]
        # Preserve canonical cells for provenance and exact hierarchy checks.
        if key == 'cells':
            canonical = args.cache_dir / 'cells-harmonized.geojson'
            canonical.write_text(json.dumps({'type':'FeatureCollection','features':features},separators=(',',':')))
            stage = args.cache_dir / 'cells-display.geojsonl'
            with canonical.open('rb') as stream:
                source_digest=hashlib.file_digest(stream,'sha256').hexdigest()
            topology_report['displayPyramid'] = write_zoom_cells(features, stage, admin_max_zoom, source_digest)
            payloads.append(stage.read_bytes())
            command += ['--named-layer', f'{layer_name}:{stage}']
            continue
        minimum = zoom_for_depth(2 if key=='district-labels' else 1)
        for item in features:
            item['tippecanoe'] = {'minzoom': minimum}
        stage = args.cache_dir / f'{key}-harmonized.geojson'
        payload = json.dumps({'type': 'FeatureCollection', 'features': features}, separators=(',', ':')).encode()
        stage.write_bytes(payload); payloads.append(payload)
        command += ['--named-layer', f'{layer_name}:{stage}']
    processor = Path(__file__).with_name('tile_topology.py').read_bytes()
    digest = hashlib.sha256(b''.join(payloads) + processor + f'global-leaf-mesh-lod-z{admin_max_zoom}-v4-quantized-edges'.encode()).hexdigest()[:12]
    raw_digest = hashlib.sha256(b''.join(payloads) + f'{version}:admin-raw-v2:{admin_max_zoom}'.encode()).hexdigest()[:16]
    raw_archive = args.cache_dir / f'administration-raw-{raw_digest}.pmtiles'
    destination = output / f'administration-{digest}.pmtiles'
    metrics_path = args.cache_dir / f'{destination.stem}.metrics.json'
    counts = {key: len(value) for key,value in normalized.items()}
    district_source = inputs['district-metadata']
    # The remaining stages stream prepared files. Release imported geometry
    # before the tile compiler and its workers allocate their working sets.
    del normalized, inputs, country_shapes, region_shapes, regions, payloads
    gc.collect()
    if not destination.exists():
        if not raw_archive.exists():
            print('Building shared administrative tile pyramid', flush=True)
            subprocess.run(command, check=True)
            (args.cache_dir / 'administration.pmtiles').replace(raw_archive)
        print('Deriving final borders from quantized cells', flush=True)
        final = args.cache_dir / 'administration-final.pmtiles'
        tile_report = finalize_mesh_tiles(raw_archive, final)
        final.replace(destination)
        write_json(metrics_path, tile_report)
    if metrics_path.exists():
        topology_report['tileBudgets'] = json.loads(metrics_path.read_text())
    else:
        prior = next((a for a in previous.get('archives',[]) if a['file'] == f'maps/tiles/{destination.name}'), None)
        if prior is None or not previous.get('displayTopology',{}).get('tileBudgets'):
            raise ValueError(f'Missing budget verification for {destination}; rebuild this unpublished archive.')
        topology_report['tileBudgets'] = previous['displayTopology']['tileBudgets']
    for source_id, layer_name, minimum, _, extent in ARCHIVES:
        if source_id == 'cities': continue
        manifest_archives.append({
            'id': source_id, 'sourceLayer': 'cells', 'sharedSourceId': 'administration',
            'level': {'countries':'country','regions':'region','india-districts':'district'}[source_id],
            'countryId': india['id'] if source_id == 'india-districts' else None,
            'file': f'maps/tiles/{destination.name}', 'minZoom': minimum, 'maxZoom': admin_max_zoom,
            'bounds': extent, 'featureCount': counts[source_id],
            'bytes': destination.stat().st_size,
            'sha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
        })

    catalogue_manifest = []
    for country_id, places in sorted(catalogues.items()):
        country = next(p for p in countries if p['id'] == country_id)
        ordered = sorted(places, key=lambda p: p['name'])
        digest = hashlib.sha256(json.dumps(ordered, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
        filename = f"{country['sourceCode']}-{digest}.json"
        write_json(STATIC / 'catalogues' / filename, ordered)
        catalogue_manifest.append({
            'countryId': country_id, 'file': f'maps/catalogues/{filename}',
            'regions': sum(p['level'] == 'region' for p in places),
            'districts': sum(p['level'] == 'district' for p in places),
        })
    write_json(DATA / 'worldPlaces.json', sorted(countries, key=lambda p: p['name']))
    write_json(DATA / 'mapManifest.json', {
        'version': 1, 'builtOn': datetime.now(timezone.utc).date().isoformat(),
        'generator': version, 'sources': provenance, 'archives': manifest_archives,
        'countryCatalogues': catalogue_manifest,
        'naturalEarth': {'release': '5.1.2', 'scale': '1:10 million', 'boundaryDate': None,
                         'license': 'Public domain', 'licenseUrl': 'https://www.naturalearthdata.com/about/terms-of-use/'},
        'displayTopology': topology_report,
        'indiaDistricts': {
            'source': district_source,
            'featureCount': counts['india-districts'],
            'parentPolicy': 'Derived overlap with geoBoundaries ADM1 reference, matched to stable Natural Earth region IDs by ISO code; dominant match at least 90% of reference-covered area with at least 50% reference coverage, otherwise country only.',
            'unassignedRegionParents': district_unassigned,
            'license': 'ODbL 1.0', 'licenseUrl': 'https://opendatacommons.org/licenses/odbl/1-0/',
        },
    })
    print(json.dumps({'archives': manifest_archives, 'catalogues': len(catalogue_manifest),
                      'districtsWithoutRegionParent': district_unassigned}, indent=2))


if __name__ == '__main__':
    main()
