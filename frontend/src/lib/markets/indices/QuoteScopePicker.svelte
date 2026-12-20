<script lang="ts">
  import { Icon, MultiSelect, type SelectOption } from '@bayesforce/ui';
  let {
    options,
    value = $bindable<string[]>([])
  }: { options: SelectOption[]; value?: string[] } = $props();
  let summary = $derived(
    options
      .filter((option) => value.includes(option.value))
      .map((option) => option.label)
      .join(', ')
  );
</script>

<div
  class="scope-picker"
  title={summary ||
    'Search and select countries, markets or individual indices'}
>
  <span class="search-icon"><Icon name="Search" size={15} /></span>
  <MultiSelect
    {options}
    bind:value
    searchable
    size="sm"
    label="Countries or indices"
    placeholder="Countries or indices"
    class="indices-scope-select"
  />
  <span class="visually-hidden" aria-live="polite">
    {summary ? `Selected: ${summary}` : 'All countries and indices'}
  </span>
</div>

<style>
  .scope-picker {
    position: relative;
    min-width: 0;
    width: 100%;
  }
  .search-icon {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    left: 9px;
    z-index: 1;
    pointer-events: none;
    color: var(--bf-slate-gray);
  }
  .scope-picker :global(.bf-select-trigger) {
    height: 29px;
    min-height: 29px;
    border: 0;
    background: var(--bf-warm-white);
    box-shadow: none;
  }
  .scope-picker :global(.bf-select-trigger__main) {
    min-width: 0;
    min-height: 29px;
    height: 29px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 5px;
    background: var(--bf-warm-white);
    padding: 0 8px 0 31px;
    font-size: 12px;
  }
  .scope-picker :global(.bf-select-trigger__value) {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
  .scope-picker :global(.bf-select-trigger__clear) {
    width: 24px;
    height: 25px;
  }
  /* The toolbar uses the library's count summary. Selections remain inspectable
     and removable in its multiselect list, without growing a second chip row. */
  .scope-picker :global(.bf-select-tags) {
    display: none;
  }
  .visually-hidden,
  .scope-picker :global(.bf-select-field__label) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  :global(.bf-select-overlay:has([aria-label='Countries or indices'])) {
    width: 370px;
    max-width: calc(100vw - 24px);
    padding: 5px;
    background: var(--bf-warm-white);
    border: 1px solid var(--bf-border-gray);
    border-radius: 7px;
    box-shadow: 0 8px 24px
      color-mix(in srgb, var(--bf-graphite) 10%, transparent);
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__search
  ) {
    min-height: 33px;
    margin-bottom: 4px;
  }
  :global(.bf-select-overlay:has([aria-label='Countries or indices']) input) {
    font-size: 13px;
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__options
  ) {
    max-height: min(370px, 55vh);
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__option
  ) {
    min-height: 39px;
    padding: 5px 8px;
    border-radius: 4px;
    font-size: 12px;
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__option-copy
      strong
  ) {
    font-weight: 500;
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__option-copy
      small
  ) {
    font-size: 11px;
    color: var(--bf-slate-gray);
  }
  :global(
    .bf-select-overlay:has([aria-label='Countries or indices'])
      .bf-select-overlay__group
  ) {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
    color: var(--bf-slate-gray);
  }
  @media (max-width: 640px) {
    :global(.bf-select-overlay:has([aria-label='Countries or indices']) input) {
      font-size: 16px;
    }
  }
</style>
