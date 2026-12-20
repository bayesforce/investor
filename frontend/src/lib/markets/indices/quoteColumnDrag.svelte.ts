import {
  moveColumnToBoundary,
  sheetColumnLabel,
  columnOrdersEqual,
  type QuoteSheetColumn
} from './quoteColumnOrder.ts';

// Pointer gestures belong to this sheet, while ordering and persistence belong
// to its workspace. A drag previews an insertion gap; it commits only on release.
export class QuoteColumnDrag {
  source = $state<QuoteSheetColumn | null>(null);
  active = $state(false);
  boundary = $state<number | null>(null);
  lineX = $state(0);
  top = $state(0);
  bottom = $state(0);
  x = $state(0);
  y = $state(0);
  announcement = $state('');
  #listeners?: AbortController;
  #frame = 0;
  #startX = 0;
  #startY = 0;
  #pointerId = -1;
  #lastX = 0;
  #lastY = 0;
  #blockClick = false;
  #clickTimer?: ReturnType<typeof setTimeout>;
  #scroll?: HTMLElement;
  #getOrder: () => readonly QuoteSheetColumn[];
  #commit: (order: QuoteSheetColumn[]) => void;

  constructor(
    getOrder: () => readonly QuoteSheetColumn[],
    commit: (order: QuoteSheetColumn[]) => void
  ) {
    this.#getOrder = getOrder;
    this.#commit = commit;
  }
  start(event: PointerEvent, column: QuoteSheetColumn) {
    if (
      event.button !== 0 ||
      !event.isPrimary ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const button = event.currentTarget as HTMLElement;
    const scroll = button.closest<HTMLElement>('.indices-table-scroll');
    if (!scroll) return;
    this.cancel();
    this.#blockClick = false;
    this.#scroll = scroll;
    this.source = column;
    this.#pointerId = event.pointerId;
    this.#startX = this.#lastX = event.clientX;
    this.#startY = this.#lastY = event.clientY;
    this.#listeners = new AbortController();
    const options = { signal: this.#listeners.signal };
    window.addEventListener('pointermove', this.#move, {
      ...options,
      passive: false
    });
    window.addEventListener('pointerup', this.#up, options);
    window.addEventListener('pointercancel', this.#cancelPointer, options);
    window.addEventListener('blur', this.cancel, options);
    window.addEventListener('keydown', this.#key, options);
  }
  #move = (event: PointerEvent) => {
    if (event.pointerId !== this.#pointerId) return;
    this.#lastX = event.clientX;
    this.#lastY = event.clientY;
    if (
      !this.active &&
      Math.hypot(event.clientX - this.#startX, event.clientY - this.#startY) < 7
    )
      return;
    if (event.cancelable) event.preventDefault();
    if (!this.active) {
      this.active = true;
      this.#blockClick = true;
      this.#frame = requestAnimationFrame(this.#autoScroll);
    }
    this.#preview();
  };
  #preview() {
    if (!this.#scroll || !this.source) return;
    const viewport = this.#scroll.getBoundingClientRect();
    const headers = [
      ...this.#scroll.querySelectorAll<HTMLElement>('thead [data-sheet-column]')
    ];
    const first = headers[0]?.getBoundingClientRect();
    if (!first) return;
    this.x = Math.max(8, Math.min(this.#lastX + 14, innerWidth - 195));
    this.y = Math.max(8, Math.min(this.#lastY + 16, innerHeight - 44));
    this.top = first.top;
    this.bottom = viewport.bottom;
    if (
      this.#lastX < viewport.left - 20 ||
      this.#lastX > viewport.right + 20 ||
      this.#lastY < first.top - 35 ||
      this.#lastY > first.bottom + 65
    ) {
      this.boundary = null;
      return;
    }
    // A frozen Index can overlap scrolled headers. Hit-test only their exposed
    // portions, and still allow inserting before the frozen first column.
    const frozenEdge =
      this.#getOrder()[0] === 'name' ? first.right : viewport.left;
    let boundary = headers.length,
      line = headers.at(-1)!.getBoundingClientRect().right;
    for (const [index, header] of headers.entries()) {
      const rect = header.getBoundingClientRect();
      if (index !== 0 && rect.right <= frozenEdge) continue;
      const exposedLeft =
        index === 0
          ? Math.max(rect.left, viewport.left)
          : Math.max(rect.left, frozenEdge);
      if (this.#lastX < (exposedLeft + rect.right) / 2) {
        boundary = index;
        line = exposedLeft;
        break;
      }
    }
    this.lineX = Math.max(
      viewport.left + 1,
      Math.min(line, viewport.right - 1)
    );
    if (this.boundary !== boundary) {
      this.boundary = boundary;
      const next = moveColumnToBoundary(
        this.#getOrder(),
        this.source,
        boundary
      );
      this.announcement = `${sheetColumnLabel(this.source)}: position ${next.indexOf(this.source) + 1} of ${next.length}. Release to place, or Escape to cancel.`;
    }
  }
  #autoScroll = () => {
    if (!this.active || !this.#scroll) return;
    const rect = this.#scroll.getBoundingClientRect();
    if (this.boundary !== null) {
      const edge = 45;
      const delta =
        this.#lastX < rect.left + edge
          ? -Math.min(18, (rect.left + edge - this.#lastX) * 0.35)
          : this.#lastX > rect.right - edge
            ? Math.min(18, (this.#lastX - rect.right + edge) * 0.35)
            : 0;
      if (delta) {
        this.#scroll.scrollLeft += delta;
        this.#preview();
      }
    }
    this.#frame = requestAnimationFrame(this.#autoScroll);
  };
  #up = (event: PointerEvent) => {
    if (event.pointerId !== this.#pointerId) return;
    const source = this.source,
      boundary = this.boundary,
      active = this.active;
    if (active && source && boundary !== null) {
      const current = this.#getOrder(),
        next = moveColumnToBoundary(current, source, boundary);
      if (!columnOrdersEqual(current, next)) this.#commit(next);
      this.announcement = `${sheetColumnLabel(source)} placed at position ${next.indexOf(source) + 1} of ${next.length}.`;
    } else if (active) this.announcement = 'Column move cancelled.';
    this.#stop();
    // The browser emits click immediately after pointerup; do not sort a column
    // as a side effect of placing it, including on a different header.
    if (active)
      this.#clickTimer = setTimeout(() => (this.#blockClick = false), 0);
  };
  #cancelPointer = (event: PointerEvent) => {
    if (event.pointerId === this.#pointerId) this.cancel();
  };
  #key = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.cancel();
    }
  };
  consumeClick() {
    if (!this.#blockClick) return false;
    this.#blockClick = false;
    return true;
  }
  #stop() {
    this.#listeners?.abort();
    this.#listeners = undefined;
    if (this.#frame) cancelAnimationFrame(this.#frame);
    this.#frame = 0;
    this.source = null;
    this.active = false;
    this.boundary = null;
  }
  cancel = () => {
    if (this.active) this.announcement = 'Column move cancelled.';
    const wasActive = this.active;
    this.#stop();
    clearTimeout(this.#clickTimer);
    // A cancelled pointer gesture must also swallow its eventual click. A new
    // pointerdown clears this guard; keyboard sorting bypasses it.
    if (wasActive) this.#blockClick = true;
  };
  destroy() {
    this.cancel();
    clearTimeout(this.#clickTimer);
  }
}
