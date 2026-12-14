import { motion } from 'framer-motion';
import { Award, Code2, Globe, GraduationCap, Layers, ShieldCheck } from 'lucide-react';
import { executiveHighlights, recognitionAndEducation } from '../data/resumeData';
import { MONO_EASE } from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

const highlightIcons = [Code2, Globe, Layers, ShieldCheck];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: MONO_EASE }}
          className="mb-10 max-w-2xl"
        >
          <div className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
            02 · Capabilities &amp; Craft
          </div>
          <h2 className="mt-2.5 m-0 font-display text-[clamp(2rem,1.35rem+2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-zinc-950 dark:text-zinc-50">
            End-to-end engineering from{' '}
            <span className="font-serif font-normal italic">interface</span> to cloud.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {executiveHighlights.map((item, idx) => {
            const Icon = highlightIcons[idx] ?? Code2;
            return (
              <SpotlightCard
                key={item.title}
                delay={idx * 0.06}
                className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-600"
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="inline-grid size-10 place-items-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-950 transition-colors duration-300 group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-zinc-100 dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-950">
                      <Icon size={18} />
                    </span>
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Recognition & Education */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <SpotlightCard
            delay={0.12}
            className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 lg:col-span-7 dark:border-zinc-800 dark:bg-[#111113]"
          >
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="inline-grid size-9 place-items-center rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950">
                  <Award size={16} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Recognition &amp; Highlights
                </span>
              </div>
              <div className="grid flex-1 gap-4 sm:grid-cols-2">
                {recognitionAndEducation.awards.map((award) => (
                  <div
                    key={award.title}
                    className="flex flex-col rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-zinc-600"
                  >
                    <span className="self-start rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                      {award.year}
                    </span>
                    <h3 className="mt-3 m-0 font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                      {award.title}
                    </h3>
                    <p className="mt-1.5 m-0 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {award.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            delay={0.18}
            className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 lg:col-span-5 dark:border-zinc-800 dark:bg-[#111113]"
          >
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="inline-grid size-9 place-items-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                    <GraduationCap size={17} />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                    Education
                  </span>
                </div>
                <h3 className="m-0 font-display text-xl font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
                  {recognitionAndEducation.education.degree}
                </h3>
                <p className="mt-2 m-0 text-sm text-zinc-600 dark:text-zinc-400">
                  {recognitionAndEducation.education.institution}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <span>Visvesvaraya Technological University</span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                  {recognitionAndEducation.education.period}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
