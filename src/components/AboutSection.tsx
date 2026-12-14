import { Blocks, Globe, Layers, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { executiveHighlights } from '../data/resumeData';

const highlightIcons: LucideIcon[] = [Layers, Globe, Blocks, Wrench];

export default function AboutSection() {
  return (
    <section id="about" className="py-7 md:py-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="mb-1 inline-flex items-center bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 bg-clip-text font-mono text-xs font-semibold tracking-wider text-transparent uppercase dark:from-emerald-300 dark:via-teal-300 dark:to-cyan-300">
              01 / Capabilities
            </span>
            <h2 className="m-0 font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.05rem)] leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
              Engineering focus &amp; strengths
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:auto-rows-fr">
          {executiveHighlights.map((item, idx) => {
            const Icon = highlightIcons[idx % highlightIcons.length];
            return (
              <article
                key={item.title}
                className="relative col-span-12 flex h-full min-w-0 flex-col gap-3.5 overflow-hidden rounded-[1.45rem] border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:border-zinc-400/75 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 md:col-span-6 lg:col-span-3 dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] dark:hover:border-white/25"
              >
                <span
                  className="inline-grid size-9.5 place-items-center rounded-xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 shadow-2xs dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100"
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                <h3 className="m-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
