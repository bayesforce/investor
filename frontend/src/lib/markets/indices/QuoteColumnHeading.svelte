<script lang="ts">
  import { Icon, Popover } from '@bayesforce/ui';
  import type { QuoteSort } from './quoteView';
  let {
    label,
    column,
    note,
    sortKey,
    direction,
    onSort,
    onPointerDown,
    onMove,
    instructionsId
  }: {
    label: string;
    column: QuoteSort;
    note: string;
    sortKey: QuoteSort;
    direction: 'asc' | 'desc';
    onSort: (key: QuoteSort, event: MouseEvent) => void;
    onPointerDown: (event: PointerEvent) => void;
    onMove: (direction: -1 | 1) => void;
    instructionsId: string;
  } = $props();
</script>

{#snippet columnNote()}
  <div class="column-note">
    <p>{note}</p>
    <footer>Design data · Select to sort · Drag to reorder</footer>
  </div>
{/snippet}
<Popover
  title={label}
  content={columnNote}
  trigger="hover"
  placement="bottom"
  class="quote-column-popover"
>
  <button
    type="button"
    class="sort-heading"
    class:sorted={sortKey === column}
    aria-label={`Sort by ${label}`}
    aria-describedby={instructionsId}
    aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight"
    onpointerdown={onPointerDown}
    onkeydown={(event) => {
      if (
        event.altKey &&
        (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
      ) {
        event.preventDefault();
        event.stopPropagation();
        onMove(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}
    onclick={(event) => onSort(column, event)}
  >
    <span class="heading-label">
      <span>{label}</span><span class="sort-arrows" aria-hidden="true">
        <Icon
          name="ChevronUp"
          size={9}
          strokeWidth={sortKey === column && direction === 'asc' ? 2.7 : 1.6}
          class={sortKey === column && direction === 'asc'
            ? 'sort-selected'
            : ''}
        /><Icon
          name="ChevronDown"
          size={9}
          strokeWidth={sortKey === column && direction === 'desc' ? 2.7 : 1.6}
          class={sortKey === column && direction === 'desc'
            ? 'sort-selected'
            : ''}
        />
      </span>
    </span>
  </button>
</Popover>

<style>
  .sort-heading {
    display: flex;
    width: 100%;
    justify-content: var(--column-heading-align, flex-start);
    align-items: center;
    position: relative;
    min-height: 29px;
    border: 0;
    padding: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: grab;
    touch-action: none;
  }
  .heading-label {
    position: relative;
  }
  .sort-heading:active {
    cursor: grabbing;
  }
  .sort-heading.sorted {
    color: var(--bf-graphite);
  }
  .sort-arrows {
    position: absolute;
    inset-inline-start: calc(100% + 8px);
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    flex: none;
    gap: 0;
    color: var(--bf-slate-gray);
  }
  .sort-arrows :global(.bf-icon + .bf-icon) {
    margin-top: -2px;
  }
  .sort-arrows :global(.sort-selected) {
    color: var(--bf-graphite);
  }
  .sort-heading:hover {
    color: var(--bf-graphite);
  }
  .sort-heading:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 2px;
  }
  .column-note {
    width: 285px;
    max-width: calc(100vw - 64px);
    color: var(--bf-graphite);
    font-size: 12px;
    line-height: 1.6;
  }
  p {
    margin: 0;
  }
  footer {
    padding-top: 10px;
    margin-top: 10px;
    border-top: 1px solid var(--bf-border-gray);
    color: var(--bf-slate-gray);
    font-size: 11px;
  }
  :global(.bf-popover:has(.column-note)) {
    background: var(--bf-warm-white);
    border: 1px solid var(--bf-border-gray);
    border-radius: 6px;
    max-width: calc(100vw - 24px);
  }
</style>
