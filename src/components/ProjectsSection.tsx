import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { projects } from '../data/resumeData';
import type { ProjectDomain } from '../types/portfolio';
import { MONO_EASE } from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';
import ProjectMockup from './ProjectMockup';

type ProjectFilterId = 'all' | ProjectDomain;

interface FilterTab {
  id: ProjectFilterId;
  label: string;
}

const filterTabs: FilterTab[] = [
  { id: 'all', label: 'All Work' },
  { id: 'react', label: 'React & Web' },
  { id: 'mobile', label: 'Flutter Mobile' },
  { id: 'backend', label: 'Full Stack' },
  { id: 'systems', label: 'Design Systems' },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.domains.includes(activeFilter));

  const toggleProject = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: MONO_EASE }}
          >
            <div className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
              01 · Selected Work
            </div>
            <h2 className="mt-2.5 m-0 font-display text-[clamp(2rem,1.35rem+2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-zinc-950 dark:text-zinc-50">
              Production products &amp;{' '}
              <span className="font-serif font-normal italic">case studies</span>.
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div
            className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'font-semibold text-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="monoProjectFilter"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-zinc-50"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedIds.includes(project.id);
            const isFeaturedCurrent =
              Boolean(project.current) &&
              (visibleProjects.length % 2 === 1 || visibleProjects.length === 1);

            return (
              <motion.article
                key={project.id}
                layout="position"
                className={`flex ${isFeaturedCurrent ? 'md:col-span-2' : ''}`}
              >
                <SpotlightCard
                  delay={idx * 0.05}
                  className={`flex h-full w-full flex-col rounded-3xl border bg-white p-6 transition-all duration-300 dark:bg-[#111113] ${
                    project.current
                      ? 'border-zinc-950 shadow-[0_24px_60px_-30px_rgba(9,9,11,0.28)] dark:border-zinc-200 dark:shadow-[0_24px_60px_-28px_rgba(255,255,255,0.12)]'
                      : 'border-zinc-200 shadow-[0_14px_38px_-28px_rgba(9,9,11,0.12)] hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600'
                  }`}
                >
                  {/* Animated Monochrome Beam on Current Project */}
                  {project.current && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-zinc-950 dark:bg-zinc-100"
                    >
                      <span className="animate-mono-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-zinc-950/80" />
                    </div>
                  )}

                  <div
                    className={`relative z-10 grid flex-1 gap-6 ${
                      isFeaturedCurrent ? 'lg:grid-cols-12 lg:items-center' : 'grid-cols-1'
                    }`}
                  >
                    <div className={isFeaturedCurrent ? 'lg:col-span-5' : ''}>
                      <ProjectMockup projectId={project.id} />
                    </div>

                    <div
                      className={`flex flex-col ${isFeaturedCurrent ? 'lg:col-span-7' : 'flex-1'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {project.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold tracking-wider text-white uppercase dark:bg-zinc-50 dark:text-zinc-950">
                              <span className="relative flex size-1.5" aria-hidden="true">
                                <span className="absolute inline-flex size-full rounded-full bg-white opacity-75 motion-safe:animate-ping dark:bg-zinc-950" />
                                <span className="relative inline-flex size-1.5 rounded-full bg-white dark:bg-zinc-950" />
                              </span>
                              Current
                            </span>
                          )}
                          <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {project.client} · {project.role}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[0.7rem] font-medium ${
                            project.current
                              ? 'border border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                              : 'border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                          }`}
                        >
                          {project.duration}
                        </span>
                      </div>

                      <h3 className="mt-3 m-0 font-display text-xl font-bold tracking-[-0.02em] text-zinc-950 sm:text-2xl dark:text-zinc-50">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.overview}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[0.7rem] font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-300 dark:hover:text-zinc-50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Accordion Trigger Pinned to Card Bottom */}
                  <div className="relative z-10 mt-auto pt-5">
                    <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`case-study-${project.id}`}
                        className="group/btn flex w-full cursor-pointer items-center justify-between rounded-xl px-2 py-1.5 text-left text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
                      >
                        <span>{isExpanded ? 'Hide Case Study' : 'Inspect Case Study'}</span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: MONO_EASE }}
                          className="inline-grid size-7 place-items-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors group-hover/btn:border-zinc-950 group-hover/btn:bg-zinc-950 group-hover/btn:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:group-hover/btn:border-zinc-100 dark:group-hover/btn:bg-zinc-100 dark:group-hover/btn:text-zinc-950"
                        >
                          <ChevronDown size={15} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={`case-study-${project.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: MONO_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                              <div className="font-mono text-[0.7rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                                Impact Highlight
                              </div>
                              <p className="mt-1 m-0 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                                {project.impact}
                              </p>

                              <div className="mt-4 font-mono text-[0.7rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                                Key Contributions
                              </div>
                              <ul className="mt-2 m-0 list-none space-y-2 p-0">
                                {project.responsibilities.map((item, rIdx) => (
                                  <motion.li
                                    key={item}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.25, delay: rIdx * 0.04 }}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                                  >
                                    <span
                                      className="mt-2 size-1.5 shrink-0 rounded-full bg-zinc-950 dark:bg-zinc-200"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
