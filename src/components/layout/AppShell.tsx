import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { homeSections, owner, type HomeSectionId } from '@/content/site';

function RibbonLink({ id, label, active }: { id: HomeSectionId; label: string; active: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = () => {
    const hash = `#${id}`;

    if (location.pathname === '/' && location.hash === hash) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate({ pathname: '/', hash });
  };

  return (
    <button
      type="button"
      onClick={goToSection}
      aria-current={active ? 'true' : undefined}
      className={`inline-flex min-h-10 shrink-0 items-center border-b-2 px-3 py-2 text-[13px] font-medium transition-colors duration-[var(--duration-fast)] ${
        active
          ? 'border-[var(--adsk-blue)] bg-[#3d3d3d] text-white'
          : 'border-transparent text-[#b0b0b0] hover:bg-[#3a3a3a] hover:text-white'
      }`}
    >
      {label}
    </button>
  );
}

/** The home section under the reading line (30% down the window), or the last one at the page bottom. */
function sectionAtReadingLine(ids: readonly HomeSectionId[]): HomeSectionId {
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    return ids[ids.length - 1];
  }

  const line = window.innerHeight * 0.3;
  let current = ids[0];
  for (const id of ids) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = id;
  }
  return current;
}

/** Autodesk-style application chrome: title bar, ribbon navigation, main area, status bar. */
export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeTab, setActiveTab] = useState<HomeSectionId>('overview');

  // Scroll-spy for the ribbon. Section positions are measured on scroll, resize and layout changes;
  // IntersectionObserver thresholds never fire inside sections much taller than the window.
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = homeSections.map((section) => section.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveTab(sectionAtReadingLine(sectionIds));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const layout = new ResizeObserver(schedule);
    layout.observe(document.body);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      layout.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--adsk-canvas)]">
      <a href="#main-content" className="adsk-skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 shrink-0 border-b border-[#111] bg-[var(--adsk-chrome-dark)]">
        <div className="flex h-9 items-center gap-3 px-3">
          <Link
            to="/#overview"
            className="flex min-w-0 items-center gap-2 rounded-[2px] hover:opacity-90"
          >
            <div
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[var(--adsk-blue)] text-[10px] font-bold text-white"
              aria-hidden
            >
              JA
            </div>
            <span className="truncate text-[13px] font-semibold text-white">
              Portfolio — {owner.name}
            </span>
            <span className="hidden truncate text-[12px] text-[#888] sm:inline">
              {owner.role}
            </span>
          </Link>
        </div>

        <nav
          className="adsk-ribbon-nav flex h-10 items-stretch overflow-x-auto border-t border-[#3a3a3a] bg-[var(--adsk-chrome-ribbon)] px-1"
          aria-label="Portfolio navigation"
        >
          {isHome ? (
            homeSections.map((section) => (
              <RibbonLink
                key={section.id}
                id={section.id}
                label={section.label}
                active={activeTab === section.id}
              />
            ))
          ) : (
            <>
              <Link
                to="/#overview"
                className="inline-flex min-h-10 shrink-0 items-center border-b-2 border-transparent px-3 py-2 text-[13px] font-medium text-[#b0b0b0] hover:bg-[#3a3a3a] hover:text-white"
              >
                Overview
              </Link>
              <span className="inline-flex min-h-10 shrink-0 items-center border-b-2 border-[var(--adsk-blue)] bg-[#3d3d3d] px-3 py-2 text-[13px] font-medium text-white">
                Project Detail
              </span>
            </>
          )}
        </nav>
      </header>

      <main id="main-content" className="flex-1 pb-8" tabIndex={-1}>
        {children}
      </main>

      <div
        className="sticky bottom-0 z-40 flex h-6 shrink-0 items-center justify-between bg-[var(--adsk-status-bar)] px-3 text-[11px] text-white"
        role="status"
        aria-live="polite"
      >
        <span>Ready</span>
        <span className="hidden opacity-90 sm:inline">
          {isHome ? 'Portfolio · Navigate' : 'Project case study'}
        </span>
        <span className="tabular-nums opacity-90">CAD & Engineering Automation</span>
      </div>
    </div>
  );
}
