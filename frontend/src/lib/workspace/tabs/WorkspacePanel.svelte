<script lang="ts">
  import type { WorkspaceTab } from './tabDefinitions';
  import { indicesDataset } from '#lib/data/markets/indices/indexSnapshots.ts';
  import IndicesWorkspace from '#lib/markets/indices/IndicesWorkspace.svelte';
  import MapWorkspace from '#lib/geography/MapWorkspace.svelte';
  import { useWorkspaceTabs } from './workspaceTabs.svelte.ts';
  import IndexDetail from '#lib/markets/indices/IndexDetail.svelte';

  const workspace = useWorkspaceTabs();
  let { tab }: { tab: WorkspaceTab } = $props();
  let definition = $derived(
    tab.viewId === 'index-detail'
      ? indicesDataset.definitions.find((index) => index.id === tab.entityId)
      : undefined
  );
  let snapshot = $derived(
    definition ? indicesDataset.snapshots.find((point) => point.indexId === definition.id) : undefined
  );
</script>

<!-- Purpose-specific views belong here, inside the persistent keyed tab panel.
     Route pages own metadata; they must not replace another tab's mounted view. -->
<div class="workspace-view" data-workspace-view={tab.viewId}>
  {#if tab.section === 'economic-atlas' && tab.viewId === 'map'}<MapWorkspace active={workspace.activeId === tab.id} />
  {:else if tab.section === 'markets' && tab.viewId === 'indices'}<IndicesWorkspace dataset={indicesDataset} />
  {:else if definition && snapshot}<IndexDetail {definition} {snapshot} source={indicesDataset.source} />{/if}
</div>

<style>
  .workspace-view {
    height: 100%;
    min-height: 0;
  }
</style>
