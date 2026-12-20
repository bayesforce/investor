import manifest from '#lib/data/economic-atlas/geography/mapManifest.json' with { type: 'json' };

/** Use the published pyramid's reveal levels for styles and hit testing. */
export const regionZoom = manifest.archives.find(
  (a) => a.id === 'regions'
)!.minZoom;
export const districtZoom = manifest.archives.find(
  (a) => a.id === 'india-districts'
)!.minZoom;

export function mapResourceBudget(deviceMemory = 4, pixelRatio = 1) {
  const constrained = deviceMemory <= 4;
  return {
    workerCount: constrained ? 1 : 2,
    maxTileCacheSize: constrained ? 24 : 48,
    pixelRatio: Math.min(pixelRatio, constrained ? 1.5 : 2)
  };
}
