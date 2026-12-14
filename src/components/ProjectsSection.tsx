import { useState } from 'react';
import { Briefcase, CheckCircle2, ChevronDown } from 'lucide-react';
import { projects } from '../data/resumeData';
import type { ProjectDomain } from '../types/portfolio';

type ProjectFilterId = 'all' | ProjectDomain;

interface ProjectFilterOption {
  id: ProjectFilterId;
  label: string;
}

const projectFilters: ProjectFilterOption[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'react', label: 'React & Next.js' },
  { id: 'mobile', label: 'Flutter' },
  { id: 'backend', label: 'Node & SQL' },
  { id: 'systems', label: 'Stencil / Angular' },
];

function getProjectSpanClass(index: number, total: number): string {
  if (total === 1) return 'col-span-12';
  if (total === 2) return 'col-span-12 md:col-span-6 lg:col-span-6';
  if (total === 5) {
    if (index === 0) return 'col-span-12 lg:col-span-7';
    if (index === 1) return 'col-span-12 md:col-span-6 lg:col-span-5';
    return 'col-span-12 md:col-span-6 lg:col-span-4';
  }
  return 'col-span-12 md:col-span-6 lg:col-span-4';
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.domains.includes(activeFilter));

  const handleToggleProject = (projectId: string) => {
    setExpandedProjectId((current) => (current === projectId ? null : projectId));
  };

  return (
    <section id="projects" className="py-7 md:py-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:justify-between">
          <div>
            <span className="mb-1 inline-flex items-center font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              02 / Selected Work
            </span>
            <h2 className="m-0 font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.05rem)] leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
              Enterprise products &amp; platforms
            </h2>
          </div>

          <div
            className="no-scrollbar flex max-w-full flex-nowrap gap-1 overflow-x-auto overscroll-x-contain rounded-full border border-zinc-200 bg-white/90 p-1 backdrop-blur-md md:flex-wrap md:overflow-visible dark:border-white/12 dark:bg-zinc-900/80"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.82rem] transition-all ${
                    isActive
                      ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 font-semibold text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                      : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setExpandedProjectId(null);
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-12 items-stretch gap-4">
          {visibleProjects.map((project, index) => {
            const isCurrent = Boolean(project.current);
            const isExpanded = expandedProjectId === project.id;
            const spanClass = getProjectSpanClass(index, visibleProjects.length);
            const panelId = `project-case-study-${project.id}`;

            return (
              <article
                key={project.id}
                className={`relative flex h-full min-w-0 flex-col gap-4 overflow-hidden rounded-[1.45rem] border p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] ${spanClass} ${
                  isExpanded
                    ? 'border-zinc-500 dark:border-white/35'
                    : isCurrent
                      ? 'border-zinc-400/90 dark:border-white/25'
                      : 'border-zinc-200/90 hover:border-zinc-400/75 dark:border-white/10 dark:hover:border-white/25'
                } ${
                  isCurrent
                    ? 'bg-gradient-to-br from-white via-zinc-50 to-slate-100/90 dark:from-zinc-900 dark:via-zinc-900 dark:to-slate-900'
                    : 'bg-gradient-to-b from-white to-zinc-50/70 dark:from-zinc-900/90 dark:to-zinc-950/90'
                }`}
              >
                {isCurrent && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-950 dark:from-white dark:via-zinc-400 dark:to-white"
                    aria-hidden="true"
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold ${
                      isCurrent
                        ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                        : 'border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    <Briefcase size={12} aria-hidden="true" />
                    {project.client}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold ${
                      isCurrent
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                        : 'border border-zinc-200 bg-zinc-100/80 font-medium text-zinc-600 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300'
                    }`}
                  >
                    {project.duration}
                  </span>
                </div>

                <div>
                  <h3 className="m-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                  <div className="mt-1 font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                    {project.role}
                  </div>
                </div>

                <p className="m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.overview}
                </p>

                <p className="m-0 rounded-xl border border-zinc-200/90 border-l-2 border-l-zinc-900 bg-zinc-100/70 px-3.5 py-2.5 text-[0.84rem] text-zinc-900 dark:border-white/10 dark:border-l-zinc-200 dark:bg-white/5 dark:text-zinc-100">
                  {project.impact}
                </p>

                <div className="mt-auto flex flex-col gap-3.5 border-t border-zinc-200/80 pt-3.5 dark:border-white/10">
                  <ul
                    className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                    aria-label={`${project.shortTitle} technical stack`}
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center rounded-[0.65rem] border border-zinc-200/90 bg-zinc-100/75 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-white/10 dark:bg-white/6 dark:text-zinc-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`inline-flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-[0.84rem] font-semibold transition-all ${
                      isExpanded
                        ? 'border-transparent bg-gradient-to-b from-zinc-800 to-zinc-950 text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                        : 'border-zinc-200 bg-gradient-to-b from-white to-zinc-100/80 text-zinc-900 hover:border-zinc-400 dark:border-white/12 dark:from-zinc-800/80 dark:to-zinc-900/80 dark:text-zinc-100 dark:hover:border-white/30'
                    }`}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => handleToggleProject(project.id)}
                  >
                    <span>{isExpanded ? 'Hide Case Study' : 'Inspect Case Study'}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 motion-safe:transition-transform motion-safe:duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="flex flex-col gap-2.5 border-t border-dashed border-zinc-300 pt-3.5 dark:border-white/15">
                        <h4 className="m-0 font-mono text-[0.72rem] font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-200">
                          Key Responsibilities
                        </h4>
                        <ul className="m-0 grid list-none gap-2 p-0">
                          {project.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[0.87rem] text-zinc-600 dark:text-zinc-300"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-zinc-900 dark:text-zinc-200"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
