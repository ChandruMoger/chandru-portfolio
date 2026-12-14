import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/resumeData';
import type { SkillCategoryId } from '../types/portfolio';
import { MONO_EASE } from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

type SkillFilterId = 'all' | SkillCategoryId;

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilterId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: MONO_EASE }}
          >
            <div className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
              04 · Technical Stack
            </div>
            <h2 className="mt-2.5 m-0 font-display text-[clamp(2rem,1.35rem+2vw,3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-zinc-950 dark:text-zinc-50">
              Tools &amp; <span className="font-serif font-normal italic">technologies</span>.
            </h2>
          </motion.div>

          {/* Horizontally scrollable category header ONLY on small screens */}
          <div
            className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'font-semibold text-white dark:text-zinc-950'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="monoSkillFilter"
                  transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-zinc-50"
                />
              )}
              All Categories
            </button>
            {skillCategories.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'font-semibold text-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="monoSkillFilter"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-zinc-50"
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid — stacked vertically, equal heights per row */}
        <motion.div
          layout
          className={`grid grid-cols-1 items-stretch gap-5 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:auto-rows-fr md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.div key={category.id} layout="position" className="flex">
              <SpotlightCard
                delay={idx * 0.05}
                className="flex h-full w-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-600"
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="m-0 font-display text-lg font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
                        {category.label}
                      </h3>
                      <p className="mt-1 m-0 text-sm text-zinc-600 dark:text-zinc-400">
                        {category.summary}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
