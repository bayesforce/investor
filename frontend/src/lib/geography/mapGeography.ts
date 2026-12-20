import manifest from '#lib/data/economic-atlas/geography/mapManifest.json' with { type: 'json' };
import catalogue from '#lib/data/economic-atlas/geography/worldPlaces.json' with { type: 'json' };
import type {
  GeographicBounds,
  MapPlace,
  WorldPlace
} from './geographyTypes.ts';

export const mapManifest = manifest;
export const worldPlaces = catalogue as unknown as readonly WorldPlace[];
export const worldPlaceById = new Map(
  worldPlaces.map((place) => [place.id, place])
);
export const countryCatalogues = new Map(
  manifest.countryCatalogues.map((entry) => [entry.countryId, entry])
);

export function getPlacePath(
  place: MapPlace | null,
  places: ReadonlyMap<string, MapPlace>
): MapPlace[] {
  const path: MapPlace[] = [];
  const visited = new Set<string>();
  while (place) {
    if (visited.has(place.id))
      throw new Error('The geographic hierarchy contains a cycle.');
    visited.add(place.id);
    path.unshift(place);
    place = place.parentId ? (places.get(place.parentId) ?? null) : null;
  }
  return path;
}

export function validateCountryCatalogue(
  value: unknown,
  countryId: string
): MapPlace[] {
  const entry = countryCatalogues.get(countryId);
  if (
    !entry ||
    !Array.isArray(value) ||
    value.length !== entry.regions + entry.districts
  )
    throw new Error(
      'The place catalogue does not match its geographic release.'
    );
  const ids = new Set<string>();
  for (const place of value) {
    if (
      !place ||
      typeof place.id !== 'string' ||
      ids.has(place.id) ||
      worldPlaceById.has(place.id) ||
      typeof place.name !== 'string' ||
      place.countryId !== countryId ||
      !['region', 'district'].includes(place.level) ||
      !manifest.archives.some(
        (archive) =>
          archive.id === place.sourceId &&
          archive.level === place.level &&
          (!archive.countryId || archive.countryId === countryId)
      ) ||
      !Array.isArray(place.bounds) ||
      place.bounds.length !== 4 ||
      !place.bounds.every(Number.isFinite) ||
      place.bounds[0] < -180 ||
      place.bounds[0] > 180 ||
      place.bounds[2] < place.bounds[0] ||
      place.bounds[2] - place.bounds[0] > 360 ||
      place.bounds[1] < -90 ||
      place.bounds[3] > 90 ||
      place.bounds[3] < place.bounds[1] ||
      !Array.isArray(place.label) ||
      place.label.length !== 2 ||
      !place.label.every(Number.isFinite)
    )
      throw new Error('A geographic place has an invalid identity or extent.');
    ids.add(place.id);
  }
  const allPlaces = new Map<string, MapPlace>([
    [countryId, worldPlaceById.get(countryId)!],
    ...value.map((place) => [place.id, place] as const)
  ]);
  for (const place of value) {
    const parent = allPlaces.get(place.parentId);
    if (
      !parent ||
      (place.level === 'region' && parent.level !== 'country') ||
      parent.level === 'district'
    )
      throw new Error(
        'A geographic place has an unavailable administrative parent.'
      );
    getPlacePath(place, allPlaces);
  }
  return value;
}

export async function loadCountryCatalogue(
  fetcher: typeof fetch,
  url: string,
  countryId: string,
  signal: AbortSignal
) {
  const response = await fetcher(url, { signal });
  if (!response.ok)
    throw new Error(
      `Place search could not be loaded (HTTP ${response.status}).`
    );
  return validateCountryCatalogue(await response.json(), countryId);
}

export function intersectsBounds(
  view: GeographicBounds,
  extent: GeographicBounds
) {
  if (view[3] < extent[1] || view[1] > extent[3]) return false;
  if (view[2] - view[0] >= 360) return true;
  const west = ((((view[0] + 180) % 360) + 360) % 360) - 180;
  const east = west + (view[2] - view[0]);
  return [-360, 0, 360].some(
    (offset) => east >= extent[0] + offset && west <= extent[2] + offset
  );
}

export function searchPlaces(
  places: readonly MapPlace[],
  query: string,
  parents: ReadonlyMap<string, MapPlace>
) {
  const fold = (value: string) =>
    value
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim();
  const search = fold(query);
  return places
    .map((place) => {
      const parent = place.parentId ? parents.get(place.parentId) : null;
      const description =
        place.level === 'country'
          ? 'Country / territory'
          : `${place.level === 'region' ? 'State / region' : 'District'} · ${parent?.name ?? 'Parent unavailable'}`;
      const label = fold(place.name);
      const rank = label === search ? 0 : label.startsWith(search) ? 1 : 2;
      return {
        value: place.id,
        label: place.name,
        description,
        rank,
        matches:
          !search ||
          fold(
            `${place.name} ${description} ${(place as Partial<WorldPlace>).iso3 ?? ''}`
          ).includes(search)
      };
    })
    .filter((item) => item.matches)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 20);
}
