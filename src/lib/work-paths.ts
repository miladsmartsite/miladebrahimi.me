import { getCollection } from 'astro:content';

/** Static paths for the case studies (/about/work/<id>/), shared by the English, Persian and Arabic routes. */
export async function workPaths() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const sorted = projects.sort((a, b) => a.data.order - b.data.order);
  return sorted.map((project, i) => ({
    params: { slug: project.id },
    props: {
      project,
      prev: sorted[i - 1] ?? null,
      next: sorted[i + 1] ?? null,
      related: sorted.filter((_, j) => j !== i),
    },
  }));
}
