import { error } from '@sveltejs/kit';
import { legalNavigation } from '#lib/legal/legalNavigation.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => legalNavigation.map((item) => ({ document: item.id }));

export const load: PageLoad = ({ params }) => {
  const document = legalNavigation.find((item) => item.id === params.document);
  if (!document) error(404, 'Legal document not found.');
  return { title: document.label };
};
