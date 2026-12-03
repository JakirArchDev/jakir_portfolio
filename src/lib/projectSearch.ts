import type { Project } from '@/content/projects';

/** All searchable text of a project, lower-cased. */
function projectSearchText(project: Project): string {
  return [
    project.title,
    project.shortTitle,
    project.category,
    project.problem,
    project.approach,
    project.technology,
    project.outcome,
    project.diagram.caption,
    ...project.diagram.nodes,
    ...project.designConsiderations,
    ...project.metrics.flatMap((m) => [m.value, m.label]),
    project.videoNarration ?? '',
  ]
    .join(' ')
    .toLowerCase();
}

/** Returns the projects whose text contains every whitespace-separated term in `query`. */
export function filterProjects(projects: Project[], query: string): Project[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) return projects;

  return projects.filter((project) => {
    const haystack = projectSearchText(project);
    return tokens.every((token) => haystack.includes(token));
  });
}
