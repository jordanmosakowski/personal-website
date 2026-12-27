import { getCollection } from 'astro:content';

export const sections = {
  professional: { label: 'Work', heading: 'Work' },
  projects: { label: 'Projects', heading: 'Projects and hackathons' },
  leadership: { label: 'Leadership', heading: 'Clubs and leadership' },
  classes: { label: 'Classes', heading: 'Classes' },
} as const;

export type Section = keyof typeof sections;

/** Entries in a section, newest first. */
export async function entries(section: Section) {
  const all = await getCollection(section);
  return all.sort((a, b) => b.data.sort.localeCompare(a.data.sort));
}
