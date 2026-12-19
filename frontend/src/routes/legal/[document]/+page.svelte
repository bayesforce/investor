<script lang="ts">
  import InvestorWordmark from '#lib/brand/InvestorWordmark.svelte';
  import { legalNavigation } from '#lib/legal/legalNavigation.ts';
  import { page } from '$app/state';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<svelte:head><title>{data.title} · Investor</title><meta name="robots" content="noindex" /></svelte:head>

<main class="legal-page">
  <a class="brand" href="/" aria-label="Investor home"><InvestorWordmark compact /></a>
  <nav aria-label="Legal documents">{#each legalNavigation as item}<a href={item.href} aria-current={page.url.pathname === item.href ? 'page' : undefined}>{item.label}</a>{/each}</nav>
  <article aria-labelledby="document-title"><h1 id="document-title">{data.title}</h1><p>This document has not been published yet.</p></article>
  <a class="back-link" href="/">Back to Investor</a>
</main>

<style>
  .legal-page { max-width: 800px; margin-inline: auto; padding: 48px 24px; }
  .brand { display: inline-flex; color: var(--bf-graphite); text-decoration: none; }
  nav { display: flex; flex-wrap: wrap; gap: 16px 24px; margin-top: 32px; padding-bottom: 16px; border-bottom: 1px solid var(--bf-border-gray); font-size: 13px; }
  nav a { color: var(--bf-slate-gray); text-decoration: none; }
  nav a[aria-current='page'] { color: var(--bf-graphite); font-weight: 600; }
  article { margin-block: 48px 32px; }
  h1 { font-size: 30px; font-weight: 550; line-height: 1.3; letter-spacing: -.5px; }
  p { margin-top: 16px; color: var(--bf-slate-gray); font-size: 15px; }
  .back-link { color: var(--bf-accent-text); font-size: 14px; text-underline-offset: 4px; }
</style>
