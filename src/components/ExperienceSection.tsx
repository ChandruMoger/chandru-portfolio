import { Building2 } from 'lucide-react';
import { employmentHistory } from '../data/resumeData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-7 md:py-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="mb-1 inline-flex items-center font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              04 / Employment Snapshot
            </span>
            <h2 className="m-0 font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.05rem)] leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
              Career track
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:auto-rows-fr">
          {employmentHistory.map((item) => (
            <article
              key={item.id}
              className={`relative col-span-12 flex h-full min-w-0 flex-col gap-3.5 overflow-hidden rounded-[1.45rem] border p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 md:col-span-6 lg:col-span-4 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] ${
                item.current
                  ? 'border-zinc-400/90 bg-gradient-to-br from-white via-zinc-50 to-slate-100/90 dark:border-white/25 dark:from-zinc-900 dark:via-zinc-900 dark:to-slate-900'
                  : 'border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 hover:border-zinc-400/75 dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:hover:border-white/25'
              }`}
            >
              {item.current && (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-950 dark:from-white dark:via-zinc-400 dark:to-white"
                  aria-hidden="true"
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-grid size-9.5 place-items-center rounded-xl ${
                    item.current
                      ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                      : 'border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100'
                  }`}
                  aria-hidden="true"
                >
                  <Building2 size={18} />
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold ${
                    item.current
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-zinc-100/80 text-zinc-600 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300'
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <div>
                <div className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  {item.company}
                </div>
                <h3 className="mt-0.5 mb-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-1 mb-0 text-sm text-zinc-500 dark:text-zinc-400">
                  {item.location}
                </p>
              </div>

              <p className="m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.summary}
              </p>

              <div className="mt-auto flex flex-col gap-3 border-t border-zinc-200/80 pt-3.5 dark:border-white/10">
                <div className="text-[0.82rem] text-zinc-500 dark:text-zinc-400">
                  Key Deliverables:{' '}
                  <strong className="font-semibold text-zinc-950 dark:text-white">
                    {item.projects.join(', ')}
                  </strong>
                </div>
                <ul
                  className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                  aria-label={`Technologies used at ${item.company}`}
                >
                  {item.tech.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center rounded-[0.65rem] border border-zinc-200/90 bg-zinc-100/75 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-white/10 dark:bg-white/6 dark:text-zinc-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
