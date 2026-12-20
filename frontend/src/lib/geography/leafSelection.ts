import type { MapLayerState } from './geographyTypes.ts';
import { regionZoom, districtZoom } from './mapDetail.ts';
export type AncestryEntry = [level: number, id: string, name: string];

/** This lookup accepts any depth; adding a finer level does not change it. */
export function resolveCellPath(
  encoded: unknown,
  visibleLevels: readonly number[]
) {
  if (typeof encoded !== 'string') return null;
  let path: AncestryEntry[];
  try {
    path = JSON.parse(encoded);
  } catch {
    return null;
  }
  if (
    !Array.isArray(path) ||
    path.some(
      (entry) =>
        !Array.isArray(entry) ||
        !Number.isInteger(entry[0]) ||
        typeof entry[1] !== 'string' ||
        typeof entry[2] !== 'string'
    )
  )
    return null;
  return (
    [...path].reverse().find((entry) => visibleLevels.includes(entry[0])) ??
    null
  );
}
export function visibleAdminLevels(zoom: number, layers: MapLayerState) {
  return [
    0,
    ...(layers.regions && zoom >= regionZoom ? [1] : []),
    ...(layers.districts && zoom >= districtZoom ? [2] : [])
  ];
}
