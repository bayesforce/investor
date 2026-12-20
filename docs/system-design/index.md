# System Design

## Frontend data

`frontend/src/lib/data/` holds temporary, typed design datasets and explicitly sourced geographic reference data, organized into `markets/`, `economic-atlas/`, `portfolios/`, and `quant-studio/`. Add datasets as each screen is developed, following the conventions in that directory's README. Fixtures carry explicit internal provenance and fixed as-of dates; numeric values, currencies, units, and stable entity IDs remain separate from display formatting. No real provider provenance is invented.

The workspace layout supplies `markets/tickerQuotes.ts` to the ticker through its typed `quotes` prop. The ticker owns formatting and interaction, while its category labels remain capability configuration. Custom ticker selections reference the same instrument records as their primary categories. Future route loaders or service adapters can replace fixture inputs with authenticated backend responses without making presentation components access the data lake directly. Do not fall back to fixtures when a real API fails.

## Research workspaces

### Equity indices

`markets/indices/` owns the indices browser and initial index detail workspace. `data/markets/indices/` separates canonical definitions, typed snapshots, and deterministic fixture histories. The browser receives an `IndexDataset` at the workspace composition boundary. Return columns, sparklines, and detail charts share the same closing observations; weekly volatility and observed-close drawdowns are derived from those histories. Breadth reconciles to constituent counts. Price dates and valuation dates remain distinct, with explicit null coverage and a previous-session example.

The browser defaults to all indices. A searchable multiselect combines countries, markets and individual indices into one scope; a populated session watchlist is available through the collection selector. Price, Performance, Technical and Ratings share that selection, with a per-column return heatmap in Performance. Numeric sorting retains missing values last in either direction; exports retain currency, full observation dates, data basis and the active column order. Watchlist state belongs to the layout's `IndicesResearch` context and is neither account-synced nor persisted across reloads.

Canonical `/markets/indices/[index]` routes resolve entity-specific workspace tabs. Opening an index keeps the directory tab before using the Markets detail preview. The keyed browser panel retains filters, sorting, columns, and scroll position while another tab is active. Known identities are prerendered; unknown identities do not resolve to supported tabs.

#### Column layouts

The indices workspace owns one typed column order per Quotes metric tab, including canonical index identity and market columns. `quoteColumnOrder.ts` validates and reconciles browser preferences under `investor.indices.column-order.v1`, preserving valid saved order and appending newly introduced columns. Unavailable browser storage retains session ordering and exposes that scope in the status bar. Saved values contain column IDs only.

`IndicesTable.svelte` renders keyed headers, column widths and row cells from that shared order. Index identity and metric-cell components retain watchlist, provenance and rating interactions independently of position. Index is sticky only in the first column. The pointer controller previews insertion boundaries without changing row order, commits on release, supports edge scrolling and touch, and cancels cleanly on Escape, pointer cancellation, focus loss or disposal. Header clicks retain sorting; a completed or cancelled drag cannot also sort. Keyboard moves use the same pure order functions. A reset icon restores the active tab’s default order. Index and Market have fixed widths; metric columns alone share surplus table width, preventing identity-column stretching between tabs.

CSV, JSON and Excel exports accept the active column order. Table columns and raw values lead each exported row in that order, with identity metadata and rating rationales retained alongside them. Market observations and fixtures remain read-only; reordering changes presentation only.


### Geographic map workspace

`/map` opens a full-canvas Map tab under Economic Atlas. `MapWorkspace.svelte` composes selection, administrative breadcrumbs, country and place search, layer controls, a compact status bar and source notes. There is no floating country metadata panel. Selection uses a subtle fill without a special outline; canvas clicks select without moving the camera, search fits the chosen area, and breadcrumbs restore broader context. Clicking the current breadcrumb refits its area to the current viewport.

`MapCanvas.svelte` owns a client-only MapLibre renderer, a center-latitude metric scale and camera actions. Its style uses Soft White water, Ivory land and DM Sans labels. Country, region, district and city detail reveal progressively as zoom increases. Source ranks and collision handling keep labels restrained; small countries have real higher-resolution overview shapes and remain searchable. Zooming is continuous, with no route or geography-level page replacement. `worldCamera.ts` fits a responsive overview and sets its zoom-out floor. Overview world copies are suppressed; longitude wrapping is enabled only when the flat viewport spans less than a world, retaining dateline navigation. The floor follows workspace resizing; camera limits also disable the zoom controls.

A shared, fingerprinted administrative PMTiles v3 archive plus a city archive replace the initial whole-world GeoJSON download: Natural Earth 5.1.2 countries, first-level regions and cities, plus a geoBoundaries 2021 India district snapshot. Their manifest records source checksums, archive extents and zoom ranges, identities, licensing and coverage. See [geography provenance and rebuilding](../../frontend/src/lib/data/economic-atlas/geography/README.md). The importer generates vector tiles with Tippecanoe; geometry stays out of the browser's search catalogue. District ancestry uses a coverage-aware, conservative overlap join against the pinned geoBoundaries ADM1 reference. Ambiguous matches retain the country parent. Source admission retains the declared country policy and records display conflation of connected gaps in complete child coverages; explicit no-data and partial coverage remain visible in metadata. The global bottom-up geometry builder accepts leaf areas and ancestry only. It creates atomic cells, derives every ancestor by leaf union, and generates shared ownership edges once. Zoom levels coarsen this graph by removing deeper edges and re-noding the remaining arcs. An offline fixed-point Mercator preparation pass normalizes shared edges, splits contacting rings with constrained triangulation and applies GEOS coverage Visvalingam–Whyatt simplification at each zoom. Canonical geometry remains separate from generalized display geometry. A final tile pass derives borders from quantized cells, avoiding independent polygon/line rounding. The renderer draws only `cells` and `borders`; ancestor selection uses cell ancestry through MapLibre global state. Regression tests cover global parent equality, country footprints at each display depth, decoded tile edges and a level below districts.

`tileProtocol.ts` shares a 64-entry PMTiles directory cache across archives and releases it when the last map closes. `mapDetail.ts` selects 24 or 48 unused cached tiles per source, one or two workers, and a 1.5 or 2 pixel-ratio cap based on reported device memory. Visible tiles are additional to that cache. The publisher rejects administrative tiles exceeding 50,000 vertices, 4,096 features or 128 KiB compressed, and records per-zoom metrics. Country detail is available at tile zooms 0–2, regions at 3–5 and districts from 6. Styles, hit testing and status use those manifest thresholds. Hover queries are frame-coalesced and paused during motion; pan frames do not rewrite style properties. `administrativeLayers.ts` manages detail label styles and independent boundary visibility at the configured zooms. Administrative layers reuse one source and cache; low-zoom tiles omit district features, and tiles outside India contain no India districts. Country metadata is fetched on selection and validated for counts, identities, geometry extents and parent relationships. Search includes loaded administrative catalogues and caps suggestions at 20. Further countries can be published through the archive/catalogue registry without a country-specific renderer branch. A global district search API is a later scaling step.

Inactive tabs release WebGL and restore the retained camera, selected geography and layer state when resumed. Source failures retain the canvas and provide retry; retries reset PMTiles' cached header/directory failures. WebGL failures provide a distinct error state while search and breadcrumbs remain usable. The local renderer and font do not need vendor API keys. Its ESM worker is bundled through Vite. Fingerprinted archives require HTTP byte ranges and immutable caching; no geography backend or tile-generation service is required at runtime for this static reference layer. Dynamic financial data can later use separate authenticated API/tile sources. See [map performance measurements and repeatable profiling](map-performance.md).

### Shared workspace state

The workspace layout owns one shared tab collection and one active tab across Markets, Economic Atlas, Portfolios, and Quant Studio. Selecting any tab navigates to its route and updates the header and sidebar to its section. Header navigation remembers the last open view in each section without hiding tabs from the other sections. State belongs to the layout instance through Svelte context, never an SSR singleton.

Primary navigation is ordered Markets, Economic Atlas, Portfolios, and Quant Studio. Markets has one main sidebar list, ending with Screens and Alerts. Screens retains its existing `/markets/my-screens` route.

### Tab lifecycle

- Opening a sidebar route creates an italic preview. Each section has at most one replaceable preview; previews from other sections remain in the shared strip. Opening an existing route reuses its stable tab identity.
- Clicking a preview tab, double-clicking its sidebar item, renaming, reordering, or editing its document keeps it open for this workspace session. Double-clicking a tab or pressing F2 opens an inline name editor. Enter accepts, Escape cancels, and blur accepts a nonempty name. Names do not change routes or document identity.
- Pinning keeps the tab open and stores its route, optional custom name, and order in this browser. Pins occupy the leading partition and retain their labels. Unpinning leaves a normal kept tab. A pin does not save a document or its unsaved edits.
- When displayed names collide, a small divider and section label disambiguate them. Same-section collisions also include the original view name. Accessible names, menus, and close controls use the same context.
- Closing selects the most recently used remaining tab across sections. Pinned tabs must first be unpinned. Bulk close, close others, and close right all exclude pins. Closing the final tab leaves an empty workspace with an Open Overview action.
- A bounded, session-only list allows reopening closed kept tabs, including their custom names. Reopening does not restore discarded document content.

`tabs/tabDefinitions.ts` maps supported routes to identities. `tabs/workspaceTabs.svelte.ts` owns lifecycle state, dirty document contracts, and pinned-layout persistence. `tabs/pinnedTabs.ts` validates storage against currently supported routes and serializes navigation metadata only. Pins are browser-local, including across reloads and returning from login; they are not account-synced. Account identity must namespace the storage when authentication is integrated. Research data, credentials, document contents, and drafts are not stored here. Storage failures produce a shared alert and retry action; unread saved pins are not silently overwritten.

`WorkspacePanel.svelte` is the composition point for purpose-specific views. Panels remain keyed and mounted while inactive, preserving their local controls and scroll positions. Closing or replacing a clean preview disposes that panel. Route pages provide document metadata rather than duplicate content.

### Document changes and closing

Editable views call `markDirty(tabId)` when a saveable document changes and register their actual save/discard handlers with `registerDocument(tabId, { save, discard })`, disposing the registration when the view unmounts. Ordinary browsing or filter changes should not imply an unsaved document. Editing automatically keeps a preview and shows an accessible unsaved-change indicator.

Closing dirty tabs opens the shared confirmation modal with keep-open, discard, and, when all affected views provide real handlers, save-and-close actions. Save failures and edits made during an in-flight save leave the tab dirty and open. Leaving the workspace through client navigation also checks dirty documents; browser reload/close uses the browser's unload guard. Current purpose-specific editors are not built yet; no successful document saves are simulated.

The 32 px strip supports cross-section selection, pin controls, middle-click closing, context menus, an end-of-strip action menu, horizontal overflow, and drag reordering. Keyboard users can switch with Left/Right, jump with Home/End, close with Delete, rename with F2, and reorder with Alt+Shift+Left/Right. Reordering stays within pinned or unpinned partitions. Browser tab shortcuts remain available to the browser.

### Section navigation

Economic Atlas navigation is defined in `frontend/src/lib/workspace/economic-atlas/atlasNavigation.ts`, with the approved order and scope for its 14 views. Overview uses `/economic-atlas`; Map uses the dedicated `/map` route; other topics have statically generated `/economic-atlas/[topic]` routes.

Portfolios navigation is defined in `frontend/src/lib/workspace/portfolios/portfolioNavigation.ts`, with the approved order and scope for its 13 views. Overview uses `/portfolios`; other views have statically generated `/portfolios/[view]` routes.

Quant Studio navigation is defined in `frontend/src/lib/workspace/quant-studio/quantNavigation.ts`, with the approved order and scope for its 12 views. Overview uses `/quant-studio`; other views have statically generated `/quant-studio/[view]` routes. Sidebars and tabs share the corresponding view icons.

Lifecycle regression tests run from the repository root with `node --import ./frontend/src/lib/workspace/tabs/tests/register-svelte-loader.mjs --test ./frontend/src/lib/workspace/tabs/tests/workspaceTabs.test.ts`. The loader uses the installed Svelte compiler to test the actual state class; browser checks cover rendering and interactions on the existing Docker frontend.

## Alfred assistant

The workspace layout owns an `Alfred` state instance. Its right-hand panel stays mounted when closed, preserving conversations, drafts, selected thinking effort, and transcript scroll positions while navigating between workspaces. History is held in memory for this layout session; messages are not written to browser storage. On narrow screens the panel fills the work area, with the underlying workspace inert and the global header available to close it.

The toolbar exposes history, preferences, and new chat. Renaming becomes available after the first message creates a conversation. Thinking effort is selected in the composer. There are no model, access-level, or voice controls. The panel animates its dock width on desktop and slides over the work area on narrow screens; reduced-motion preferences remove these transitions. Inactive panels are inert immediately, including during the closing transition.

The assistant surface is inset within its dock on desktop and mobile. A new conversation renders a brief introduction and suggested starting points. Choosing a starting point updates the draft, focuses the composer, and places the caret at the end without submitting. The introduction is associated with the new-chat textarea as its accessible description. It disappears when the first message creates a conversation and returns for a fresh chat.

Settings expands the dock into a control panel with personalization, conversation preferences, session usage, MCP servers, skills, and plugins. Personalization has explicit save/reset behavior. Saved instructions and enabled custom skills are included in the chat service request. Configured MCP and plugin endpoints remain explicitly disconnected until a backend connection exists. Configuration forms validate names and URLs locally without making network requests. Settings and unfinished form edits remain mounted when switching views.

Session usage counts are derived from retained conversations and messages. Account token totals and limits remain unavailable until reporting is connected. History supports search, individual deletion, and clearing all conversations through shared confirmation dialogs. Deleting the active conversation selects the most recently updated remaining chat; clearing history returns to a fresh conversation.

`frontend/src/lib/assistant/alfredService.ts` is the boundary for the future authenticated chat API. Until that API exists, submitting a message retains it locally with an explicit unsent state and a shared error alert. Retrying reuses that message. No assistant replies or successful deliveries are fabricated. The conversation renderer can display real assistant messages once the service is connected.
