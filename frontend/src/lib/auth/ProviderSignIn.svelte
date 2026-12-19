<script lang="ts">
  import { Alert, Button, Icon } from '@bayesforce/ui';
  import { GoogleIcon, MicrosoftIcon } from '@hugeicons/core-free-icons';

  let { mode, feedback, onSelect }: {
    mode: 'login' | 'signup';
    feedback: string;
    onSelect: (provider: 'Google' | 'Microsoft') => void;
  } = $props();
</script>

<div class="provider-options" role="group" aria-label={mode === 'signup' ? 'Sign up with a provider' : 'Sign in with a provider'}>
  <Button variant="outline" size="lg" fullWidth class="auth-provider-button" aria-label={`${mode === 'signup' ? 'Sign up' : 'Sign in'} with Google`} onclick={() => onSelect('Google')}><span class="provider-label"><Icon icon={GoogleIcon} size="md" /><span>Google</span></span></Button>
  <Button variant="outline" size="lg" fullWidth class="auth-provider-button" aria-label={`${mode === 'signup' ? 'Sign up' : 'Sign in'} with Microsoft`} onclick={() => onSelect('Microsoft')}><span class="provider-label"><Icon icon={MicrosoftIcon} size="md" /><span>Microsoft</span></span></Button>
</div>
{#if feedback}<div class="provider-feedback"><Alert severity="error" description={feedback} /></div>{/if}

<style>
  .provider-options { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
  .provider-options :global(.auth-provider-button) { min-height: 48px; padding-inline: 12px; border: 1px solid var(--bf-border-gray); border-radius: 8px; background: var(--bf-warm-white); color: var(--bf-graphite); }
  .provider-options :global(.auth-provider-button:hover) { border-color: var(--bf-slate-gray); background: var(--bf-surface-ivory); }
  .provider-options :global(.auth-provider-button:focus-visible) { outline-color: var(--bf-accent-text); }
  .provider-feedback { margin-top: 12px; }
  .provider-label { display: inline-flex; align-items: center; justify-content: center; gap: 10px; font-size: 14px; font-weight: 500; }
</style>
