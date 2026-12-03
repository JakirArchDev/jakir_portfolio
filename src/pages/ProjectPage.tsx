import { useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { ProjectDetail } from '@/components/projects/ProjectDetail';
import { projects } from '@/content/projects';
import { usePageTitle } from '@/hooks/usePageTitle';

/** Route "/projects/:id": one case study with previous/next navigation. */
export function ProjectPage() {
  const { id } = useParams();

  const projectIndex = useMemo(() => projects.findIndex((p) => p.id === id), [id]);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
  const previous = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const next =
    projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined;

  usePageTitle(project?.shortTitle);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const backLink = (
    <Link
      to={project ? `/#project-card-${project.id}` : '/#projects'}
      state={project ? { scrollToProject: project.id } : undefined}
      preventScrollReset={Boolean(project)}
      className="adsk-btn-secondary"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
      Back to Portfolio
    </Link>
  );

  if (!project) {
    return (
      <div className="adsk-section-shell">
        <div className="mb-5">{backLink}</div>
        <div className="adsk-panel p-5 md:p-6" role="alert">
          <h1 className="mb-2 text-[20px] font-semibold">Project not found</h1>
          <p className="mb-4 max-w-[60ch] text-[14px] leading-relaxed text-[var(--text-muted)]">
            The requested project page does not exist. Return to the portfolio to browse available
            case studies.
          </p>
          <Link to="/#projects" className="adsk-btn-primary">
            Browse projects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="adsk-section-shell !pt-5 md:!pt-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        {backLink}
        <p className="mb-0 text-[12px] text-[var(--text-muted)]">
          Project {projectIndex + 1} of {projects.length}
        </p>
      </div>

      <div className="adsk-panel">
        <div className="adsk-panel-header">Project Case Study</div>
        <div className="p-5 md:p-7">
          <ProjectDetail project={project} />
        </div>
      </div>

      <nav
        className="mt-5 flex flex-col gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row sm:items-stretch sm:justify-between"
        aria-label="Adjacent case studies"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.id}`}
            className="adsk-interactive-card flex min-w-0 flex-1 flex-col gap-1 p-4 no-underline"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Previous
            </span>
            <span className="truncate text-[14px] font-semibold text-[var(--text-dark)]">
              {previous.shortTitle}
            </span>
          </Link>
        ) : (
          <div className="hidden flex-1 sm:block" />
        )}

        {next ? (
          <Link
            to={`/projects/${next.id}`}
            className="adsk-interactive-card flex min-w-0 flex-1 flex-col gap-1 p-4 text-right no-underline sm:items-end"
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className="truncate text-[14px] font-semibold text-[var(--text-dark)]">
              {next.shortTitle}
            </span>
          </Link>
        ) : (
          <div className="hidden flex-1 sm:block" />
        )}
      </nav>
    </div>
  );
}
