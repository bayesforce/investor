import { error } from '@sveltejs/kit';
import { economicAtlasNavigation } from '#lib/workspace/economic-atlas/atlasNavigation.ts';
import type { EntryGenerator, PageLoad } from './$types';

const topics = economicAtlasNavigation.filter((item) => item.id !== 'overview' && item.id !== 'map');

export const entries: EntryGenerator = () => topics.map((item) => ({ topic: item.id }));

export const load: PageLoad = ({ params }) => {
  const topic = topics.find((item) => item.id === params.topic);
  if (!topic) error(404, 'Economic Atlas topic not found.');
  return { title: topic.label, description: topic.description };
};
