<script lang="ts">
  import { Button, InputLabel, Textarea } from '@bayesforce/ui';
  import type { AlfredSettings } from './alfredSettings.svelte.ts';
  let { settings }: { settings: AlfredSettings } = $props();
  let saved = $state(false);
</script>

<div class="personalization">
  <header><h3>Personalization</h3><p>Give Alfred context for your research and preferences for its responses.</p></header>
  <form onsubmit={(event) => { event.preventDefault(); settings.savePersonalization(); saved = true; }}>
    <div class="setting-field">
      <InputLabel htmlFor="alfred-research-context">About your research</InputLabel>
      <p id="research-context-help">Your role, investment horizon, and markets you follow.</p>
      <Textarea id="alfred-research-context" aria-describedby="research-context-help" rows={4} maxlength={4000} bind:value={settings.researchDraft} onValueChange={() => (saved = false)} placeholder="I research listed companies across emerging markets." />
    </div>
    <div class="setting-field">
      <InputLabel htmlFor="alfred-custom-instructions">Custom instructions</InputLabel>
      <p id="custom-instructions-help">Tell Alfred how to structure answers and approach your questions.</p>
      <Textarea id="alfred-custom-instructions" aria-describedby="custom-instructions-help" rows={6} maxlength={8000} bind:value={settings.instructionsDraft} onValueChange={() => (saved = false)} placeholder="Lead with the conclusion. Cite primary sources and make assumptions explicit." />
    </div>
    <div class="form-actions"><Button type="submit" size="sm" disabled={!settings.personalizationChanged}>Save changes</Button><Button variant="text" size="sm" disabled={!settings.personalizationChanged} onclick={() => { settings.resetPersonalization(); saved = false; }}>Reset</Button></div>
    <p class="save-status" role="status">{saved ? 'Saved for this session. Applies to your next message.' : 'Changes apply to new messages after saving.'}</p>
  </form>
</div>

<style>
  header { margin-bottom: 24px; }
  h3 { font-size: 16px; font-weight: 600; line-height: 1.4; }
  header p, .setting-field p { margin-top: 6px; color: var(--bf-slate-gray); font-size: 12px; line-height: 1.65; }
  .setting-field { margin-bottom: 22px; }
  .setting-field p { margin: 4px 0 10px; }
  .form-actions { display: flex; align-items: center; gap: 6px; }
  .save-status { min-height: 20px; margin-top: 12px; color: var(--bf-slate-gray); font-size: 11px; }
</style>
