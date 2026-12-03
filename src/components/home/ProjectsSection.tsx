import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLocation } from 'react-router';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectPagination } from '@/components/projects/ProjectPagination';
import { projectsContent } from '@/content/home';
import { capabilities, featuredProjects, projects, type Capability } from '@/content/projects';
import { filterProjects } from '@/lib/projectSearch';
import { scrollToProjectCard } from '@/lib/scroll';

const PAGE_SIZE_OPTIONS = [3, 6, 9, 12] as const;
const DEFAULT_PAGE_SIZE = 9;

const featuredIds = new Set(featuredProjects.map((project) => project.id));
/** What the catalogue lists when no search or filter is active: everything not featured above it. */
const moreProjects = projects.filter((project) => !featuredIds.has(project.id));

const capabilityCounts = Object.fromEntries(
  capabilities.map((c) => [c.id, projects.filter((project) => project.capabilities.includes(c.id)).length]),
) as Record<Capability, number>;

function FilterChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-[2px] border px-2.5 text-[13px] font-medium transition-colors duration-[var(--duration-fast)] ${
        active
          ? 'border-[var(--adsk-blue-active)] bg-[var(--adsk-blue-active)] text-white'
          : 'border-[var(--adsk-border-strong)] bg-white text-[var(--text-dark)] hover:bg-[var(--adsk-panel-alt)]'
      }`}
    >
      {label}
      <span className={`tabular-nums text-[12px] ${active ? 'text-white' : 'text-[var(--text-muted)]'}`}>{count}</span>
    </button>
  );
}

/** The complete catalogue: searchable, filterable by capability, paginated. */
export function ProjectsSection() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [capability, setCapability] = useState<Capability | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);

  const hasActiveSearch = searchQuery.trim().length > 0;
  const hasActiveFilter = hasActiveSearch || capability !== null;

  const listedProjects = useMemo(
    () =>
      hasActiveFilter
        ? filterProjects(projects, searchQuery).filter(
            (project) => capability === null || project.capabilities.includes(capability),
          )
        : moreProjects,
    [hasActiveFilter, searchQuery, capability],
  );

  const totalPages = Math.max(1, Math.ceil(listedProjects.length / pageSize));

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return listedProjects.slice(start, start + pageSize);
  }, [listedProjects, currentPage, pageSize]);

  // Changing what is listed starts again at page 1. This happens in the handlers rather than
  // in an effect, so restoring a card's page when returning from a project page is not undone.
  const changeSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };
  const chooseCapability = (next: Capability | null) => {
    setCapability(next);
    setCurrentPage(1);
  };
  const changePageSize = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };
  const clearFilters = () => {
    setSearchQuery('');
    setCapability(null);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Returning from a project page: open the catalogue page that holds its card (featured cards
  // are always shown above), then scroll to it.
  useLayoutEffect(() => {
    const state = location.state as { scrollToProject?: string } | null;
    const projectId =
      state?.scrollToProject ??
      (location.hash.startsWith('#project-card-') ? location.hash.replace('#project-card-', '') : null);

    if (!projectId) return;

    const index = moreProjects.findIndex((project) => project.id === projectId);
    if (index >= 0) setCurrentPage(Math.floor(index / pageSize) + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => scrollToProjectCard(projectId));
    });
  }, [location.pathname, location.hash, location.state, pageSize]);

  const activeLabel = capabilities.find((c) => c.id === capability)?.label;

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="projects-heading">
            {projectsContent.title}
          </div>
          <div className="p-5">
            <p className="mb-4">{projectsContent.intro}</p>

            <div className="max-w-xl">
              <label htmlFor="case-study-search" className="sr-only">
                Search case studies
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden
                />
                <input
                  id="case-study-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => changeSearch(e.target.value)}
                  placeholder="Search by title or technology: Python, DXF, Revit, Tekla, PDF, AI…"
                  className="adsk-input pr-10"
                />
                {hasActiveSearch && (
                  <button
                    type="button"
                    onClick={() => changeSearch('')}
                    className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[2px] text-[var(--text-muted)] hover:bg-[var(--adsk-panel-alt)] hover:text-[var(--text-dark)] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by capability">
              <FilterChip
                label="All Projects"
                count={projects.length}
                active={capability === null}
                onClick={() => chooseCapability(null)}
              />
              {capabilities.map((c) => (
                <FilterChip
                  key={c.id}
                  label={c.label}
                  count={capabilityCounts[c.id]}
                  active={capability === c.id}
                  onClick={() => chooseCapability(c.id)}
                />
              ))}
            </div>

            <p className="mt-3 mb-0 text-[13px] text-[var(--text-muted)]" role="status" aria-live="polite">
              {hasActiveFilter
                ? `${listedProjects.length} of ${projects.length} case studies${activeLabel ? ` in ${activeLabel}` : ''}${hasActiveSearch ? ' match your search' : ''}`
                : `${moreProjects.length} more case studies — the ${featuredProjects.length} featured ones are listed above`}
            </p>
          </div>
        </div>

        {listedProjects.length === 0 ? (
          <div className="adsk-panel px-5 py-10 text-center" role="status">
            <p className="mb-1 text-[14px] font-medium text-[var(--text-dark)]">No matching projects</p>
            <p className="mb-4 text-[14px] text-[var(--text-muted)]">
              Try keywords like &quot;Python&quot;, &quot;DXF&quot;, &quot;validation&quot; or &quot;Revit&quot;, or
              choose another capability.
            </p>
            <button type="button" onClick={clearFilters} className="adsk-btn-secondary">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-12 gap-4 md:gap-5">
              {paginatedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  projectNumber={projects.findIndex((item) => item.id === project.id) + 1}
                  anchor={!featuredIds.has(project.id)}
                />
              ))}
            </div>
            <ProjectPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={PAGE_SIZE_OPTIONS}
              onPageChange={goToPage}
              onPageSizeChange={changePageSize}
            />
          </>
        )}
      </div>
    </section>
  );
}
