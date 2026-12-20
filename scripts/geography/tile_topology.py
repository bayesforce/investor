"""Derive tile borders after integer quantization, from the displayed cells.

Polygon cleaning can collapse subpixel areas independently of line features.
Building the border graph last makes visible fill/border agreement a property
of the encoded artifact, not just the source GeoJSON.
"""
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
import gzip
import json
from itertools import islice
from multiprocessing import get_context

import mapbox_vector_tile
from pmtiles.reader import Reader, MmapSource, all_tiles
from pmtiles.tile import zxy_to_tileid
from pmtiles.writer import write
from shapely import get_parts, line_merge, node
from shapely.geometry import MultiLineString, mapping, shape
from shapely.strtree import STRtree

from leaf_topology import edge_level, common_path

MAX_TILE_VERTICES = 50000
MAX_TILE_BYTES = 128 * 1024
MAX_TILE_FEATURES = 4096


def coordinate_count(coordinates):
    if not coordinates:
        return 0
    if isinstance(coordinates[0], (int, float)):
        return 1
    return sum(coordinate_count(part) for part in coordinates)


def borders_from_cells(features):
    geometries = [shape(feature['geometry']) for feature in features]
    paths = [json.loads(feature['properties']['path']) for feature in features]
    if not geometries:
        return []
    tree = STRtree(geometries)
    lines = []
    for geometry in geometries:
        boundary = geometry.boundary
        lines.extend(get_parts(boundary))
    network = node(MultiLineString(lines))
    grouped = defaultdict(list)
    for line in get_parts(network):
        # Noding splits every ownership junction. An interior point therefore
        # identifies adjacent cells without including endpoint-only neighbours.
        indices = tree.query(line.interpolate(.5, normalized=True),
                             predicate='dwithin', distance=1e-7)
        owners = [paths[int(index)] for index in indices]
        if not owners:
            continue
        if len(owners) == 1:
            level = edge_level(owners[0], []) if owners[0] else 0
        elif all(path == owners[0] for path in owners[1:]):
            continue
        else:
            shared = common_path(owners)
            level = min(edge_level(path, shared) for path in owners if path != shared)
        grouped[level].append(line)
    return [{'geometry': mapping(line_merge(MultiLineString(lines))),
             'properties': {'adminLevel': level}}
            for level, lines in sorted(grouped.items())]


def encode_tile(item):
    position, payload = item
    if payload[:2] == b'\x1f\x8b':
        payload = gzip.decompress(payload)
    layers = mapbox_vector_tile.decode(payload)
    cells = layers.get('cells', {}).get('features', [])
    extent = layers.get('cells', {}).get('extent', 4096)
    layers['borders'] = {'features': borders_from_cells(cells), 'extent': extent}
    encoded = mapbox_vector_tile.encode([
        {'name': name, 'features': layer['features'], 'options': {'extents': layer['extent']}}
        for name, layer in layers.items()
    ])
    payload = gzip.compress(encoded, mtime=0)
    stats = {'vertices': sum(coordinate_count(f['geometry']['coordinates'])
                             for layer in layers.values() for f in layer['features']),
             'features': sum(len(layer['features']) for layer in layers.values()),
             'bytes': len(payload)}
    if stats['vertices'] > MAX_TILE_VERTICES or stats['bytes'] > MAX_TILE_BYTES or stats['features'] > MAX_TILE_FEATURES:
        raise ValueError(f'Tile {position} exceeds its rendering budget: {stats}. Adjust the shared zoom pyramid before publishing.')
    return zxy_to_tileid(*position), payload, stats


def finalize_mesh_tiles(source, destination):
    """Stream the tile pyramid through a bounded offline worker pool."""
    with source.open('rb') as stream, write(str(destination)) as output:
        mapped = MmapSource(stream)
        reader = Reader(mapped)
        header, metadata = reader.header(), reader.metadata()
        totals = {}
        processed = 0
        # Spawn avoids inheriting the importer's multi-gigabyte source graph.
        with ProcessPoolExecutor(max_workers=2, mp_context=get_context('spawn')) as pool:
            tiles = iter(all_tiles(mapped))
            while batch := list(islice(tiles, 128)):
                for tile_id, payload, stats in pool.map(encode_tile, batch, chunksize=16):
                    output.write_tile(tile_id, payload)
                    from pmtiles.tile import tileid_to_zxy
                    zoom = tileid_to_zxy(tile_id)[0]
                    entry = totals.setdefault(zoom, {'tiles':0,'bytes':0,'vertices':0,'maxTileBytes':0,'maxTileVertices':0})
                    entry['tiles'] += 1
                    entry['bytes'] += stats['bytes']
                    entry['vertices'] += stats['vertices']
                    entry['maxTileBytes'] = max(entry['maxTileBytes'], stats['bytes'])
                    entry['maxTileVertices'] = max(entry['maxTileVertices'], stats['vertices'])
                    processed += 1
                if processed % 4096 == 0:
                    print(f'Finalized {processed} budget-checked tiles', flush=True)
        metadata['vector_layers'] = [layer for layer in metadata.get('vector_layers',[]) if layer['id'] != 'borders'] + [
            {'id':'borders','fields':{'adminLevel':'Number'},'minzoom':header['min_zoom'],'maxzoom':header['max_zoom']}]
        metadata.pop('tilestats', None)
        output.finalize(header, metadata)
        return {'maxTileVertices':MAX_TILE_VERTICES,'maxTileBytes':MAX_TILE_BYTES,
                'maxTileFeatures':MAX_TILE_FEATURES,'zooms':totals}
