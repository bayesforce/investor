import { error } from '@sveltejs/kit';
import { portfolioNavigation } from '#lib/workspace/portfolios/portfolioNavigation.ts';
import type { EntryGenerator, PageLoad } from './$types';

const views = portfolioNavigation.filter((item) => item.id !== 'overview');

export const entries: EntryGenerator = () => views.map((item) => ({ view: item.id }));

export const load: PageLoad = ({ params }) => {
  const view = views.find((item) => item.id === params.view);
  if (!view) error(404, 'Portfolio view not found.');
  return { title: view.label, description: view.description };
};
