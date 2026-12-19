<script lang="ts">
  import { tick } from 'svelte';
  import { Button, Icon, InputError, InputLabel, Modal, Switch, Textarea, TextInput, Tooltip } from '@bayesforce/ui';
  import type { AlfredExtension, AlfredSettings, ExtensionKind } from './alfredSettings.svelte.ts';

  let { settings, kind }: { settings: AlfredSettings; kind: ExtensionKind } = $props();
  const descriptions = {
    mcp: { title: 'MCP servers', singular: 'server', icon: 'Server', description: 'Configure the servers Alfred can use for additional tools and context.', empty: 'No MCP servers configured', field: 'Server URL', placeholder: 'https://research.example.com/mcp' },
    skills: { title: 'Skills', singular: 'skill', icon: 'BookOpen', description: 'Create reusable instructions for the research tasks you repeat.', empty: 'No custom skills yet', field: 'Skill instructions', placeholder: 'Describe the steps Alfred should follow for this task.' },
    plugins: { title: 'Plugins', singular: 'plugin', icon: 'Grid', description: 'Manage the external capabilities available to Alfred.', empty: 'No plugins configured', field: 'Plugin endpoint', placeholder: 'https://tools.example.com/alfred' }
  } as const;
  let copy = $derived(descriptions[kind]);
  let entries = $derived(settings.extensions.filter((entry) => entry.kind === kind));
  let editing = $state(false);
  let editingId = $state<string | undefined>();
  let name = $state('');
  let description = $state('');
  let content = $state('');
  let enabled = $state(true);
  let errors = $state<{ name?: string; content?: string }>({});
  let pendingDelete = $state<AlfredExtension | undefined>();
  let confirmOpen = $state(false);
  let feedback = $state('');

  async function edit(entry?: AlfredExtension) {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    editingId = entry?.id;
    name = entry?.name ?? '';
    description = entry?.description ?? '';
    content = entry?.content ?? '';
    enabled = entry?.enabled ?? kind === 'skills';
    errors = {};
    feedback = '';
    editing = true;
    await tick();
    document.getElementById(`${kind}-name`)?.focus({ preventScroll: true });
  }

  async function closeEditor() {
    editing = false;
    await tick();
    document.getElementById(`add-${kind}`)?.focus({ preventScroll: true });
  }

  function save(event: SubmitEvent) {
    event.preventDefault();
    errors = {};
    if (!name.trim()) errors.name = `Enter a ${copy.singular} name.`;
    else if (entries.some((entry) => entry.id !== editingId && entry.name.toLocaleLowerCase() === name.trim().toLocaleLowerCase())) errors.name = 'Use a different name.';
    if (!content.trim()) errors.content = kind === 'skills' ? 'Enter instructions for this skill.' : 'Enter an endpoint URL.';
    else if (kind !== 'skills') {
      try {
        const url = new URL(content.trim());
        const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
        if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) || url.username || url.password || url.hash) throw new Error();
      } catch { errors.content = 'Enter an HTTPS URL, or an HTTP URL for a local server, without credentials or a fragment.'; }
    }
    if (errors.name || errors.content) {
      document.getElementById(`${kind}-${errors.name ? 'name' : 'content'}`)?.focus();
      return;
    }
    settings.saveExtension({ kind, name: name.trim(), description: description.trim(), content: content.trim(), enabled }, editingId);
    void closeEditor();
    feedback = `${kind === 'skills' ? 'Skill' : 'Configuration'} saved for this session.`;
  }

  function askDelete(entry: AlfredExtension) {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    pendingDelete = entry;
    confirmOpen = true;
  }

  async function remove() {
    if (pendingDelete) settings.removeExtension(pendingDelete.id);
    confirmOpen = false;
    feedback = `${copy.singular.charAt(0).toUpperCase() + copy.singular.slice(1)} removed.`;
    await tick();
    document.getElementById(`add-${kind}`)?.focus({ preventScroll: true });
  }
</script>

<section class="extensions" aria-labelledby={`${kind}-heading`}>
  <header><h3 id={`${kind}-heading`}>{copy.title}</h3><p>{copy.description}</p></header>
  {#if editing}
    <form onsubmit={save} novalidate>
      <h4>{editingId ? 'Edit' : 'Add'} {copy.singular}</h4>
      <div class="extension-field"><InputLabel htmlFor={`${kind}-name`}>Name</InputLabel><TextInput id={`${kind}-name`} size="sm" bind:value={name} maxlength={80} error={Boolean(errors.name)} aria-describedby={errors.name ? `${kind}-name-error` : undefined} onValueChange={() => (errors.name = undefined)} />{#if errors.name}<InputError id={`${kind}-name-error`}>{errors.name}</InputError>{/if}</div>
      <div class="extension-field"><InputLabel htmlFor={`${kind}-description`}>Description <span class="optional">(optional)</span></InputLabel><TextInput id={`${kind}-description`} size="sm" bind:value={description} maxlength={240} /></div>
      <div class="extension-field"><InputLabel htmlFor={`${kind}-content`}>{copy.field}</InputLabel>
        {#if kind === 'skills'}<Textarea id={`${kind}-content`} rows={7} maxlength={10000} bind:value={content} placeholder={copy.placeholder} error={Boolean(errors.content)} aria-describedby={errors.content ? `${kind}-content-error` : undefined} onValueChange={() => (errors.content = undefined)} />
        {:else}<TextInput id={`${kind}-content`} size="sm" maxlength={2048} bind:value={content} placeholder={copy.placeholder} error={Boolean(errors.content)} aria-describedby={errors.content ? `${kind}-content-error` : undefined} onValueChange={() => (errors.content = undefined)} />{/if}
        {#if errors.content}<InputError id={`${kind}-content-error`}>{errors.content}</InputError>{/if}
      </div>
      <div class="form-actions"><Button type="submit" size="sm">{kind === 'skills' ? 'Save skill' : 'Save configuration'}</Button><Button variant="text" size="sm" onclick={closeEditor}>Cancel</Button></div>
    </form>
  {:else}
    {#if entries.length}
      <div class="extension-list">
        {#each entries as entry (entry.id)}
          <article class="extension-entry">
            <div class="entry-heading"><Icon name={copy.icon} size={18} strokeWidth={1.6} /><h4>{entry.name}</h4>
              {#if kind === 'skills'}<Switch size="sm" aria-label={`Enable ${entry.name}`} bind:checked={entry.enabled} />{/if}
            </div>
            {#if entry.description}<p>{entry.description}</p>{/if}
            {#if kind !== 'skills'}<p class="endpoint">{entry.content}</p>{/if}
            <div class="entry-footer"><span class="entry-status">{kind === 'skills' ? (entry.enabled ? 'Enabled' : 'Disabled') : 'Not connected'}</span>
              <div class="entry-actions"><Tooltip content={`Edit ${copy.singular}`} placement="top" class="extension-tooltip"><button type="button" aria-label={`Edit ${entry.name}`} onclick={() => edit(entry)}><Icon name="Pencil" size={15} /></button></Tooltip><Tooltip content={`Remove ${copy.singular}`} placement="top" class="extension-tooltip"><button type="button" aria-label={`Remove ${entry.name}`} onclick={() => askDelete(entry)}><Icon name="Trash" size={15} /></button></Tooltip></div>
            </div>
          </article>
        {/each}
      </div>
    {:else}<div class="extension-empty"><Icon name={copy.icon} size={22} strokeWidth={1.4} /><h4>{copy.empty}</h4><p>{kind === 'skills' ? 'Add instructions for a recurring task, then enable the skill for your conversations.' : 'Add an endpoint configuration to prepare a connection.'}</p></div>{/if}
    <Button id={`add-${kind}`} size="sm" variant="outline" leftIcon="Add" onclick={() => edit()}>Add {copy.singular}</Button>
    {#if kind !== 'skills'}<p class="connection-note">Connections require the Alfred service.</p>{/if}
  {/if}
  <p class="feedback" role="status">{feedback}</p>
</section>

<Modal bind:open={confirmOpen} title={`Remove ${copy.singular}?`} size="sm" class="alfred-confirm" onClose={() => { void tick().then(() => document.getElementById(`add-${kind}`)?.focus({ preventScroll: true })); }}>
  <p>Remove {pendingDelete?.name} from Alfred?</p>
  {#snippet footer()}<Button variant="text" size="sm" onclick={() => (confirmOpen = false)}>Cancel</Button><Button size="sm" onclick={remove}>Remove {copy.singular}</Button>{/snippet}
</Modal>

<style>
  header { margin-bottom: 24px; }
  h3 { font-size: 16px; font-weight: 600; }
  header p, .extension-empty p, .connection-note { margin-top: 6px; color: var(--bf-slate-gray); font-size: 12px; line-height: 1.65; }
  h4 { font-size: 13px; font-weight: 550; }
  form > h4 { margin-bottom: 16px; }
  .extension-field { margin-bottom: 18px; }
  .optional { color: var(--bf-slate-gray); font-weight: 400; }
  .form-actions, .entry-actions { display: flex; align-items: center; gap: 6px; }
  .extension-list { display: grid; gap: 10px; margin-bottom: 16px; }
  .extension-entry { min-width: 0; padding: 14px; border: 1px solid var(--bf-border-gray); border-radius: 8px; }
  .entry-heading { display: flex; align-items: center; gap: 8px; }
  .entry-heading h4 { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .entry-heading :global(.bf-icon) { flex: none; color: var(--bf-slate-gray); }
  .extension-entry > p { margin-top: 8px; color: var(--bf-slate-gray); font-size: 12px; overflow-wrap: anywhere; }
  .endpoint { line-height: 1.5; }
  .entry-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; }
  .entry-status { color: var(--bf-slate-gray); font-size: 11px; }
  .entry-actions :global(.extension-tooltip) { display: flex; }
  .entry-actions button { display: grid; place-items: center; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .entry-actions button:hover { background: var(--bf-surface-ivory); color: var(--bf-graphite); }
  .entry-actions button:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -1px; }
  .extension-empty { margin-bottom: 20px; padding: 24px 18px; border: 1px solid var(--bf-border-gray); border-radius: 8px; background: color-mix(in srgb, var(--bf-surface-ivory) 25%, var(--bf-warm-white)); }
  .extension-empty :global(.bf-icon) { margin-bottom: 12px; color: var(--bf-slate-gray); }
  .extension-empty h4 { font-size: 13px; }
  .connection-note { margin-top: 14px; font-size: 11px; }
  .feedback { margin-top: 12px; color: var(--bf-slate-gray); font-size: 11px; }
</style>
