import type {
  LayerSpecification,
  StyleSpecification,
  VectorSourceSpecification
} from 'maplibre-gl';
import type {
  MapLayerState,
  MapTheme,
  TileArchive,
  WorldPlace
} from './geographyTypes';
import { regionZoom, districtZoom } from './mapDetail';

export const placeSourceId = 'administration';
export function tileSource(archive: TileArchive): VectorSourceSpecification {
  return {
    type: 'vector',
    url: `pmtiles://${archive.url}`,
    minzoom: archive.minZoom,
    maxzoom: archive.maxZoom,
    bounds: archive.bounds,
    promoteId: 'placeId'
  };
}
export function createMapStyle(
  archives: TileArchive[],
  places: readonly WorldPlace[],
  layers: MapLayerState,
  theme: MapTheme
): StyleSpecification {
  const countries = archives.find((archive) => archive.id === 'countries')!;
  const cities = archives.find((archive) => archive.id === 'cities')!;
  return {
    version: 8,
    sources: {
      [placeSourceId]: tileSource(countries),
      cities: tileSource(cities),
      'country-labels': {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: places.map((place) => ({
            type: 'Feature',
            properties: { name: place.sourceName, rank: place.labelRank },
            geometry: { type: 'Point', coordinates: place.label }
          }))
        }
      }
    },
    layers: [
      {
        id: 'ocean',
        type: 'background',
        paint: { 'background-color': theme.white }
      },
      {
        id: 'land',
        type: 'fill',
        source: placeSourceId,
        'source-layer': 'cells',
        paint: {
          'fill-color': theme.ivory,
          'fill-opacity': 0.75,
          'fill-antialias': false
        }
      },
      {
        id: 'selected-cells',
        type: 'fill',
        source: placeSourceId,
        'source-layer': 'cells',
        paint: {
          'fill-color': theme.red,
          'fill-antialias': false,
          'fill-opacity': [
            'case',
            [
              'all',
              ['!=', ['coalesce', ['global-state', 'selectedPlaceId'], ''], ''],
              [
                'in',
                [
                  'concat',
                  '|',
                  ['coalesce', ['global-state', 'selectedPlaceId'], ''],
                  '|'
                ],
                ['get', 'lineage']
              ]
            ],
            0.09,
            0
          ]
        }
      },
      // Paint ancestors last, keeping their edges clear at child junctions.
      ...[2, 1, 0].map(
        (level) =>
          ({
            id:
              level === 0
                ? 'country-boundaries'
                : level === 1
                  ? 'region-boundaries'
                  : 'district-boundaries',
            type: 'line',
            source: placeSourceId,
            'source-layer': 'borders',
            filter: ['==', ['get', 'adminLevel'], level],
            minzoom: [0, regionZoom, districtZoom][level],
            layout: {
              visibility:
                layers.boundaries &&
                (level !== 1 || layers.regions) &&
                (level !== 2 || layers.districts)
                  ? 'visible'
                  : 'none'
            },
            paint: {
              'line-color': level === 0 ? theme.graphite : theme.slate,
              'line-opacity': [0.72, 0.66, 0.4][level],
              'line-width': [
                'interpolate',
                ['linear'],
                ['zoom'],
                1,
                [0.9, 0.65, 0.4][level],
                5,
                [1.35, 0.85, 0.5][level],
                9,
                [1.9, 1.05, 0.6][level],
                12,
                [2.1, 1.2, 0.7][level]
              ]
            }
          }) as LayerSpecification
      ),
      ...[0, 1, 2].map(
        (group) =>
          ({
            id: `country-labels-${group}`,
            type: 'symbol',
            source: 'country-labels',
            minzoom: [0, 2.2, 3.7][group],
            filter:
              group === 0
                ? ['<=', ['get', 'rank'], 2]
                : group === 1
                  ? [
                      'all',
                      ['>', ['get', 'rank'], 2],
                      ['<=', ['get', 'rank'], 4]
                    ]
                  : ['>', ['get', 'rank'], 4],
            layout: {
              visibility: layers.labels ? 'visible' : 'none',
              'text-field': ['get', 'name'],
              'text-font': ['DM Sans Variable'],
              'text-size': [
                'interpolate',
                ['linear'],
                ['zoom'],
                1,
                10,
                4,
                12,
                7,
                13
              ],
              'text-max-width': 8,
              'text-padding': 7,
              'symbol-sort-key': ['get', 'rank'],
              'text-allow-overlap': false
            },
            paint: {
              'text-color': theme.slate,
              'text-halo-color': theme.white,
              'text-halo-width': 1.5,
              'text-opacity': [
                'interpolate',
                ['linear'],
                ['zoom'],
                7,
                1,
                9,
                0.35
              ]
            }
          }) as LayerSpecification
      ),
      {
        id: 'city-points',
        type: 'circle',
        source: 'cities',
        'source-layer': 'cities',
        minzoom: 3,
        filter: ['>=', ['zoom'], ['get', 'minLabelZoom']],
        layout: { visibility: layers.cities ? 'visible' : 'none' },
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            3,
            1.5,
            8,
            2.2,
            12,
            2.8
          ],
          'circle-color': theme.slate,
          'circle-stroke-color': theme.white,
          'circle-stroke-width': 1
        }
      },
      {
        id: 'city-labels',
        type: 'symbol',
        source: 'cities',
        'source-layer': 'cities',
        minzoom: 3,
        filter: ['>=', ['zoom'], ['get', 'minLabelZoom']],
        layout: {
          visibility: layers.cities && layers.labels ? 'visible' : 'none',
          'text-field': ['get', 'name'],
          'text-font': ['DM Sans Variable'],
          'text-size': [
            'interpolate',
            ['linear'],
            ['zoom'],
            3,
            10.5,
            7,
            11.5,
            11,
            12.5
          ],
          'text-anchor': 'top-left',
          'text-offset': [0.4, 0.35],
          'text-padding': 6,
          'symbol-sort-key': ['get', 'rank'],
          'text-variable-anchor': [
            'top-left',
            'bottom-left',
            'top-right',
            'bottom-right'
          ]
        },
        paint: {
          'text-color': theme.graphite,
          'text-halo-color': theme.white,
          'text-halo-width': 1.5
        }
      }
    ]
  };
}
