import type { Map as LibreMap } from 'maplibre-gl';
import type { MapLayerState, MapTheme } from './geographyTypes';
import { regionZoom, districtZoom } from './mapDetail';

/** Only label visibility varies by level; geometry is one shared cell mesh. */
export function administrativeLayers(map: LibreMap, theme: MapTheme) {
  for (const [prefix, level, layer] of [
    ['region', 1, 'region-labels'],
    ['district', 2, 'district-labels']
  ] as const) {
    map.addLayer(
      {
        id: `${prefix}-labels`,
        type: 'symbol',
        source: 'administration',
        'source-layer': layer,
        minzoom: level === 1 ? regionZoom : districtZoom + 0.2,
        layout: {
          'text-field':
            level === 2
              ? ['concat', ['get', 'name'], ' district']
              : ['get', 'name'],
          'text-font': ['DM Sans Variable'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 4, 10.5, 11, 12],
          'text-max-width': 9,
          'text-padding': 12
        },
        paint: {
          'text-color': theme.slate,
          'text-halo-color': theme.white,
          'text-halo-width': 1.5
        }
      },
      'city-points'
    );
  }
  return {
    sync(layers: MapLayerState) {
      map.setLayoutProperty(
        'region-boundaries',
        'visibility',
        layers.boundaries && layers.regions ? 'visible' : 'none'
      );
      map.setLayoutProperty(
        'district-boundaries',
        'visibility',
        layers.boundaries && layers.districts ? 'visible' : 'none'
      );
      map.setLayoutProperty(
        'region-labels',
        'visibility',
        layers.labels && layers.regions ? 'visible' : 'none'
      );
      map.setLayoutProperty(
        'district-labels',
        'visibility',
        layers.labels && layers.districts ? 'visible' : 'none'
      );
    }
  };
}
