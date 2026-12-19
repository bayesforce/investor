import { error } from '@sveltejs/kit';
import { marketNavigation } from '#lib/workspace/marketNavigation.ts';
import type { EntryGenerator, PageLoad } from './$types';

const sections = marketNavigation.filter((item) => item.href !== '/');

export const entries: EntryGenerator = () => sections.map((item) => ({ market: item.id }));

export const load: PageLoad = ({ params }) => {
  const section = sections.find((item) => item.id === params.market);
  if (!section) error(404, 'Market section not found.');
  return { title: section.label };
};
