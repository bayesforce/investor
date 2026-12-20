import test from 'node:test';
import assert from 'node:assert/strict';
import { WorkspaceTabs } from '../workspaceTabs.svelte.ts';
import { decodePinnedTabs, pinnedTabsStorageKey } from '../pinnedTabs.ts';
import { tabLabel } from '../tabPresentation.ts';

function memoryStorage() {
  const items = new Map<string, string>();
  return { getItem: (key: string) => items.get(key) ?? null, setItem: (key: string, value: string) => { items.set(key, value); } };
}

test('each section replaces only its own clean preview in the shared strip', () => {
  const tabs = new WorkspaceTabs('/');
  tabs.openRoute('/quant-studio');
  tabs.openRoute('/markets/equities');
  assert.deepEqual(tabs.tabs.map(tab => tab.href), ['/markets/equities', '/quant-studio']);
  assert.ok(tabs.tabs.every(tab => tab.preview));
  tabs.keepOpen('/markets/equities');
  tabs.openRoute('/markets/indices');
  assert.equal(tabs.tabs.length, 3);
  tabs.openRoute('/quant-studio/projects');
  assert.deepEqual(tabs.tabs.map(tab => tab.href), ['/markets/equities', '/quant-studio/projects', '/markets/indices']);
  assert.equal(tabs.sectionHref('markets'), '/markets/indices');
});

test('dirty previews become kept tabs and are never silently replaced', () => {
  const tabs = new WorkspaceTabs('/quant-studio/projects');
  tabs.markDirty('/quant-studio/projects');
  tabs.openRoute('/quant-studio/backtesting');
  assert.equal(tabs.tabs.length, 2);
  assert.equal(tabs.tabs[0].preview, false);
  assert.equal(tabs.tabs[0].dirty, true);
  assert.throws(() => tabs.close(['/quant-studio/projects']), /unsaved/);
});

test('colliding titles include section context, including collisions within a section', () => {
  const tabs = new WorkspaceTabs('/');
  tabs.openRoute('/economic-atlas');
  tabs.openRoute('/portfolios');
  tabs.openRoute('/quant-studio');
  assert.deepEqual(tabs.tabs.map(tab => tabLabel(tab, tabs.tabs)), ['Overview | Markets', 'Overview | Atlas', 'Overview | Portfolios', 'Overview | Quant Studio']);
  tabs.openRoute('/markets/equities');
  tabs.keepOpen('/markets/equities');
  tabs.rename('/markets/equities', 'Research');
  tabs.openRoute('/markets/indices');
  tabs.rename('/markets/indices', 'Research');
  assert.equal(tabLabel(tabs.tabs.find(tab => tab.id === '/markets/equities')!, tabs.tabs), 'Research | Markets · Equities');
});

test('renaming preserves identity, normalizes input, keeps previews and rejects empty names', () => {
  const tabs = new WorkspaceTabs('/markets/equities');
  assert.ok(tabs.rename('/markets/equities', '  My\n research   '));
  assert.equal(tabs.tabs[0].customTitle, 'My research');
  assert.equal(tabs.tabs[0].preview, false);
  assert.equal(tabs.tabs[0].id, '/markets/equities');
  assert.equal(tabs.rename('/markets/equities', '  '), false);
  assert.equal(tabs.tabs[0].customTitle, 'My research');
  tabs.rename('/markets/equities', 'Equities');
  assert.equal(tabs.tabs[0].customTitle, undefined);
});

test('only pins and their order and names survive a new workspace instance', () => {
  const storage = memoryStorage();
  const tabs = new WorkspaceTabs('/markets/equities');
  tabs.restorePins(() => storage);
  tabs.rename('/markets/equities', 'Core equity research');
  tabs.togglePin('/markets/equities');
  tabs.openRoute('/quant-studio/projects');
  tabs.togglePin('/quant-studio/projects');
  tabs.openRoute('/portfolios');
  tabs.keepOpen('/portfolios');
  tabs.markDirty('/markets/equities');
  tabs.reorder('/quant-studio/projects', '/markets/equities');
  const restored = new WorkspaceTabs('/quant-studio/projects');
  restored.restorePins(() => storage);
  assert.deepEqual(restored.tabs.map(tab => tab.id), ['/quant-studio/projects', '/markets/equities']);
  assert.ok(restored.tabs.every(tab => tab.pinned && !tab.preview && !tab.dirty));
  assert.equal(restored.tabs[1].customTitle, 'Core equity research');
  assert.equal(restored.activeId, '/quant-studio/projects');
  assert.equal(storage.getItem(pinnedTabsStorageKey)?.includes('dirty'), false);
});

test('pins cannot be closed or reordered outside the pinned partition', () => {
  const tabs = new WorkspaceTabs('/');
  tabs.togglePin('/');
  tabs.openRoute('/quant-studio');
  tabs.reorder('/', '/quant-studio', true);
  assert.equal(tabs.tabs[0].id, '/');
  assert.throws(() => tabs.close(['/']), /Pinned/);
  tabs.close(tabs.tabs.filter(tab => !tab.pinned).map(tab => tab.id));
  assert.deepEqual(tabs.tabs.map(tab => tab.id), ['/']);
  assert.equal(tabs.activeId, '/');
  tabs.togglePin('/');
  tabs.close(['/']);
  assert.equal(tabs.activeId, null);
});

test('closing selects the most recently used tab across sections', () => {
  const tabs = new WorkspaceTabs('/');
  tabs.keepOpen('/');
  tabs.openRoute('/quant-studio');
  tabs.openRoute('/portfolios');
  tabs.activate('/');
  tabs.close(['/']);
  assert.equal(tabs.activeId, '/portfolios');
  tabs.close(['/quant-studio']);
  assert.equal(tabs.activeId, '/portfolios');
});

test('reopening restores the closed name without replacing other previews', () => {
  const tabs = new WorkspaceTabs('/markets/equities');
  tabs.rename('/markets/equities', 'Research');
  tabs.close(['/markets/equities']);
  tabs.openRoute('/markets/indices');
  tabs.reopenClosed();
  assert.equal(tabs.tabs.length, 2);
  assert.equal(tabs.activeTab?.customTitle, 'Research');
  assert.equal(tabs.activeTab?.preview, false);
});

test('reopening an already previewed route keeps it without duplicating it', () => {
  const tabs = new WorkspaceTabs('/markets/equities');
  tabs.keepOpen('/markets/equities');
  tabs.close(['/markets/equities']);
  tabs.openRoute('/markets/equities');
  tabs.reopenClosed();
  assert.equal(tabs.tabs.length, 1);
  assert.equal(tabs.activeTab?.preview, false);
});

test('save failure and concurrent edits retain dirty state; success clears it', async () => {
  const tabs = new WorkspaceTabs('/quant-studio/projects');
  tabs.markDirty('/quant-studio/projects');
  tabs.registerDocument('/quant-studio/projects', { save: async () => { throw new Error('Save rejected'); } });
  await assert.rejects(tabs.saveDocument('/quant-studio/projects'), /Save rejected/);
  assert.equal(tabs.activeTab?.dirty, true);
  tabs.registerDocument('/quant-studio/projects', { save: async () => { tabs.markDirty('/quant-studio/projects'); } });
  await assert.rejects(tabs.saveDocument('/quant-studio/projects'), /New changes/);
  assert.equal(tabs.activeTab?.dirty, true);
  tabs.registerDocument('/quant-studio/projects', { save: async () => {} });
  await tabs.saveDocument('/quant-studio/projects');
  assert.equal(tabs.activeTab?.dirty, false);
});

test('missing save handlers never pretend to save; failed discard preserves edits', async () => {
  const tabs = new WorkspaceTabs('/quant-studio/projects');
  tabs.markDirty('/quant-studio/projects');
  assert.equal(tabs.canSave('/quant-studio/projects'), false);
  await assert.rejects(tabs.saveDocument('/quant-studio/projects'), /not connected/);
  tabs.registerDocument('/quant-studio/projects', { discard: () => { throw new Error('Cannot discard'); } });
  await assert.rejects(tabs.discardDocument('/quant-studio/projects'), /Cannot discard/);
  assert.equal(tabs.activeTab?.dirty, true);
});

test('storage parsing rejects unknown routes, duplicates and unsupported versions', () => {
  assert.deepEqual(decodePinnedTabs(JSON.stringify({ version: 2, tabs: [{ href: '/' }] })), []);
  const restored = decodePinnedTabs(JSON.stringify({ version: 1, tabs: [{ href: 'https://example.com' }, { href: '/quant-studio/missing' }, { href: '/', dirty: true, title: '<script>test</script>' }, { href: '/' }, null] }));
  assert.equal(restored.length, 1);
  assert.equal(restored[0].dirty, false);
  assert.equal(restored[0].pinned, true);
});

test('storage errors are visible and retryable without losing open tabs', () => {
  const tabs = new WorkspaceTabs('/');
  let blocked = true;
  const storage = memoryStorage();
  tabs.restorePins(() => { if (blocked) throw new Error('Storage blocked'); return storage; });
  assert.match(tabs.persistenceError, /could not be restored/);
  tabs.togglePin('/');
  assert.match(tabs.persistenceError, /could not be saved/);
  assert.equal(tabs.tabs.length, 1);
  blocked = false;
  tabs.persistPins();
  assert.equal(tabs.persistenceError, '');
  assert.equal(decodePinnedTabs(storage.getItem(pinnedTabsStorageKey)).length, 1);
});

test('recovering storage access merges unread saved pins instead of overwriting them', () => {
  const storage = memoryStorage();
  storage.setItem(pinnedTabsStorageKey, JSON.stringify({ version: 1, tabs: [{ href: '/portfolios', title: 'Daily book' }] }));
  let blocked = true;
  const tabs = new WorkspaceTabs('/quant-studio/projects');
  tabs.restorePins(() => { if (blocked) throw new Error('Storage blocked'); return storage; });
  tabs.togglePin('/quant-studio/projects');
  blocked = false;
  tabs.persistPins();
  assert.deepEqual(tabs.tabs.map(tab => tab.id), ['/quant-studio/projects', '/portfolios']);
  assert.equal(tabs.tabs[1].customTitle, 'Daily book');
  assert.equal(decodePinnedTabs(storage.getItem(pinnedTabsStorageKey)).length, 2);
});

test('an indices directory can remain kept while detail previews are reused and restored as pins', () => {
  const storage = memoryStorage();
  const tabs = new WorkspaceTabs('/markets/indices');
  tabs.restorePins(() => storage);
  tabs.keepOpen('/markets/indices');
  tabs.openRoute('/markets/indices/nifty-50');
  tabs.openRoute('/markets/indices/sp-500');
  assert.deepEqual(tabs.tabs.map(tab => tab.id), ['/markets/indices', '/markets/indices/sp-500']);
  assert.equal(tabs.tabs[0].preview, false);
  tabs.togglePin('/markets/indices/sp-500');
  const restored = new WorkspaceTabs('/markets/indices');
  restored.restorePins(() => storage);
  assert.equal(restored.tabs[0].entityId, 'sp-500');
  assert.equal(restored.tabs[0].pinned, true);
});

test('the standalone map participates in Atlas tabs and survives pin restoration', () => {
  const storage = memoryStorage();
  const tabs = new WorkspaceTabs('/map');
  tabs.restorePins(() => storage);
  assert.equal(tabs.activeTab?.section, 'economic-atlas');
  assert.equal(tabs.activeTab?.viewId, 'map');
  assert.equal(tabs.activeTab?.title, 'Map');
  tabs.togglePin('/map');
  tabs.openRoute('/markets/indices');
  assert.equal(tabs.sectionHref('economic-atlas'), '/map');
  const restored = new WorkspaceTabs('/markets/indices');
  restored.restorePins(() => storage);
  assert.equal(restored.tabs.find(tab => tab.id === '/map')?.pinned, true);
});
