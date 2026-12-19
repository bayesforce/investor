import { error } from '@sveltejs/kit';
import { quantStudioNavigation } from '#lib/workspace/quant-studio/quantNavigation.ts';
import type { EntryGenerator, PageLoad } from './$types';

const views = quantStudioNavigation.filter((item) => item.id !== 'overview');

export const entries: EntryGenerator = () => views.map((item) => ({ view: item.id }));

export const load: PageLoad = ({ params }) => {
  const view = views.find((item) => item.id === params.view);
  if (!view) error(404, 'Quant Studio view not found.');
  return { title: view.label, description: view.description };
};
