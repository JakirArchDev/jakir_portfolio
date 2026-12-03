import { Link } from 'react-router';
import { problemSolvingCases, problemSolvingContent } from '@/content/problemSolving';
import { projects } from '@/content/projects';

/** Real errors found in the owner's own tools and how they were resolved. Hidden until a case exists. */
export function ProblemSolvingSection() {
  if (problemSolvingCases.length === 0) return null;

  return (
    <section id="problem-solving" aria-labelledby="problem-solving-heading">
      <div className="adsk-section-shell">
        <div className="adsk-section-intro adsk-panel">
          <div className="adsk-panel-header" id="problem-solving-heading">
            {problemSolvingContent.title}
          </div>
          <div className="p-5">
            <p>{problemSolvingContent.intro}</p>
          </div>
        </div>

        <div className="space-y-5">
          {problemSolvingCases.map((item) => {
            const project = projects.find((p) => p.id === item.projectId);
            const steps = [
              ['Incorrect output', item.incorrectOutput],
              ['How it was identified', item.howIdentified],
              ['Root cause', item.rootCause],
              ['Correction', item.correction],
              ['Independent verification', item.verification],
              ['Regression tests', item.regressionTests],
              ['Evidence', item.evidence],
            ].filter((step): step is [string, string] => Boolean(step[1]));

            return (
              <article key={item.title} className="adsk-panel p-5 md:p-6">
                <h3 className="mb-1 text-[17px]">{item.title}</h3>
                {project && (
                  <p className="mb-4 text-[13px] text-[var(--text-muted)]">
                    From{' '}
                    <Link to={`/projects/${project.id}`} className="font-medium text-[var(--adsk-blue-active)] underline">
                      {project.shortTitle}
                    </Link>
                  </p>
                )}
                <dl className="grid grid-cols-12 gap-x-5 gap-y-4">
                  {steps.map(([label, text]) => (
                    <div key={label} className="col-span-12 md:col-span-6 lg:col-span-4">
                      <dt className="mb-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        {label}
                      </dt>
                      <dd className="m-0 text-[14px] leading-relaxed text-[var(--text-dark)]">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
