import { useState } from 'react';
import { Cloud, Code2, Database, Palette, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillCategories } from '../data/resumeData';
import type { SkillCategoryId } from '../types/portfolio';

type SkillFilter = 'all' | SkillCategoryId;

const categoryIcons: Record<SkillCategoryId, LucideIcon> = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Database,
  'state-ui': Palette,
  'cloud-tools': Cloud,
};

function getSkillSpanClass(index: number, total: number): string {
  if (total === 1) return 'col-span-12';
  if (total === 5) {
    if (index === 0) return 'col-span-12 md:col-span-6 lg:col-span-7';
    if (index === 1) return 'col-span-12 md:col-span-6 lg:col-span-5';
    return 'col-span-12 md:col-span-6 lg:col-span-4';
  }
  return 'col-span-12 md:col-span-6 lg:col-span-4';
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-7 md:py-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:justify-between">
          <div>
            <span className="mb-1 inline-flex items-center font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              03 / Technical Skills
            </span>
            <h2 className="m-0 font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.05rem)] leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
              Stack &amp; tooling matrix
            </h2>
          </div>

          <div
            className="no-scrollbar flex max-w-full flex-nowrap gap-1 overflow-x-auto overscroll-x-contain rounded-full border border-zinc-200 bg-white/90 p-1 backdrop-blur-md md:flex-wrap md:overflow-visible dark:border-white/12 dark:bg-zinc-900/80"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.82rem] transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 font-semibold text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                  : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {skillCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.82rem] transition-all ${
                    isActive
                      ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 font-semibold text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                      : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:auto-rows-fr">
          {visibleCategories.map((cat, index) => {
            const Icon = categoryIcons[cat.id];
            const spanClass = getSkillSpanClass(index, visibleCategories.length);
            return (
              <article
                key={cat.id}
                className={`relative flex h-full min-w-0 flex-col gap-3.5 overflow-hidden rounded-[1.45rem] border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:border-zinc-400/75 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] dark:hover:border-white/25 ${spanClass}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-grid size-9.5 place-items-center rounded-xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 shadow-2xs dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100"
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </span>
                  <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300">
                    {cat.skills.length} skills
                  </span>
                </div>

                <div>
                  <h3 className="m-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                    {cat.label}
                  </h3>
                  <p className="mt-1 mb-0 text-sm text-zinc-600 dark:text-zinc-400">
                    {cat.summary}
                  </p>
                </div>

                <ul
                  className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                  aria-label={`${cat.label} skills`}
                >
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center rounded-[0.65rem] border border-zinc-200/90 bg-zinc-100/75 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-white/10 dark:bg-white/6 dark:text-zinc-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
