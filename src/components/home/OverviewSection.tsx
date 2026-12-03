import { ArrowRight } from 'lucide-react';
import { overviewContent } from '@/content/home';
import { owner } from '@/content/site';

/** Hero: identity, one-line pitch, and the primary calls to action. */
export function OverviewSection() {
  const { panelTitle, intro, primaryCta, secondaryCta } = overviewContent;

  return (
    <section id="overview" aria-labelledby="hero-heading">
      <div className="adsk-section-shell !pt-6 md:!pt-8">
        <div className="adsk-panel overflow-hidden">
          <div className="adsk-panel-header">{panelTitle}</div>
          <div className="relative p-5 md:p-8">
            <div
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[linear-gradient(135deg,transparent_0%,rgb(6_150_215_/_0.06)_100%)] lg:block"
              aria-hidden
            />
            <div className="relative max-w-3xl">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--primary-accent)]">
                {owner.role}
              </p>
              <h1 id="hero-heading" className="mb-2">
                {owner.name}
              </h1>
              <p className="mb-4 text-[14px] font-medium text-[var(--text-dark)]">
                {owner.specializations.join('  |  ')}
              </p>
              <p className="mb-5 max-w-2xl border-l-2 border-l-[var(--primary-accent)] pl-3 text-[15px] leading-relaxed text-[var(--text-muted)]">
                {intro}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={primaryCta.href} className="adsk-btn-primary">
                  {primaryCta.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </a>
                <a href={secondaryCta.href} className="adsk-btn-secondary">
                  {secondaryCta.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
