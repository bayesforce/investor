import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import {
  mapManifest,
  worldPlaces,
  worldPlaceById,
  getPlacePath,
  validateCountryCatalogue,
  loadCountryCatalogue,
  intersectsBounds,
  searchPlaces
} from '../mapGeography.ts';
import { createMapStyle } from '../mapStyle.ts';
import type {
  GeographicBounds,
  MapPlace,
  TileArchive
} from '../geographyTypes.ts';

const india = worldPlaces.find((place) => place.iso3 === 'IND')!;
const indiaEntry = mapManifest.countryCatalogues.find(
  (entry) => entry.countryId === india.id
)!;
const staticRoot = new URL('../../../../static/', import.meta.url);
const readCatalogue = (file: string) =>
  JSON.parse(readFileSync(new URL(file, staticRoot), 'utf8'));
const indiaPlaces = validateCountryCatalogue(
  readCatalogue(indiaEntry.file),
  india.id
);
const theme = {
  white: '#fdfdfc',
  ivory: '#f0efeb',
  graphite: '#202124',
  slate: '#62666c',
  border: '#e2e1dd',
  red: '#c51b21'
};
const archives = mapManifest.archives.map((archive) => ({
  ...archive,
  bounds: archive.bounds as GeographicBounds,
  url: `https://example.test/${archive.file}`
})) as TileArchive[];

test('ancestor boundaries remain stronger and paint above their children', () => {
  const style = createMapStyle(
    archives,
    worldPlaces,
    {
      boundaries: true,
      labels: true,
      cities: true,
      regions: true,
      districts: true
    },
    theme
  );
  const names = [
    'country-boundaries',
    'region-boundaries',
    'district-boundaries'
  ];
  const lines = names.map((id) => style.layers.find((l) => l.id === id)!);
  assert.ok(style.layers.indexOf(lines[0]) > style.layers.indexOf(lines[1]));
  assert.ok(style.layers.indexOf(lines[1]) > style.layers.indexOf(lines[2]));
  const opacities = lines.map((l) =>
    l.type === 'line' ? Number(l.paint?.['line-opacity']) : 0
  );
  assert.ok(opacities[0] > opacities[1] && opacities[1] > opacities[2]);
  const widths = lines.map((l) =>
    l.type === 'line' ? (l.paint?.['line-width'] as unknown as unknown[]) : []
  );
  for (const index of [4, 6, 8, 10])
    assert.ok(
      Number(widths[0][index]) > Number(widths[1][index]) &&
        Number(widths[1][index]) > Number(widths[2][index])
    );
});

test('archives match their checksums and use the PMTiles v3 contract', () => {
  for (const archive of mapManifest.archives) {
    const data = readFileSync(new URL(archive.file, staticRoot));
    assert.equal(data.subarray(0, 7).toString(), 'PMTiles');
    assert.equal(data[7], 3);
    assert.equal(data.length, archive.bytes);
    assert.equal(
      createHash('sha256').update(data).digest('hex'),
      archive.sha256
    );
    assert.match(archive.file, /-[a-f0-9]{12}\.pmtiles$/);
  }
  assert.equal(
    new Set(worldPlaces.map((place) => place.id)).size,
    worldPlaces.length
  );
  assert.ok(worldPlaces.some((place) => place.name === 'Monaco'));
  assert.ok(worldPlaces.some((place) => place.iso3 === 'VAT'));
  assert.equal(mapManifest.naturalEarth.boundaryDate, null);
  assert.equal(mapManifest.indiaDistricts.source.boundaryYear, '2021');
});

test('every country catalogue has valid identities, bounds and administrative parents', () => {
  for (const entry of mapManifest.countryCatalogues) {
    const places = validateCountryCatalogue(
      readCatalogue(entry.file),
      entry.countryId
    );
    assert.ok(worldPlaceById.has(entry.countryId));
    for (const place of places) {
      const [west, south, east, north] = place.bounds;
      assert.ok(
        west >= -180 && west <= 180 && east >= west && east - west <= 360,
        place.name
      );
      assert.ok(south >= -90 && north <= 90 && north >= south, place.name);
      assert.equal(place.countryId, entry.countryId);
    }
  }
  assert.equal(
    indiaPlaces.filter((place) => place.level === 'region').length,
    36
  );
  assert.equal(
    indiaPlaces.filter((place) => place.level === 'district').length,
    mapManifest.indiaDistricts.featureCount
  );
  for (const district of indiaPlaces.filter(
    (place) => place.level === 'district'
  )) {
    assert.equal(district.parentMethod, 'derived-reference-overlap');
    assert.equal(
      district.parentId === india.id,
      (district.parentOverlap ?? 0) < 0.9 ||
        (district.parentReferenceCoverage ?? 0) < 0.5
    );
  }
});

test('place paths retain the country, state and district without inventing missing ancestry', () => {
  const places = new Map<string, MapPlace>([
    ...worldPlaceById,
    ...indiaPlaces.map((place) => [place.id, place] as const)
  ]);
  const pune = indiaPlaces.find((place) => place.name === 'Pune')!;
  assert.deepEqual(
    getPlacePath(pune, places).map((place) => place.name),
    ['India', 'Maharashtra', 'Pune']
  );
  const uncertain = indiaPlaces.find(
    (place) => place.level === 'district' && place.parentId === india.id
  )!;
  assert.deepEqual(
    getPlacePath(uncertain, places).map((place) => place.id),
    [india.id, uncertain.id]
  );
  const broken = new Map(places);
  broken.set(pune.id, { ...pune, parentId: pune.id });
  assert.throws(() => getPlacePath(broken.get(pune.id)!, broken), /cycle/);
});

test('invalid catalogue releases and duplicate or missing parent identities are rejected', () => {
  assert.throws(() => validateCountryCatalogue([], india.id), /release/);
  const duplicate = structuredClone(indiaPlaces);
  duplicate[0] = duplicate[1];
  assert.throws(
    () => validateCountryCatalogue(duplicate, india.id),
    /identity/
  );
  const missing = structuredClone(indiaPlaces);
  Object.assign(missing[0], { parentId: 'missing' });
  assert.throws(() => validateCountryCatalogue(missing, india.id), /parent/);
  const invalid = structuredClone(indiaPlaces);
  Object.assign(invalid[0], { bounds: [1, 2, Number.NaN, 4] });
  assert.throws(() => validateCountryCatalogue(invalid, india.id), /extent/);
});

test('catalogue fetch errors and cancellation do not silently fall back to other places', async () => {
  const controller = new AbortController();
  let received: AbortSignal | null | undefined;
  const records = await loadCountryCatalogue(
    async (_url, init) => {
      received = init?.signal;
      return new Response(JSON.stringify(indiaPlaces));
    },
    '/catalogue',
    india.id,
    controller.signal
  );
  assert.equal(received, controller.signal);
  assert.equal(records.length, indiaPlaces.length);
  await assert.rejects(
    loadCountryCatalogue(
      async () => new Response(null, { status: 503 }),
      '/catalogue',
      india.id,
      controller.signal
    ),
    /HTTP 503/
  );
  controller.abort();
  await assert.rejects(
    loadCountryCatalogue(
      async (_url, init) => {
        init?.signal?.throwIfAborted();
        return new Response();
      },
      '/catalogue',
      india.id,
      controller.signal
    ),
    { name: 'AbortError' }
  );
});

test('viewport intersection handles wrapped worlds and leaves distant country archives unloaded', () => {
  assert.equal(
    intersectsBounds([170, -30, 200, 30], [175, -20, 180, -10]),
    true
  );
  assert.equal(
    intersectsBounds([-190, -30, -160, 30], [175, -20, 180, -10]),
    true
  );
  assert.equal(intersectsBounds([-540, -50, 540, 70], [67, 6, 98, 37]), true);
  assert.equal(intersectsBounds([-10, 40, 30, 60], [67, 6, 98, 37]), false);
  assert.equal(intersectsBounds([70, -70, 90, -40], [67, 6, 98, 37]), false);
});

test('search prioritizes exact names, folds accents and bounds rendered suggestions', () => {
  const records = [...worldPlaces, ...indiaPlaces];
  const byId = new Map(records.map((place) => [place.id, place]));
  assert.equal(searchPlaces(records, 'India', byId)[0].value, india.id);
  assert.equal(searchPlaces(records, 'Pune', byId)[0].label, 'Pune');
  assert.equal(
    searchPlaces(records, 'maharashtra', byId)[0].label,
    'Maharashtra'
  );
  assert.ok(searchPlaces(records, '', byId).length <= 20);
});

test('selection is a fill without an accent outline, and the renderer uses tiled geometry', () => {
  const style = createMapStyle(
    archives,
    worldPlaces,
    {
      boundaries: false,
      labels: false,
      cities: false,
      regions: true,
      districts: true
    },
    theme
  );
  assert.equal(style.glyphs, undefined);
  assert.equal(style.sources.administration.type, 'vector');
  assert.equal(style.sources.cities.type, 'vector');
  assert.ok(
    !('india-districts' in style.sources),
    'districts reuse the common administrative source'
  );
  assert.ok(
    !('regions' in style.sources),
    'regions reuse the common administrative source'
  );
  assert.equal(
    style.layers.find((layer) => layer.id === 'country-boundaries')?.layout
      ?.visibility,
    'none'
  );
  assert.ok(
    style.layers
      .filter((layer) => layer.id.startsWith('selected-'))
      .every((layer) => layer.type === 'fill')
  );
  const selection = style.layers.find(
    (layer) => layer.id === 'selected-cells'
  )!;
  assert.equal(selection.type, 'fill');
  assert.equal(
    'source-layer' in selection && selection['source-layer'],
    'cells'
  );
  assert.ok(
    style.layers
      .filter((layer) => layer.type === 'fill')
      .every(
        (layer) => 'source-layer' in layer && layer['source-layer'] === 'cells'
      )
  );
  assert.ok(
    style.layers
      .filter((layer) => layer.type === 'line')
      .every(
        (layer) =>
          'source-layer' in layer && layer['source-layer'] === 'borders'
      )
  );
  assert.equal(
    style.layers.filter(
      (layer) =>
        layer.type === 'line' && layer.paint?.['line-color'] === theme.red
    ).length,
    0
  );
});
