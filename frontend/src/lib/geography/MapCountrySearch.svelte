<script lang="ts">
  import { Autocomplete } from '@bayesforce/ui';
  import { searchPlaces } from './mapGeography';
  import type { MapPlace } from './geographyTypes';
  let {
    selected,
    places,
    onSelect,
    onClear
  }: {
    selected: MapPlace | null;
    places: readonly MapPlace[];
    onSelect: (place: MapPlace) => void;
    onClear: () => void;
  } = $props();
  let root: HTMLDivElement;
  let query = $state('');
  const byId = $derived(new Map(places.map((place) => [place.id, place])));
  const options = $derived(searchPlaces(places, query, byId));
  $effect(() => {
    query = selected?.name ?? '';
  });
</script>

<div class="country-search" bind:this={root}>
  <Autocomplete
    data={options}
    value={query}
    filter={() => true}
    onValueChange={(value) => {
      query = value;
      if (!value) onClear();
    }}
    placeholder="Search countries & places"
    size="sm"
    maxDropdownHeight={310}
    nothingFoundLabel="No matching place in the available coverage"
    onSelect={(item) => {
      const place = byId.get(item.value);
      if (place) {
        query = place.name;
        onSelect(place);
        root.querySelector('input')?.focus();
      }
    }}
  />
</div>

<style>
  .country-search {
    width: 100%;
    min-width: 0;
  }
  .country-search :global(.bf-autocomplete) {
    width: 100%;
  }
  .country-search :global(.bf-input-shell) {
    min-height: 29px;
    height: 29px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 4px;
    background: var(--bf-warm-white);
    box-shadow: none;
  }
  .country-search :global(.bf-input) {
    font-size: 12px;
  }
  .country-search :global(.menu) {
    padding: 4px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 5px;
    background: var(--bf-warm-white);
    box-shadow: 0 5px 18px
      color-mix(in srgb, var(--bf-graphite) 10%, transparent);
    z-index: 12;
  }
  .country-search :global(.menu button) {
    padding: 7px 8px;
    font-size: 12px;
    font-weight: 500;
    color: var(--bf-graphite);
    border-radius: 3px;
  }
  .country-search :global(.menu button.active),
  .country-search :global(.menu button:hover) {
    background: var(--bf-surface-ivory);
  }
  .country-search :global(.menu small),
  .country-search :global(.empty) {
    color: var(--bf-slate-gray);
    font-size: 11px;
  }
  .country-search :global(mark) {
    color: var(--bf-graphite);
  }
  .country-search :global(.menu button:focus-visible) {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: -2px;
  }
  @media (max-width: 640px) {
    .country-search :global(.bf-input) {
      font-size: 16px;
    }
  }
</style>
