import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

/** Visible projects in display order. Hidden ones (`hidden: true`) never reach the site. */
export async function getProjects(): Promise<ProjectEntry[]> {
  const all = await getCollection('projects', ({ data }) => !data.hidden);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const gh = (repo: string) => `https://github.com/Minimaruva/${repo}`;
export const raw = (repo: string, branch: string, path: string) =>
  `https://raw.githubusercontent.com/Minimaruva/${repo}/${branch}/${path}`;
