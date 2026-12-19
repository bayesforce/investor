<script lang="ts">
  import type { WorkspaceTab } from './tabDefinitions';

  let { tab }: { tab: WorkspaceTab } = $props();
</script>

<!-- Purpose-specific views belong here, inside the persistent keyed tab panel.
     Route pages own metadata; they must not replace another tab's mounted view. -->
<div class="workspace-view" data-workspace-view={tab.viewId}></div>

<style>
  .workspace-view { min-height: 100%; }
</style>
