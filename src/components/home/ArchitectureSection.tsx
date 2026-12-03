import { SystemDiagram } from '@/components/shared/SystemDiagram';
import { architectureContent } from '@/content/home';

/** How the tools connect: overview diagram, integration layers, and an example workflow. */
export function ArchitectureSection() {
  const { title, intro, diagram, layers, workflow } = architectureContent;

  return (
    <section id="architecture" aria-labelledby="architecture-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="architecture-heading">
            {title}
          </div>
          <div className="p-5">
            <p>{intro}</p>
          </div>
        </div>

        <div className="adsk-panel mb-5 p-4 bg-[var(--adsk-panel-alt)]">
          <SystemDiagram nodes={diagram.nodes} caption={diagram.caption} />
        </div>

        <div className="mb-5 grid grid-cols-12 gap-3">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="col-span-12 border-l-2 border-l-[var(--primary-accent)] md:col-span-6 adsk-panel"
            >
              <div className="p-4">
                <h3 className="mb-2 text-[15px]">{layer.title}</h3>
                <p className="max-w-none text-[14px] leading-relaxed text-[var(--text-muted)]">
                  {layer.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="adsk-panel">
          <div className="adsk-panel-header">{workflow.title}</div>
          <ol className="space-y-3 p-4">
            {workflow.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-[var(--text-dark)]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[var(--primary-accent)] text-[11px] font-semibold text-white">
                  {i + 1}
                </span>
                <span className="max-w-none pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
