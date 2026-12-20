<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { asset } from '$app/paths';
  import { Alert, Button, Icon, Popover, Tooltip } from '@bayesforce/ui';
  import MapCanvas from './MapCanvas.svelte';
  import MapCountrySearch from './MapCountrySearch.svelte';
  import MapLayerPanel from './MapLayerPanel.svelte';
  import MapSourceNotes from './MapSourceNotes.svelte';
  import { regionZoom, districtZoom } from './mapDetail';
  import {
    mapManifest,
    worldPlaceById,
    worldPlaces,
    countryCatalogues,
    getPlacePath,
    loadCountryCatalogue,
    intersectsBounds
  } from './mapGeography';
  import type {
    MapActions,
    MapCamera,
    MapLayerState,
    MapPlace,
    MapViewport,
    TileArchive
  } from './geographyTypes';
  let { active = true }: { active?: boolean } = $props();
  let selectedId = $state<string | null>(null);
  let places = $state.raw(new Map<string, MapPlace>(worldPlaceById));
  let selected = $derived(selectedId ? (places.get(selectedId) ?? null) : null);
  let path = $derived(getPlacePath(selected, places));
  let searchOptions = $derived([...places.values()]);
  let camera = $state<MapCamera | null>(null);
  let overviewCamera: MapCamera | null = null;
  const previousViews = new Map<string, MapCamera>();
  let actions = $state.raw<MapActions | null>(null);
  let layers = $state<MapLayerState>({
    boundaries: true,
    labels: true,
    regions: true,
    districts: true,
    cities: true
  });
  let viewport = $state<MapViewport | null>(null);
  let renderError = $state('');
  let dataError = $state(false);
  let catalogueError = $state('');
  let failedCatalogueId: string | null = null;
  let breadcrumbNav: HTMLElement;
  let hoveredName = $state<string | null>(null);
  let archives = $state<TileArchive[]>([]);
  let attempt = $state(0);
  const controllers = new Map<string, AbortController>();
  const loaded = new Set<string>();
  const pending = new Map<string, Promise<void>>();
  let disposed = false;
  let selectionRequest = 0;
  const districtExtent = mapManifest.archives.find(
    (item) => item.id === 'india-districts'
  )!.bounds as [number, number, number, number];
  let districtCoverage = $derived(
    Boolean(
      viewport &&
      viewport.zoom >= districtZoom &&
      intersectsBounds(viewport.bounds, districtExtent)
    )
  );
  $effect(() => {
    const current = selectedId;
    void tick().then(() => {
      if (current === selectedId && breadcrumbNav)
        breadcrumbNav.scrollLeft = breadcrumbNav.scrollWidth;
    });
  });
  let detailLabel = $derived(
    viewport &&
      viewport.zoom >= districtZoom &&
      districtCoverage &&
      layers.districts
      ? 'Districts · India · 2021'
      : viewport && viewport.zoom >= regionZoom && layers.regions
        ? 'States & regions'
        : 'Countries & territories'
  );
  onMount(() => {
    archives = mapManifest.archives.map((archive) => ({
      ...archive,
      level: archive.level as TileArchive['level'],
      bounds: archive.bounds as [number, number, number, number],
      url: new URL(
        asset(archive.file as Parameters<typeof asset>[0]),
        window.location.href
      ).href
    }));
    return () => {
      disposed = true;
      for (const controller of controllers.values()) controller.abort();
    };
  });
  async function ensureCatalogue(countryId: string) {
    if (loaded.has(countryId)) return;
    const current = pending.get(countryId);
    if (current) return current;
    const entry = countryCatalogues.get(countryId);
    if (!entry) return;
    const controller = new AbortController();
    controllers.set(countryId, controller);
    const promise = (async () => {
      try {
        const records = await loadCountryCatalogue(
          fetch,
          asset(entry.file as Parameters<typeof asset>[0]),
          countryId,
          controller.signal
        );
        if (disposed) return;
        places = new Map([
          ...places,
          ...records.map((place) => [place.id, place] as const)
        ]);
        loaded.add(countryId);
        catalogueError = '';
      } catch (error) {
        if (!controller.signal.aborted) {
          failedCatalogueId = countryId;
          catalogueError =
            error instanceof Error
              ? error.message
              : 'Place search is unavailable.';
        }
      } finally {
        pending.delete(countryId);
        controllers.delete(countryId);
      }
    })();
    pending.set(countryId, promise);
    return promise;
  }
  function select(place: MapPlace, focus = true, restore = false) {
    const samePlace = selectedId === place.id;
    selectionRequest++;
    if (camera && !samePlace) {
      if (selectedId) previousViews.set(selectedId, camera);
      else overviewCamera = camera;
    }
    selectedId = place.id;
    if (focus) {
      const previous =
        restore && !samePlace ? previousViews.get(place.id) : null;
      if (previous) actions?.restore(previous);
      else actions?.focusPlace(place);
    }
    const root = place.level === 'country' ? place.id : place.countryId;
    if (root) void ensureCatalogue(root);
  }
  async function selectFeature(id: string, parentId?: string) {
    const request = ++selectionRequest;
    let place = places.get(id);
    if (!place) {
      if (!parentId || !worldPlaceById.has(parentId)) {
        catalogueError = 'This place has no validated country catalogue.';
        return;
      }
      const root = parentId;
      await ensureCatalogue(root);
      if (disposed || request !== selectionRequest) return;
      place = places.get(id);
    }
    if (place) select(place, false);
  }
  function world() {
    selectionRequest++;
    if (selectedId && camera) previousViews.set(selectedId, camera);
    selectedId = null;
    hoveredName = null;
    if (overviewCamera) actions?.restore(overviewCamera);
    else actions?.reset();
  }
  function reset() {
    selectionRequest++;
    selectedId = null;
    hoveredName = null;
    overviewCamera = null;
    previousViews.clear();
    actions?.reset();
  }
  async function retry() {
    const { resetTileArchives } = await import('./tileProtocol');
    resetTileArchives(archives.map((archive) => archive.url));
    dataError = false;
    renderError = '';
    attempt++;
  }
</script>

{#snippet layerPanel()}<MapLayerPanel
    {layers}
    onChange={(value) => (layers = value)}
  />{/snippet}
{#snippet sourcePanel()}<MapSourceNotes />{/snippet}

<section class="map-workspace" aria-label="Map workspace">
  <div class="map-toolbar">
    <nav aria-label="Map breadcrumbs" bind:this={breadcrumbNav}>
      <button
        type="button"
        class="world-button"
        onclick={world}
        aria-current={!selected ? 'location' : undefined}
      >
        <Icon name="Globe" size={14} />World
      </button>
      {#each path as place}<Icon name="ChevronRight" size={11} /><button
          type="button"
          class="place-breadcrumb"
          title={place.name}
          aria-current={place.id === selectedId ? 'location' : undefined}
          onclick={() => select(place, true, true)}
        >
          {place.name}
        </button>{/each}
    </nav>
    <div class="map-search">
      <MapCountrySearch
        {selected}
        places={searchOptions}
        onSelect={(place) => select(place)}
        onClear={world}
      />
    </div>
    <div class="toolbar-actions">
      <Popover title="Map layers" content={layerPanel} placement="bottom">
        <button type="button" class="toolbar-button" aria-label="Map layers">
          <Icon name="Layers" size={15} /><span>Layers</span>
        </button>
      </Popover>
      <Popover title="Map sources" content={sourcePanel} placement="bottom">
        <button
          type="button"
          class="icon-button"
          aria-label="Boundary source information"
        >
          <Icon name="InfoCircle" size={16} />
        </button>
      </Popover>
    </div>
  </div>
  <div class="map-stage" aria-busy={!actions && !renderError}>
    {#if renderError}<div class="map-state">
        <Alert severity="error">{renderError}</Alert><Button
          variant="secondary"
          size="sm"
          onclick={retry}
        >
          Retry map
        </Button>
      </div>
    {:else if active && archives.length}{#key attempt}<MapCanvas
          {archives}
          {selected}
          {layers}
          {camera}
          onReady={(value) => (actions = value)}
          onCameraChange={(value) => (camera = value)}
          onViewport={(value) => (viewport = value)}
          onSelect={selectFeature}
          onHover={(value) => (hoveredName = value)}
          onError={(value) => (renderError = value)}
          onDataError={() => (dataError = true)}
        />{/key}{/if}
    {#if !actions && !renderError}<div class="render-status" role="status">
        Preparing interactive map…
      </div>{/if}
    <div class="map-navigation" role="group" aria-label="Map navigation">
      <Tooltip content="Zoom in" placement="left">
        <button
          type="button"
          class="icon-button"
          aria-label="Zoom in"
          disabled={!actions ||
            Boolean(viewport && viewport.zoom >= viewport.maxZoom - 0.001)}
          onclick={() => actions?.zoomIn()}
        >
          <Icon name="Plus" size={16} />
        </button>
      </Tooltip>
      <Tooltip content="Zoom out" placement="left">
        <button
          type="button"
          class="icon-button"
          aria-label="Zoom out"
          disabled={!actions ||
            Boolean(viewport && viewport.zoom <= viewport.minZoom + 0.001)}
          onclick={() => actions?.zoomOut()}
        >
          <Icon name="Minus" size={16} />
        </button>
      </Tooltip>
      <Tooltip content="Reset world view" placement="left">
        <button
          type="button"
          class="icon-button reset-map"
          aria-label="Reset world view"
          disabled={!actions}
          onclick={reset}
        >
          <Icon name="Globe" size={16} />
        </button>
      </Tooltip>
    </div>
    {#if dataError || catalogueError}<div class="detail-error" role="status">
        <span>
          {dataError ? 'Some map detail could not load.' : catalogueError}
        </span><button
          type="button"
          onclick={() => {
            if (dataError) retry();
            if (catalogueError && failedCatalogueId)
              void ensureCatalogue(failedCatalogueId);
          }}
        >
          Retry
        </button>
      </div>{/if}
  </div>
  <footer class="map-status">
    <span>
      <span aria-live="polite">
        {selected?.name ?? 'World'}
      </span>{#if hoveredName && hoveredName !== selected?.name}<span
          class="status-divider"
        >
          ·
        </span><span class="hover-name">{hoveredName}</span>{/if}<span
        class="status-divider"
      >
        ·
      </span>{detailLabel}
    </span>
    <span>
      {#if viewport}<span class="zoom-readout">
          Zoom {viewport.zoom.toFixed(1)}
        </span><span class="status-divider">·</span>{/if}<a
        href="https://www.naturalearthdata.com/about/terms-of-use/"
        target="_blank"
        rel="noreferrer"
      >
        Natural Earth
      </a><span class="status-divider">·</span><a
        href="https://opendatacommons.org/licenses/odbl/1-0/"
        target="_blank"
        rel="noreferrer"
      >
        geoBoundaries · ODbL
      </a>
    </span>
  </footer>
</section>

<style>
  .map-workspace {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    min-width: 0;
    background: var(--bf-warm-white);
  }
  .map-toolbar {
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 42px;
    padding: 5px 16px;
    border-bottom: 1px solid var(--bf-border-gray);
    flex: none;
    z-index: 6;
  }
  nav {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 100px;
    max-width: 44%;
    overflow-x: auto;
    scrollbar-width: none;
    white-space: nowrap;
    color: var(--bf-slate-gray);
  }
  nav button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    min-height: 28px;
    padding: 0 2px;
    border: 0;
    background: transparent;
    color: var(--bf-slate-gray);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }
  .place-breadcrumb {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--bf-graphite);
    font-weight: 500;
  }
  .map-search {
    width: 290px;
    max-width: 40%;
  }
  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }
  .toolbar-button,
  .icon-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    min-width: 28px;
    min-height: 28px;
    padding: 0 6px;
    border: 0;
    border-radius: 3px;
    background: transparent;
    color: var(--bf-slate-gray);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }
  .toolbar-button:hover,
  .icon-button:hover:not(:disabled) {
    background: var(--bf-surface-ivory);
    color: var(--bf-graphite);
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 2px;
  }
  .map-stage {
    flex: 1;
    position: relative;
    min-height: 0;
    overflow: hidden;
    background: var(--bf-warm-white);
  }
  .map-navigation {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 4;
    display: flex;
    flex-direction: column;
    padding: 3px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 5px;
    background: var(--bf-warm-white);
    box-shadow: 0 2px 7px color-mix(in srgb, var(--bf-graphite) 4%, transparent);
  }
  .map-navigation .icon-button {
    width: 28px;
    height: 30px;
  }
  .reset-map {
    border-top: 1px solid var(--bf-border-gray);
    border-radius: 0;
    margin-top: 2px;
  }
  .map-state {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 14px;
    padding: 24px;
    color: var(--bf-slate-gray);
    font-size: 12px;
  }
  .map-state :global(.bf-alert) {
    max-width: 380px;
  }
  .render-status {
    position: absolute;
    left: 16px;
    bottom: 15px;
    font-size: 11px;
    color: var(--bf-slate-gray);
  }
  .detail-error {
    position: absolute;
    right: 14px;
    bottom: 14px;
    z-index: 4;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: calc(100% - 160px);
    padding: 7px 10px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 4px;
    background: var(--bf-warm-white);
    color: var(--bf-slate-gray);
    font-size: 11px;
  }
  .detail-error button {
    border: 0;
    background: transparent;
    color: var(--bf-accent-text);
    font: inherit;
    cursor: pointer;
    padding: 3px;
  }
  .zoom-readout {
    font-variant-numeric: tabular-nums;
  }
  .map-status {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 12px;
    min-height: 28px;
    padding: 4px 16px;
    border-top: 1px solid var(--bf-border-gray);
    color: var(--bf-slate-gray);
    font-size: 10.5px;
    flex: none;
    font-variant-numeric: tabular-nums;
  }
  .status-divider {
    margin-inline: 7px;
  }
  .map-status a {
    color: inherit;
    text-decoration: none;
  }
  .map-status a:hover {
    text-decoration: underline;
  }
  :global(.bf-popover:has(.map-popover-content)) {
    max-width: calc(100vw - 24px);
    border: 1px solid var(--bf-border-gray);
    border-radius: 6px;
    background: var(--bf-warm-white);
  }
  @media (max-width: 760px) {
    .map-toolbar {
      flex-wrap: wrap;
      gap: 5px 12px;
      padding: 6px 12px;
    }
    nav {
      max-width: calc(100% - 105px);
      flex: 1;
    }
    .map-search {
      order: 2;
      width: 100%;
      max-width: none;
    }
    .toolbar-actions {
      gap: 4px;
    }
    .map-status {
      padding-inline: 12px;
      font-size: 10px;
    }
  }
</style>
