<script lang="ts">
  import { Checkbox, Icon } from '@bayesforce/ui';
  import type { MapLayerState } from './geographyTypes';
  let {
    layers,
    onChange
  }: { layers: MapLayerState; onChange: (value: MapLayerState) => void } =
    $props();
  const controls: { key: keyof MapLayerState; label: string }[] = [
    { key: 'boundaries', label: 'Boundary outlines' },
    { key: 'regions', label: 'States & regions' },
    { key: 'districts', label: 'Districts' },
    { key: 'cities', label: 'Cities' },
    { key: 'labels', label: 'Place labels' }
  ];
</script>

<div class="map-popover-content">
  <div class="base-layer">
    <Icon name="Globe" size={16} />
    <div>
      <strong>Administrative base</strong><span>
        Detail follows your zoom level
      </span>
    </div>
  </div>
  <div class="layer-options">
    {#each controls as control}<Checkbox
        label={control.label}
        checked={layers[control.key]}
        onCheckedChange={(value) =>
          onChange({ ...layers, [control.key]: value })}
      />{/each}
  </div>
  <p>
    States and regions appear as you zoom in, followed by districts. District
    coverage currently includes India, using the source’s 2021 snapshot.
  </p>
  <p>
    Selection uses a subtle fill and remains independent of boundary outlines.
  </p>
</div>

<style>
  .map-popover-content {
    width: 260px;
    max-width: calc(100vw - 56px);
    color: var(--bf-graphite);
    font-size: 12px;
    line-height: 1.6;
  }
  .base-layer {
    display: flex;
    align-items: center;
    gap: 9px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--bf-border-gray);
  }
  strong {
    display: block;
    font-size: 12px;
    font-weight: 500;
  }
  span {
    display: block;
    font-size: 11px;
    color: var(--bf-slate-gray);
  }
  .layer-options {
    display: grid;
    gap: 13px;
    margin-top: 14px;
  }
  .layer-options :global(.bf-choice) {
    font-size: 12px;
  }
  p {
    margin: 12px 0 0;
    font-size: 11px;
    color: var(--bf-slate-gray);
  }
</style>
