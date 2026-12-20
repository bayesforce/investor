# Administrative map performance reference

Measured on 20 December 2026. This compares the previous administrative archive (`administration-34b2a488acb9.pmtiles`) with the optimized archive (`administration-a802128bc7cd.pmtiles`). The geographic source snapshots and canonical administrative identities are unchanged. This is a historical comparison before the subsequent earlier-detail reveal change; it is not a benchmark of the latest archive.

| Deterministic artifact measurement | Previous | Optimized |
| --- | ---: | ---: |
| World tile vertices, including fills and borders | 283,592 | 37,566 |
| World tile compressed payload | 310,268 bytes | 64,717 bytes |
| Administrative archive | 28,740,197 bytes | 20,640,434 bytes |
| Maximum vertices in any published administrative tile | Unbounded by publisher | 48,579 |
| Maximum compressed administrative tile | Unbounded by publisher | 122,925 bytes |

The publisher checks every tile against 50,000 vertices, 4,096 features and 128 KiB compressed. These gates apply after final border generation. Per-zoom counts and maxima live in `mapManifest.json` under `displayTopology.tileBudgets`.

The offline path uses GEOS topology-preserving coverage Visvalingam–Whyatt simplification, fixed-point Mercator quantization and OverlayNG snap-rounding noding. Contacting interior/exterior rings are normalized with constrained Delaunay triangulation. Those helper faces retain administrative ownership and are dissolved after simplification, before publication. Final borders come from the encoded cells. Canonical parent/leaf unions remain separate from generalized display geometry.

References: [GEOS coverage simplification](https://libgeos.org/doxygen/classgeos_1_1coverage_1_1CoverageSimplifier.html), [PMTiles indexed range reads](https://docs.protomaps.com/pmtiles/).

The subsequent reveal change moves regions to tile zoom 3 and available districts to tile zoom 6 worldwide. The first reveal of each finer level uses a 1.2-pixel area-based simplification parameter, returning to 0.6 at the next zoom. The same final tile budgets remain mandatory. The current archive and all-zoom metrics are recorded in the manifest. The world camera also suppresses repeated overview copies and stops zooming out at a viewport-dependent floor.

That earlier-detail archive, `administration-67176544eefe.pmtiles`, contains 40,550 checked tiles in 20,869,836 bytes. Its maximum tile has 48,579 vertices; the maximum compressed payload is 129,797 bytes. This adds 229,402 bytes to the optimized archive above. The browser comparison below predates this follow-up.

## Browser comparison

Medians of three fresh Chromium sessions for each version. The production app was served locally by Nginx using HTTP byte ranges. Settings: 1366 × 768 CSS pixels, nominal device pixel ratio 2, reduced motion, Chrome's 2× CPU throttle, and `navigator.deviceMemory` reporting 4 GB. This simulates the application's smaller-device policy; it does not impose an operating-system RAM cap. The optimized policy caps canvas pixel ratio at 1.5. The comparison includes all rendering, cache and initialization changes, not just the simplification algorithm.

Sequence: open World, select India, Punjab and Amritsar, perform four horizontal pans, then leave Map for Markets. Memory is Linux proportional set size summed across the entire test browser's processes, including its GPU process. It is not the map's JavaScript heap alone.

| Median local observation | Previous | Optimized |
| --- | ---: | ---: |
| Browser memory at world view | 530 MiB | 401 MiB |
| Browser memory at district view | 524 MiB | 446 MiB |
| Browser memory after panning | 528 MiB | 445 MiB |
| Browser memory after leaving Map | 430 MiB | 378 MiB |
| World readiness plus network idle | 3,089 ms | 2,024 ms |
| Pan frame interval, 95th percentile | 83 ms | 67 ms |

These are indicative local observations, not fixed RAM or frame-rate guarantees for other browsers and GPUs. All observed tile responses were partial-content reads, and the sessions had no page errors. Responsive, accessibility, search, layer visibility, tab restoration, source-retry and unavailable-WebGL checks were also reviewed separately.

## Repeating the browser check

The optional [Playwright/CDP harness](../../scripts/geography/tests/browser/profile-map.mjs) runs against a production build. Use Playwright from the local test environment; it is not a frontend runtime dependency. Install its Chromium build if necessary. Set `PLAYWRIGHT_MODULE` to an absolute module path when the package is outside the repository's normal module resolution, and `CHROMIUM_EXECUTABLE_PATH` to use an existing matching Chromium binary.

```sh
MAP_REVIEW_URL=http://127.0.0.1:5182 \
PROFILE_OUTPUT=/tmp/investor-map-profile.json \
node scripts/geography/tests/browser/profile-map.mjs
```

Run three fresh sessions per version without concurrent builds or other browser test suites. The harness reports Linux browser PSS when available, main-thread heap, frame timing, canvas pixel ratio and range response payload bytes. Payload bytes may include cached reads and must not be described as wire transfer. On systems without readable Linux process-memory statistics, PSS is reported as unavailable.
