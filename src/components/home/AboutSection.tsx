import { aboutContent } from '@/content/home';

/** Why hire: reasons and a closing statement. */
export function AboutSection() {
  const { title, intro, reasons, closing } = aboutContent;

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="about-heading">
            {title}
          </div>
          <div className="p-5">
            <p>{intro}</p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-12 gap-3">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="col-span-12 bg-[var(--adsk-panel-alt)] md:col-span-6 adsk-panel"
            >
              <div className="p-4">
                <h3 className="mb-2 text-[15px]">{item.title}</h3>
                <p className="max-w-none text-[14px] leading-relaxed text-[var(--text-dark)]">
                  {item.statement}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="adsk-panel p-5 md:p-6">
          <p className="mx-auto mb-0 max-w-3xl text-center text-[14px] leading-relaxed text-[var(--text-dark)]">
            {closing}
          </p>
        </div>
      </div>
    </section>
  );
}
