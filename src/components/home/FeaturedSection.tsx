import { ProjectCard } from '@/components/projects/ProjectCard';
import { featuredProjects, projects, tiers } from '@/content/projects';

/** The first-tier case studies, always shown in full, right after the overview. */
export function FeaturedSection() {
  const featured = tiers[0];

  return (
    <section id="featured" aria-labelledby="featured-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="featured-heading">
            {featured.title}
          </div>
          <div className="p-5">
            <p>{featured.intro}</p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              projectNumber={projects.findIndex((item) => item.id === project.id) + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
