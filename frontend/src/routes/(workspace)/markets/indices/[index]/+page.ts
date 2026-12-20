import { error } from '@sveltejs/kit';
import { findIndex, indexDefinitions } from '#lib/data/markets/indices/indexDefinitions.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => indexDefinitions.map(index => ({ index: index.id }));
export const load: PageLoad = ({ params }) => {
  const index = findIndex(params.index);
  if (!index) error(404, 'Index not found.');
  return { title: index.name, description: index.description };
};
