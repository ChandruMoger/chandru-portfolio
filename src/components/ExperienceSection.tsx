import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { employmentHistory } from '../data/resumeData';
import { MONO_EASE } from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: MONO_EASE }}
          className="mb-10 max-w-2xl"
        >
          <div className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
            03 · Career Journey
          </div>
          <h2 className="mt-2.5 m-0 font-display text-[clamp(2rem,1.35rem+2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-zinc-950 dark:text-zinc-50">
            7+ years shipping{' '}
            <span className="font-serif font-normal italic">enterprise</span> software.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:auto-rows-fr md:grid-cols-3">
          {employmentHistory.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              delay={idx * 0.08}
              className={`flex h-full flex-col rounded-3xl border bg-white p-6 transition-all duration-300 dark:bg-[#111113] ${
                item.current
                  ? 'border-zinc-950 shadow-[0_22px_54px_-28px_rgba(9,9,11,0.28)] dark:border-zinc-200 dark:shadow-[0_22px_54px_-28px_rgba(255,255,255,0.12)]'
                  : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
              }`}
            >
              {item.current && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-zinc-950 dark:bg-zinc-100"
                >
                  <span className="animate-mono-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-zinc-950/80" />
                </div>
              )}

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.7rem] font-semibold ${
                      item.current
                        ? 'bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {item.current && (
                      <span className="relative flex size-1.5" aria-hidden="true">
                        <span className="absolute inline-flex size-full rounded-full bg-white opacity-75 motion-safe:animate-ping dark:bg-zinc-950" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-white dark:bg-zinc-950" />
                      </span>
                    )}
                    {item.period}
                  </span>
                  <span className="inline-grid size-8 place-items-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    <Briefcase size={14} />
                  </span>
                </div>

                <h3 className="mt-5 m-0 font-display text-xl font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
                  {item.company}
                </h3>
                <div className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {item.role}
                </div>
                <div className="mt-0.5 font-mono text-[0.72rem] text-zinc-500 dark:text-zinc-400">
                  {item.location}
                </div>

                <p className="mt-4 m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                <div className="mt-auto pt-5">
                  <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                    <div className="font-mono text-[0.68rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      Key Products
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-200">
                      {item.projects.join(' · ')}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[0.68rem] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
