import type { Map as LibreMap } from 'maplibre-gl';

export const worldBounds: [[number, number], [number, number]] = [
  [-180, -57],
  [180, 83]
];

/** Wrapping is safe only when the viewport spans less than one longitude cycle.
 * Keep it at regional scales so Fiji and other dateline places remain whole.
 */
export function canWrapWorld(
  width: number,
  height: number,
  zoom: number,
  bearing = 0
) {
  const angle = (bearing * Math.PI) / 180;
  const longitudeSpan =
    Math.abs(Math.cos(angle)) * width + Math.abs(Math.sin(angle)) * height;
  return 512 * 2 ** zoom > longitudeSpan + 1;
}

/** A single-world overview with a viewport-dependent zoom-out stop. */
export function worldCamera(map: LibreMap) {
  let changing = false;
  let width = 0;
  let height = 0;
  function updateWrapping() {
    if (changing) return;
    changing = true;
    try {
      const container = map.getContainer();
      const wrap = canWrapWorld(
        container.clientWidth,
        container.clientHeight,
        map.getZoom(),
        map.getBearing()
      );
      if (map.getRenderWorldCopies() !== wrap) map.setRenderWorldCopies(wrap);
    } finally {
      changing = false;
    }
  }
  function settleOverview() {
    if (changing || map.getRenderWorldCopies()) return;
    changing = true;
    try {
      const center = map.getCenter();
      if (
        map.getZoom() <= map.getMinZoom(true) + 0.001 &&
        Math.abs(center.lng) > 0.001
      ) {
        map.jumpTo({ center: [0, center.lat] });
      } else if (Math.abs(center.lng) > 180) {
        map.jumpTo({ center: center.wrap() });
      }
    } finally {
      changing = false;
    }
  }
  function resize() {
    const container = map.getContainer();
    const nextWidth = container.clientWidth;
    const nextHeight = container.clientHeight;
    if (
      !nextWidth ||
      !nextHeight ||
      (width === nextWidth && height === nextHeight)
    )
      return;
    width = nextWidth;
    height = nextHeight;
    const previousZoom = map.getZoom();
    const previousMinimum = map.getMinZoom(true);
    map.resize();
    const overview = map.cameraForBounds(worldBounds, {
      padding: 30,
      bearing: 0
    });
    if (overview?.zoom !== undefined && Number.isFinite(overview.zoom)) {
      // Workspace layout can briefly measure only a few pixels during mount.
      // MapLibre accepts no minimum below -2, even for that transient size.
      overview.zoom = Math.max(-2, Math.min(map.getMaxZoom(), overview.zoom));
      const wasOverview =
        previousZoom <= Math.max(previousMinimum, overview.zoom) + 0.001;
      map.setMinZoom(overview.zoom);
      if (wasOverview) map.jumpTo({ ...overview, pitch: 0, bearing: 0 });
    }
    updateWrapping();
    settleOverview();
  }
  map.on('move', updateWrapping);
  map.on('moveend', settleOverview);
  resize();
  return {
    resize,
    destroy: () => {
      map.off('move', updateWrapping);
      map.off('moveend', settleOverview);
    }
  };
}
