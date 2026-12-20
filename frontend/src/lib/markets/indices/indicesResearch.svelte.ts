import { getContext, setContext } from 'svelte';
const key = Symbol('indices-research');
export class IndicesResearch {
  watchlist = $state<string[]>([]);
  toggleWatchlist(id: string) {
    this.watchlist = this.watchlist.includes(id)
      ? this.watchlist.filter((item) => item !== id)
      : [...this.watchlist, id];
  }
}
export function createIndicesResearch() {
  return setContext(key, new IndicesResearch());
}
export function useIndicesResearch() {
  const research = getContext<IndicesResearch>(key);
  if (!research) throw new Error('Indices research must be used inside the workspace layout.');
  return research;
}
