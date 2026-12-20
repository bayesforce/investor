# Progressive administrative map

These are imported geographic reference datasets, not design fixtures or live administrative records. The renderer reads locally hosted **PMTiles v3 vector archives** through HTTP byte ranges. It loads tiles at the current zoom and viewport rather than whole-country GeoJSON files. Local DM Sans provides the labels. No external basemap, font endpoint, location tracking or API token is required.

## Sources and coverage

| Layer | Pinned source | Coverage | Time and rights |
| --- | --- | --- | --- |
| Countries and territories | Natural Earth `v5.1.2`, 1:10 million ADM0 | 258 mapped source areas, including microstates | Public domain; legal boundary dates unknown |
| States and regions | Natural Earth `v5.1.2`, 1:10 million ADM1 | 4,596 source areas across 251 country catalogues | Public domain; source classifications and dates must not be treated as certified current administrative coverage |
| Cities | Natural Earth `v5.1.2`, populated places | 7,342 reference places, with zoom and capital ranks | Public domain; not a complete settlement directory or a current population dataset |
| India districts | geoBoundaries `9469f09`, simplified IND ADM2, `IND-ADM2-76128533` | 735 source shapes; 734 mapped districts after excluding the source no-data placeholder | Represented year 2021, build 12 December 2023; source: Pathways Data Pvt. Ltd. and lgdirectory.gov.in; ODbL 1.0 |

Natural Earth uses generalized de facto geography. Its scale is **1:10 million**, not ten metre resolution. More zoom does not add precision. The upstream India metadata reports 736 units, while both its full and simplified files contain 735 features; the application reports the actual available shapes. Original source metadata is retained in `mapManifest.json`. Collection-level geoBoundaries statements do not replace the district source's recorded ODbL terms.

Sources:

- [Natural Earth release](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson) and [public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/).
- [Pinned India district release](https://github.com/wmgeolab/geoBoundaries/tree/9469f09/releaseData/gbOpen/IND/ADM2) and [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

`mapManifest.json` records every source URL/checksum, archive URL/checksum/size, zoom range, extent, country catalogue and original district metadata. `worldPlaces.json` is the compact country search index. Source IDs are namespaced Natural Earth or geoBoundaries identities, not names or ISO codes that can be missing, duplicated or changed.

Country catalogues under `static/maps/catalogues/` load only when the user selects a country or one of its administrative areas. India includes states and districts in one catalogue. Other catalogues contain first-level areas. Search includes countries plus administrative records loaded in this map session and renders at most 20 suggestions.

## Shared display hierarchy

The global geometry model is a **bottom-up leaf mesh**, independent of country and administrative depth. Parents have no independent display polygons. Every accepted leaf names its known ancestors; the importer nodes all leaf boundaries into planar cells, rolls every ancestor up from those cells and emits each shared border once. Country, state and district selection all color the same cells by ancestry.

Source admission and display topology are separate responsibilities:

1. Retain Natural Earth's de facto country extents as an explicit admission policy on a one-millionth-degree coordinate grid. Original downloads remain unchanged.
2. Resolve overlapping siblings in stable source-ID order. A complete source coverage is reconciled to its admitted extent: constrained triangles partition connected simplification gaps among adjacent display children. Explicit no-data areas and detached missing components stay unassigned. These **derived display adjustments** are recorded by place and area in the manifest; they do not establish official boundaries or new administrative relationships. Partial datasets must use ordinary `partition_children`, retaining missing coverage, rather than declaring complete coverage.
3. For the India snapshot, exclude the source `DATA NOT AVAILABLE` shape from named coverage and protect that area from gap assignment. Match district parent candidates against the pinned geoBoundaries ADM1 reference (DataMeet/ECI, CC BY 2.5 India), cross-referenced to stable regional IDs by ISO code or normalized exact name. A candidate must own at least 90% of the reference-covered district area, with at least 50% reference coverage. Ambiguous matches retain their country parent. Scores remain in the catalogue; this is an inferred navigation relationship, not an official crosswalk.
4. Feed only admitted leaf areas and ancestry to `leaf_topology.py`. Explicitly uncovered pieces carry only their known parent ancestry. Overlapping ownership across incompatible source paths retains their common ancestry or neutral ownership, with conflict counts recorded. Do not invent a district or force uncertain parent links.
5. Node the global graph and polygonize its atomic cells. All ancestor geometries, catalogue bounds and representative labels derive from unions of those cells. `borders` contains each ownership edge at its first differing administrative level, rather than repeated outlines for every ancestor.
6. Coarsen by removing deeper graph edges and re-noding the remaining arcs. Country coverage is transmitted at tile zooms 0–2, regions at 3–5 and districts at 6–8. `projected_coverage.py` normalizes each coverage in fixed-point Web Mercator, using OverlayNG snap-rounding noding where necessary. Contacting interior/exterior rings are partitioned with constrained Delaunay triangulation, preserving area and ancestry without introducing new boundary vertices. `display_pyramid.py` applies GEOS topology-preserving coverage Visvalingam–Whyatt simplification globally at each zoom before tiling. Its area-based tolerance is derived from 0.6 screen pixels, increased to 1.2 at the first reveal of a finer level (zooms 3 and 6) to stay within the tile budgets; this is a generalization parameter, not an accuracy guarantee or strict Hausdorff bound. The finest zoom keeps its vertices, apart from the shared quantization grid, which is 16 times finer than its MVT grid. No parent or tile independently simplifies a shared border. After Tippecanoe quantization, `tile_topology.py` derives final borders from encoded cells so polygon cleaning cannot leave an independently rounded outline.

All administration uses one physical PMTiles archive with `cells`, `borders`, `region-labels` and `district-labels` layers. The three administrative manifest entries describe coverage views of that shared source. Financial overlays and cities remain separate sources. Selection uses a delimiter-safe ancestry membership expression, and hit testing resolves the deepest visible known ancestor. Panning preserves selection; choosing a search result fits its derived bounds. The overview uses a viewport-dependent zoom-out floor and renders one world. Longitude wrapping is enabled only when the flat viewport spans less than a full world, preserving dateline areas without repeated overview continents. Overview resizing recalculates the floor, while regional resizing preserves context. Zoom controls disable at their reachable limits.

This model applies worldwide now, with the deepest validated data currently available in each area. It does **not** imply worldwide district coverage. Tests exercise cross-country ownership, shared junctions, explicit gaps, conflicts, zoom coarsening and a level below districts. Adding deeper coverage replaces the relevant accepted leaves and rebuilds all affected ancestors; no new parent outlines should be imported into the renderer.

The ADM1 matching reference has source metadata year 2011 and build date December 2023, and includes newer administrative units. It is used only as a spatial matching reference, never as certified 2011 or current legal geography. Its original metadata, all input checksums, exclusions and display transformation policy are retained in `mapManifest.json`.

These display shapes are **reconciled derivatives**, not unmodified publisher polygons. The combined administrative archive is distributed under ODbL with source attribution; Natural Earth originals remain public domain and the DataMeet reference retains its CC BY 2.5 India attribution. Financial layers remain separate sources. The source popover links the archive, catalogue and source terms.

## Rebuild

Build-time tools: Python 3.12+, the pinned packages in `scripts/geography/requirements.txt`, and [Felt Tippecanoe 2.79.0](https://github.com/felt/tippecanoe/releases/tag/2.79.0). Tippecanoe is not a runtime server dependency.

```sh
python3 -m venv /tmp/investor-map-build
/tmp/investor-map-build/bin/pip install -r scripts/geography/requirements.txt
# Build/install Tippecanoe 2.79.0 separately, or pass its executable below.
/tmp/investor-map-build/bin/python scripts/geography/build_map_tiles.py \
  --tippecanoe /path/to/tippecanoe
```

The importer caches the source downloads under `~/.cache/investor/geography/` by default; override with `--cache-dir`. It refuses changed input at an existing pinned URL. It normalizes properties and identities, derives representative label points and conservative parent relationships, builds tiles on the common grid and writes the metadata/catalogues. Review source, identity, time, coverage and licence changes before accepting a new release.

Archive and catalogue filenames have fingerprints. New archives are generated outside the served directory and then published by rename, with the manifest written last. Rebuilding unchanged inputs reuses matching archives. A compressed leaf-mesh checkpoint in the build cache is keyed by all admitted leaf geometries, ancestry and the topology code, allowing interrupted downstream tile builds to resume without repeating the global mesh calculation. The zoom pyramid has a separate input/code/GEOS checksum checkpoint and publishes its receipt only after a complete write. Geometry inputs are released before tile compilation; bounded batches and two isolated worker processes finalize tiles without inheriting the world importer heap. Preserve old fingerprinted assets while deployed clients may still reference them; garbage-collect them during a coordinated release, not during a live build.

The administrative layer views share one physical archive; cities have a separate archive. They are **not** downloaded in full by the browser. The current country, region and district coverage shares tile zoom 8 and overzooms together through map zoom 12; cities stop at tile zoom 9. Regional coverage enters at tile zoom 3 and districts at 6, so low-zoom tiles omit deeper detail. The published manifest supplies the same thresholds to boundary styles, labels, hit testing and status text. This bounds tile counts for generalized administrative geography. Point dropping is disabled so capitals and required labels remain available; the style handles label collisions and per-place zoom thresholds.

The host must support HTTP Range requests with `206 Partial Content`. Do not gzip an entire PMTiles archive. The checked-in Nginx config adds long-lived immutable caching for fingerprinted map assets and preserves byte ranges. Vite dev and preview support the same range reads. Deploying to a CDN/object store needs equivalent range and caching behavior, plus CORS when hosted on a different origin.

```sh
/tmp/investor-map-build/bin/python -m unittest discover -s scripts/geography/tests
# After rebuilding, validate global leaf unions, zoom footprints and actual decoded tile seams:
/tmp/investor-map-build/bin/python -m unittest discover -s scripts/geography/tests/integration
cd frontend
node --import ./src/lib/workspace/tabs/tests/register-svelte-loader.mjs --test src/lib/geography/tests/*.test.ts src/lib/workspace/tabs/tests/*.test.ts
```

## Rendering and resource budgets

The browser performs no country unions, coverage simplification or global mesh construction. MapLibre decodes viewport tiles in workers and renders them with WebGL. PMTiles uses indexed HTTP byte ranges. Archive size can grow independently of the visible working set; it is not a browser memory target.

Every finalized administrative tile is checked before publication: at most **50,000 encoded vertices, 4,096 features and 128 KiB compressed**. Counts include both fills and final borders. Builds exceeding a budget fail explicitly; adjust shared generalization or reveal detail at a finer tile zoom, rather than dropping arbitrary areas or shipping an unlimited tile. Per-zoom totals and maxima are recorded in `displayTopology.tileBudgets`.

`mapDetail.ts` selects conservative runtime budgets. Machines reporting at most 4 GB, and browsers without that API, retain at most 24 unused tiles per source, use one decoder worker and cap pixel ratio at 1.5. The other profile retains 48 unused tiles per source, uses two workers and caps pixel ratio at 2. Visible tiles are additional to the unused-tile cache. These are working-set controls, not a promise of a fixed total RAM footprint across browsers, drivers and displays. The shared directory cache is limited to 64 entries. Leaving the map releases WebGL, workers and protocol caches while retaining navigation state. Hover hit testing is limited to animation frames and paused during camera movement. Layer styles change when controls change, rather than on every pan frame. Obsolete zoom requests are cancellable.

Keep country, state and district lines independently styled and progressive. Draw district lines first, then states, then countries. Ancestor outlines stay visible and heavier as deeper data appears, using the same ownership graph throughout. Selection remains a subtle fill with no accent outline.

Future thematic sources must be activated only when enabled and use their own viewport tiles and density budgets. Large place directories need a bounded search index and sharded catalogues before village-scale publication. The current offline canonical world-mesh build still materializes imported geometry; it is not an out-of-core worldwide cadastral processor. At that scale, partition ingestion and canonical topology by shared boundary arcs and spatial shards on disk. Keep that offline concern separate from the bounded browser tile path.

## Adding another district dataset

Add licensed, versioned leaf polygons and stable ancestry to the admission adapter, then rebuild the shared mesh. Declare the dataset's actual complete/partial coverage and explicit no-data areas; retain missing coverage at its known depth. Validate parent relationships or keep the known country fallback. Publish the country's catalogue, source dates, licensing and coverage view through the registry. The current UI supports country, region and district; a deeper level also needs its reveal threshold, label/control and catalogue contract, while the mesh and ancestry resolver already accept arbitrary numeric depths and the archive builder expands its tile zoom range with the deepest level. Do not add independent parent polygon layers.

Subsequent financial geography remains separate thematic sources over this administrative base. Large global search should move behind a place-search API rather than preloading a global district catalogue. Precise geometry measurements should use canonical source geometry and an appropriate geodesic/projected calculation, not generalized display tiles.
