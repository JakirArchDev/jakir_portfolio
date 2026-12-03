import type { ReactNode } from 'react';
import { MessageSquareQuote } from 'lucide-react';
import { SystemDiagram } from '@/components/shared/SystemDiagram';
import type { Project } from '@/content/projects';
import { withBase } from '@/lib/assets';
import { ProjectGallery } from './ProjectGallery';
import { ProjectStatusLabel } from './ProjectStatusLabel';

function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]"
    >
      {children}
    </h2>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="mb-0 max-w-[70ch] text-[14px] leading-relaxed text-[var(--text-dark)]">
      {children}
    </p>
  );
}

/** Full case study: header and metrics, narrative, media, architecture, and implementation notes. */
export function ProjectDetail({ project }: { project: Project }) {
  const hasMedia = Boolean((project.images && project.images.length > 0) || project.comparePair);
  const videoSrc = project.videoSrc ? withBase(project.videoSrc) : undefined;
  const hasVideo = Boolean(videoSrc);

  return (
    <article id={project.id} className="col-span-12 scroll-mt-24">
      {/* 1. Identity + outcomes */}
      <header className="mb-8">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--primary-accent)]">
          {project.category}
        </p>
        {project.status && <ProjectStatusLabel status={project.status} className="mb-2" />}
        <h1 className="mb-2 text-[22px] font-semibold leading-snug text-[var(--text-dark)] md:text-[26px]">
          {project.shortTitle}
        </h1>
        <p className="mb-5 max-w-[70ch] text-[14px] leading-relaxed text-[var(--text-muted)]">
          {project.title}
        </p>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:max-w-xl">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="adsk-metric-tile">
              <div
                className="mb-1 text-[20px] font-semibold text-[var(--primary-accent)] md:text-[22px]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {metric.value}
              </div>
              <div className="text-[11px] leading-snug text-[var(--text-muted)]">{metric.label}</div>
            </div>
          ))}
        </div>
      </header>

      {/* 2. Narrative — one job: understand the story */}
      <section className="mb-8 grid grid-cols-12 gap-4" aria-label="Project narrative">
        {[
          { label: 'Problem', body: project.problem },
          { label: 'Approach', body: project.approach },
          { label: 'Outcome', body: project.outcome },
        ].map((block) => (
          <div
            key={block.label}
            className="col-span-12 border-l-2 border-l-[var(--primary-accent)] bg-[var(--adsk-panel-alt)] p-4 md:col-span-4"
          >
            <SectionHeading>{block.label}</SectionHeading>
            <Prose>{block.body}</Prose>
          </div>
        ))}
      </section>

      {/* 3. Visual evidence */}
      {hasMedia && (
        <section className="mb-8" aria-labelledby={`${project.id}-visual`}>
          <ProjectGallery
            images={project.images ?? []}
            carousel={project.imageCarousel}
            comparePair={project.comparePair}
            headingId={`${project.id}-visual`}
          />
        </section>
      )}

      {/* 4. Demo video */}
      {hasVideo && (
        <section className="mb-8" aria-labelledby={`${project.id}-demo`}>
          <SectionHeading id={`${project.id}-demo`}>Demo Video</SectionHeading>
          <div className="overflow-hidden rounded-[2px] border border-[var(--border-color)] bg-[#1a1a1a]">
            <video className="block h-auto max-h-[560px] w-full" controls preload="metadata" playsInline>
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          {project.videoNarration && (
            <div
              className="mt-3 flex gap-3 rounded-[2px] border border-[var(--border-color)] border-l-2 border-l-[var(--primary-accent)] bg-[var(--adsk-panel-alt)] px-3 py-3"
              role="note"
              aria-label="Demo walkthrough summary"
            >
              <MessageSquareQuote
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-accent)]/80"
                aria-hidden
              />
              <div className="min-w-0">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--primary-accent)]">
                  What you&apos;ll see in this demo
                </p>
                <p className="mb-0 max-w-none text-[14px] font-normal leading-relaxed text-[var(--text-dark)]">
                  {project.videoNarration}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. Architecture + technology */}
      <section className="mb-8 grid grid-cols-12 gap-5" aria-label="Architecture and technology">
        <div className="col-span-12 lg:col-span-7">
          <SectionHeading>System Architecture</SectionHeading>
          <div className="rounded-[2px] border border-[var(--border-color)] bg-[var(--adsk-panel-alt)] p-3 md:p-4">
            <SystemDiagram
              variant="detail"
              nodes={project.diagram.nodes}
              caption={project.diagram.caption}
            />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <SectionHeading>Technology</SectionHeading>
          <p className="mb-0 max-w-none font-mono text-[13px] leading-relaxed text-[var(--text-dark)]">
            {project.technology}
          </p>
        </div>
      </section>

      {/* 6. Considerations + code */}
      <section className="grid grid-cols-12 gap-6" aria-label="Design and implementation">
        <div className={`col-span-12 ${project.codeSnippet ? 'lg:col-span-6' : ''}`}>
          <SectionHeading>Design Considerations</SectionHeading>
          <ul className="space-y-2.5">
            {project.designConsiderations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[14px] leading-relaxed text-[var(--text-dark)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary-accent)]"
                  aria-hidden
                />
                <span className="max-w-none">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.codeSnippet && (
          <div className="col-span-12 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <SectionHeading>Implementation Sample</SectionHeading>
              <span className="rounded-[2px] border border-[var(--border-color)] bg-[var(--adsk-panel-alt)] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-[var(--text-muted)]">
                {project.codeSnippet.language}
              </span>
            </div>
            <div className="overflow-x-auto rounded-[2px] border border-[#333] bg-[#1a1a1a]">
              <pre className="p-4 font-mono text-[12px] leading-relaxed text-[#d4d4d4]">
                <code>
                  {project.codeSnippet.lines.map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="w-6 shrink-0 select-none text-right text-[#666]" aria-hidden>
                        {i + 1}
                      </span>
                      <span className="min-w-0 whitespace-pre">{line || ' '}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
