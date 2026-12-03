import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';
import type { Project } from '@/content/projects';
import { ProjectStatusLabel } from './ProjectStatusLabel';

/** Card thumbnail: the explicit `cardImage`, else the first screenshot. */
function getCardImage(project: Project): { src: string; alt: string } | null {
  if (project.cardImage) {
    return { src: project.cardImage, alt: project.cardImageAlt ?? project.shortTitle };
  }
  const first = project.images?.[0];
  if (first) {
    return { src: first.src, alt: first.alt };
  }
  return null;
}

function truncate(text: string, max = 130) {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}...`;
}

function ProjectCardThumbnail({ project, projectNumber }: { project: Project; projectNumber: number }) {
  const image = getCardImage(project);
  if (!image) return null;

  return (
    <div className="relative h-36 border-b border-[var(--border-color)] bg-[var(--adsk-panel-alt)] overflow-hidden">
      <ImageWithFallback
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover object-top"
      />
      <span className="absolute top-2 left-2 px-1.5 py-0.5 text-[10px] font-semibold bg-[var(--adsk-chrome-dark)]/90 text-white rounded-[2px] tabular-nums">
        #{projectNumber}
      </span>
    </div>
  );
}

/**
 * Project summary card on the home page grids. `anchor` gives the card the id that "Back to
 * Portfolio" scrolls to; only the card in the project's home section should have it.
 */
export function ProjectCard({
  project,
  projectNumber,
  anchor = true,
}: {
  project: Project;
  projectNumber: number;
  anchor?: boolean;
}) {
  return (
    <article
      id={anchor ? `project-card-${project.id}` : undefined}
      className="adsk-interactive-card col-span-12 flex scroll-mt-24 flex-col overflow-hidden lg:col-span-6 xl:col-span-4"
    >
      <ProjectCardThumbnail project={project} projectNumber={projectNumber} />
      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--primary-accent)]">
          {project.category}
        </p>
        {project.status && <ProjectStatusLabel status={project.status} className="mb-2" />}
        <h3 className="mb-2 text-[15px] font-semibold leading-snug text-[var(--text-dark)]">
          <span className="tabular-nums text-[var(--primary-accent)]">{projectNumber}.</span>{' '}
          {project.shortTitle}
        </h3>
        <p className="mb-4 flex-1 text-[14px] leading-relaxed text-[var(--text-muted)]">
          {truncate(project.problem)}
        </p>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {project.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label} className="adsk-metric-tile">
              <div
                className="text-base font-semibold text-[var(--primary-accent)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {metric.value}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] leading-snug">{metric.label}</div>
            </div>
          ))}
        </div>

        <Link to={`/projects/${project.id}`} className="adsk-btn-primary w-full text-[13px]">
          View Details
          <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
