<script lang="ts">
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>{data.title} · Quant Studio · Investor</title>
  <meta name="description" content={data.description} />
</svelte:head>
