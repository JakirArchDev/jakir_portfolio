import { processContent } from '@/content/home';

/** Delivery process, one card per step. */
export function ProcessSection() {
  const { title, intro, steps } = processContent;

  return (
    <section id="process" aria-labelledby="process-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="process-heading">
            {title}
          </div>
          <div className="p-5">
            <p>{intro}</p>
          </div>
        </div>

        <ol className="grid grid-cols-12 gap-3">
          {steps.map((item) => (
            <li key={item.step} className="col-span-12 adsk-panel md:col-span-6 lg:col-span-4">
              <div className="p-4">
                <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--primary-accent)]">
                  Step {item.step}
                </span>
                <h3 className="mb-2 text-[15px]">{item.title}</h3>
                <p className="max-w-none text-[14px] leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
