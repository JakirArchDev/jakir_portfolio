import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router';
import { AboutSection } from '@/components/home/AboutSection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';
import { FeaturedSection } from '@/components/home/FeaturedSection';
import { OverviewSection } from '@/components/home/OverviewSection';
import { ProblemSolvingSection } from '@/components/home/ProblemSolvingSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { Footer } from '@/components/layout/Footer';
import { homeSections } from '@/content/site';
import { scrollToHashTarget } from '@/lib/scroll';

const homeSectionIds = new Set<string>(homeSections.map((section) => section.id));

/** Route "/": all home page sections in order. */
export function HomePage() {
  const location = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    const state = location.state as { scrollToProject?: string } | null;
    const hash = location.hash;

    // Returning from a project detail page to a specific card
    if (state?.scrollToProject || hash.startsWith('#project-card-')) {
      return;
    }

    // Ribbon / in-page section anchors
    if (hash) {
      const id = hash.slice(1);
      if (homeSectionIds.has(id)) {
        requestAnimationFrame(() => {
          scrollToHashTarget(hash);
        });
        return;
      }
    }

    // Plain home visit with no hash — start at top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.hash, location.state]);

  return (
    <>
      <OverviewSection />
      <FeaturedSection />
      <ProblemSolvingSection />
      <ProjectsSection />
      <ArchitectureSection />
      <ProcessSection />
      <AboutSection />
      <Footer />
    </>
  );
}
