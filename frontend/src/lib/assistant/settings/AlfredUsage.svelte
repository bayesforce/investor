<script lang="ts">
  import { Icon } from '@bayesforce/ui';
  import type { Alfred } from '../alfred.svelte.ts';
  let { alfred }: { alfred: Alfred } = $props();
  let messages = $derived(alfred.chats.flatMap((chat) => chat.messages));
</script>

<section aria-labelledby="alfred-usage-heading">
  <header><h3 id="alfred-usage-heading">Usage</h3><p>Activity from conversations in this session.</p></header>
  <dl class="usage-metrics">
    <div><dt>Conversations</dt><dd>{alfred.chats.length}</dd></div>
    <div><dt>Messages submitted</dt><dd>{messages.filter((message) => message.role === 'user').length}</dd></div>
    <div><dt>Alfred replies</dt><dd>{messages.filter((message) => message.role === 'assistant').length}</dd></div>
    <div><dt>Unsent messages</dt><dd>{messages.filter((message) => message.status === 'failed').length}</dd></div>
  </dl>
  <div class="account-usage">
    <div class="account-heading"><Icon name="Chart" size={17} strokeWidth={1.6} /><h4>Account usage</h4></div>
    <dl><div><dt>Tokens used</dt><dd>Not available</dd></div><div><dt>Usage allowance</dt><dd>Not available</dd></div></dl>
    <p>Account totals and limits will appear when usage reporting is connected.</p>
  </div>
</section>

<style>
  header { margin-bottom: 24px; }
  h3 { font-size: 16px; font-weight: 600; }
  header p, .account-usage p { margin-top: 6px; color: var(--bf-slate-gray); font-size: 12px; line-height: 1.65; }
  .usage-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0; border: 1px solid var(--bf-border-gray); border-radius: 8px; overflow: hidden; }
  .usage-metrics > div { padding: 16px; }
  .usage-metrics > div:nth-child(odd) { border-right: 1px solid var(--bf-border-gray); }
  .usage-metrics > div:nth-child(-n+2) { border-bottom: 1px solid var(--bf-border-gray); }
  dt { color: var(--bf-slate-gray); font-size: 12px; }
  .usage-metrics dd { margin: 6px 0 0; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; line-height: 1.3; }
  .account-usage { margin-top: 28px; }
  .account-heading { display: flex; align-items: center; gap: 8px; }
  h4 { font-size: 13px; font-weight: 550; }
  .account-usage dl { display: grid; gap: 12px; margin-block: 18px; }
  .account-usage dl > div { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .account-usage dd { margin: 0; color: var(--bf-slate-gray); font-size: 12px; }
</style>
