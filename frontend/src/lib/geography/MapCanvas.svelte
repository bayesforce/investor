<script lang="ts">
  import { onMount } from 'svelte';
  import type { Map as LibreMap, MapGeoJSONFeature } from 'maplibre-gl';
  import 'maplibre-gl/dist/maplibre-gl.css';
  import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
  import { createMapStyle } from './mapStyle';
  import { resolveCellPath, visibleAdminLevels } from './leafSelection';
  import { administrativeLayers } from './administrativeLayers';
  import { mapResourceBudget } from './mapDetail';
  import { canWrapWorld, worldBounds, worldCamera } from './worldCamera';
  import { worldPlaces } from './mapGeography';
  import type {
    MapActions,
    MapCamera,
    MapLayerState,
    MapPlace,
    MapTheme,
    MapViewport,
    TileArchive
  } from './geographyTypes';

  let {
    archives,
    selected,
    layers,
    camera,
    onReady,
    onCameraChange,
    onViewport,
    onSelect,
    onHover,
    onError,
    onDataError
  }: {
    archives: TileArchive[];
    selected: MapPlace | null;
    layers: MapLayerState;
    camera: MapCamera | null;
    onReady: (actions: MapActions | null) => void;
    onCameraChange: (camera: MapCamera) => void;
    onViewport: (viewport: MapViewport) => void;
    onSelect: (id: string, countryId?: string) => void;
    onHover: (name: string | null) => void;
    onError: (message: string) => void;
    onDataError: () => void;
  } = $props();

  let container: HTMLDivElement;
  let map = $state.raw<LibreMap>();
  let ready = $state(false);
  let details: ReturnType<typeof administrativeLayers> | undefined;
  let hoveredId: string | null = null;
  let paintedSelectionId: string | undefined;
  const duration = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
  function focusPlace(place: MapPlace) {
    map?.fitBounds(
      [
        [place.bounds[0], Math.max(-85.051129, place.bounds[1])],
        [place.bounds[2], Math.min(85.051129, place.bounds[3])]
      ],
      {
        padding: container.clientWidth < 640 ? 30 : 50,
        duration: duration(),
        maxZoom: place.level === 'district' ? 11 : 12
      }
    );
  }
  function reset() {
    map?.fitBounds(worldBounds, {
      padding: 30,
      duration: duration(),
      bearing: 0,
      pitch: 0
    });
  }
  function applySelection() {
    const id = selected?.id ?? '';
    if (!map || id === paintedSelectionId) return;
    map.setGlobalStateProperty('selectedPlaceId', id);
    paintedSelectionId = id;
  }
  function snapshot(local: LibreMap) {
    return {
      center: local.getCenter().toArray() as [number, number],
      zoom: local.getZoom(),
      bearing: local.getBearing(),
      pitch: local.getPitch()
    };
  }
  function hit(
    local: LibreMap,
    point: { x: number; y: number }
  ): MapGeoJSONFeature | undefined {
    return local.queryRenderedFeatures([point.x, point.y], {
      layers: ['land']
    })[0];
  }

  onMount(() => {
    const initialCamera = camera;
    let disposed = false;
    let instance: LibreMap | undefined;
    let observer: ResizeObserver | undefined;
    let releaseProtocol: (() => void) | undefined;
    let hoverFrame = 0;
    let world: ReturnType<typeof worldCamera> | undefined;
    async function initialize() {
      try {
        const [
          { Map, setWorkerUrl, setWorkerCount, ScaleControl },
          { connectTileProtocol }
        ] = await Promise.all([
          import('maplibre-gl'),
          import('./tileProtocol'),
          document.fonts.ready
        ]);
        if (disposed) return;
        releaseProtocol = connectTileProtocol(
          archives.map((archive) => archive.url)
        );
        setWorkerUrl(workerUrl);
        const budget = mapResourceBudget(
          (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
          window.devicePixelRatio
        );
        setWorkerCount(budget.workerCount);
        const styles = getComputedStyle(container);
        const color = (token: string) => styles.getPropertyValue(token).trim();
        const theme: MapTheme = {
          white: color('--bf-warm-white'),
          ivory: color('--bf-surface-ivory'),
          graphite: color('--bf-graphite'),
          slate: color('--bf-slate-gray'),
          border: color('--bf-border-gray'),
          red: color('--bf-accent-text')
        };
        instance = new Map({
          container,
          style: createMapStyle(archives, worldPlaces, layers, theme),
          ...(initialCamera
            ? { center: initialCamera.center, zoom: initialCamera.zoom }
            : {
                bounds: worldBounds,
                fitBoundsOptions: { padding: 30 }
              }),
          bearing: 0,
          pitch: 0,
          maxPitch: 0,
          attributionControl: false,
          trackResize: false,
          renderWorldCopies: initialCamera
            ? canWrapWorld(
                container.clientWidth,
                container.clientHeight,
                initialCamera.zoom
              )
            : false,
          maxZoom: 12,
          minZoom: -1.5,
          maxTileCacheSize: budget.maxTileCacheSize,
          pixelRatio: budget.pixelRatio,
          cancelPendingTileRequestsWhileZooming: true,
          refreshExpiredTiles: false,
          fadeDuration: duration() ? 120 : 0,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false
        });
        map = instance;
        const local = instance;
        world = worldCamera(local);
        const canvas = local.getCanvas();
        canvas.setAttribute(
          'aria-label',
          'Interactive map. Pan with arrow keys, zoom with plus or minus, or use place search.'
        );
        canvas.setAttribute('role', 'img');
        local.addControl(
          new ScaleControl({ unit: 'metric', maxWidth: 110 }),
          'bottom-left'
        );
        const scale = container.querySelector('.maplibregl-ctrl-scale');
        scale?.setAttribute('role', 'group');
        scale?.setAttribute(
          'aria-label',
          'Ground distance scale at the map center'
        );
        scale?.setAttribute(
          'title',
          'Ground distance at the center of this view. Scale changes with latitude and zoom.'
        );
        local.on('load', () => {
          if (disposed) return;
          if (!details) details = administrativeLayers(local, theme);
          ready = true;
          if (!initialCamera) {
            if (selected) focusPlace(selected);
          }
          details?.sync(layers);
          applySelection();
          onReady({
            zoomIn: () => local.zoomIn({ duration: duration() }),
            zoomOut: () => local.zoomOut({ duration: duration() }),
            reset,
            focusPlace,
            restore: (value) => local.easeTo({ ...value, duration: duration() })
          });
          onViewport({
            zoom: local.getZoom(),
            minZoom: local.getMinZoom(true),
            maxZoom: local.getMaxZoom(),
            bounds: local.getBounds().toArray().flat() as [
              number,
              number,
              number,
              number
            ],
            center: local.getCenter().toArray() as [number, number]
          });
        });
        local.on('click', (event) => {
          const feature = hit(local, event.point);
          const entry = resolveCellPath(
            feature?.properties?.path,
            visibleAdminLevels(local.getZoom(), layers)
          );
          const root = resolveCellPath(feature?.properties?.path, [0]);
          if (entry) onSelect(entry[1], root?.[1]);
        });
        local.on('mousemove', (event) => {
          cancelAnimationFrame(hoverFrame);
          if (local.isMoving()) return;
          hoverFrame = requestAnimationFrame(() => {
            if (disposed) return;
            const feature = hit(local, event.point);
            const entry = resolveCellPath(
              feature?.properties?.path,
              visibleAdminLevels(local.getZoom(), layers)
            );
            const id = entry?.[1] ?? null;
            if (id === hoveredId) return;
            hoveredId = id;
            canvas.style.cursor = id ? 'pointer' : '';
            onHover(entry?.[2] ?? null);
          });
        });
        canvas.addEventListener('mouseleave', () => {
          cancelAnimationFrame(hoverFrame);
          hoveredId = null;
          canvas.style.cursor = '';
          onHover(null);
        });
        local.on('movestart', () => {
          cancelAnimationFrame(hoverFrame);
          hoveredId = null;
          canvas.style.cursor = '';
          onHover(null);
        });
        local.on('moveend', () => {
          if (disposed) return;
          onCameraChange(snapshot(local));
          if (ready)
            onViewport({
              zoom: local.getZoom(),
              minZoom: local.getMinZoom(true),
              maxZoom: local.getMaxZoom(),
              bounds: local.getBounds().toArray().flat() as [
                number,
                number,
                number,
                number
              ],
              center: local.getCenter().toArray() as [number, number]
            });
        });
        local.on('error', (event) => {
          if (!disposed) {
            console.warn('Investor map data:', event.error?.message);
            onDataError();
          }
        });
        observer = new ResizeObserver(() => {
          if (!disposed) world?.resize();
        });
        observer.observe(container);
      } catch (error) {
        if (!disposed) {
          console.warn('Investor map:', error);
          onError(
            'Interactive map rendering is unavailable. Please try again.'
          );
        }
      }
    }
    void initialize();
    return () => {
      disposed = true;
      cancelAnimationFrame(hoverFrame);
      observer?.disconnect();
      world?.destroy();
      onReady(null);
      if (instance) {
        onCameraChange(snapshot(instance));
        instance.remove();
      }
      releaseProtocol?.();
    };
  });
  $effect(() => {
    if (!map || !ready) return;
    details?.sync(layers);
    applySelection();
    map.setLayoutProperty(
      'country-boundaries',
      'visibility',
      layers.boundaries ? 'visible' : 'none'
    );
    for (const group of [0, 1, 2])
      map.setLayoutProperty(
        `country-labels-${group}`,
        'visibility',
        layers.labels ? 'visible' : 'none'
      );
    map.setLayoutProperty(
      'city-points',
      'visibility',
      layers.cities ? 'visible' : 'none'
    );
    map.setLayoutProperty(
      'city-labels',
      'visibility',
      layers.cities && layers.labels ? 'visible' : 'none'
    );
  });
</script>

<div class="map-canvas" bind:this={container}></div>

<style>
  .map-canvas {
    position: absolute;
    inset: 0;
    background: var(--bf-warm-white);
  }
  .map-canvas :global(.maplibregl-canvas:focus-visible) {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: -3px;
  }
  .map-canvas :global(.maplibregl-ctrl-bottom-left) {
    left: 4px;
    bottom: 3px;
  }
  .map-canvas :global(.maplibregl-ctrl-scale) {
    background: color-mix(in srgb, var(--bf-warm-white) 90%, transparent);
    color: var(--bf-slate-gray);
    border-color: var(--bf-slate-gray);
    border-width: 0 1px 1px;
    font: 10px var(--bf-font-body);
    padding: 2px 5px;
    box-sizing: border-box;
    line-height: 1.4;
  }
</style>
