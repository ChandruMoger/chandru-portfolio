import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile, recognitionAndEducation } from '../data/resumeData';

const featuredStack = [
  'ReactJS',
  'NextJS',
  'Node.js',
  'Flutter',
  'Angular',
  'TypeScript',
  'PostgreSQL',
  'MongoDB',
  'StencilJS',
  'AWS',
  'Dynatrace',
];

const slateTile =
  'relative flex min-w-0 flex-col gap-3.5 overflow-hidden rounded-[1.45rem] border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:border-zinc-400/75 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] dark:hover:border-white/25';

const iconBadge =
  'inline-grid size-9.5 place-items-center rounded-xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 shadow-2xs dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100';

export default function Hero() {
  const starAward = recognitionAndEducation.awards[0];
  const onshoreAward = recognitionAndEducation.awards[1];

  return (
    <section id="top" className="pt-6 pb-8 md:pb-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="grid grid-cols-12 gap-4">
          {/* Primary Identity Bento Tile */}
          <article
            className={`${slateTile} col-span-12 justify-between gap-5 p-6 sm:p-8 lg:col-span-8 lg:row-span-2`}
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-gradient-to-br from-zinc-300/25 via-slate-200/15 to-transparent blur-3xl dark:from-white/10 dark:via-zinc-500/8 dark:to-transparent"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center gap-5 sm:gap-6">
              <div className="relative aspect-[4/5] w-25 shrink-0 rounded-[1.2rem] bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-900 p-[2px] shadow-[0_10px_26px_-12px_rgba(9,9,11,0.35)] dark:from-zinc-300 dark:via-zinc-600 dark:to-zinc-800">
                <img
                  src={profilePhoto}
                  alt={`${profile.name} — ${profile.role}`}
                  width={413}
                  height={531}
                  fetchPriority="high"
                  className="size-full rounded-[1.06rem] bg-white object-cover object-[50%_15%]"
                />
                <span
                  className="absolute -right-1 -bottom-1 size-4 rounded-full border-2 border-white bg-emerald-500 dark:border-zinc-900 dark:bg-emerald-400"
                  title="Senior Software Engineer @ BT"
                />
              </div>

              <div className="flex min-w-0 flex-[1_1_18rem] flex-col gap-3">
                <div className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-700 dark:border-white/12 dark:bg-white/6 dark:text-zinc-300">
                  <span className="size-2 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
                  <span>
                    {profile.role} @ {profile.currentCompany}
                  </span>
                </div>

                <h1 className="m-0 font-display text-[clamp(2rem,1.35rem+2.4vw,3.35rem)] leading-[1.08] font-bold tracking-tight">
                  <span className="bg-gradient-to-b from-zinc-950 via-zinc-800 to-zinc-600 bg-clip-text text-transparent dark:from-white dark:via-zinc-100 dark:to-zinc-400">
                    {profile.name}
                  </span>
                  <br />
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Full-Stack &amp; Mobile Engineer.
                  </span>
                </h1>
              </div>
            </div>

            <p className="relative m-0 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.subheadline}
            </p>

            <div className="relative flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-zinc-800 to-zinc-950 px-5.5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(9,9,11,0.55)] transition-all hover:from-zinc-700 hover:to-zinc-900 motion-safe:hover:-translate-y-0.5 dark:from-white dark:to-zinc-200 dark:text-zinc-950 dark:shadow-[0_10px_24px_-10px_rgba(255,255,255,0.25)] dark:hover:from-zinc-50 dark:hover:to-zinc-300"
              >
                <span>Explore Selected Work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300/90 bg-gradient-to-b from-white to-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-all hover:border-zinc-500 dark:border-white/15 dark:from-zinc-800/80 dark:to-zinc-900/80 dark:text-zinc-100 dark:hover:border-white/35"
              >
                <span>Contact Details</span>
              </a>
            </div>

            <div className="relative flex flex-wrap gap-x-5 gap-y-2 border-t border-zinc-200/80 pt-4 font-mono text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Mail size={14} aria-hidden="true" />
                <span>{profile.contact.email}</span>
              </a>
              <a
                href={`tel:${profile.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{profile.contact.phone}</span>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </article>

          {/* Experience Big Metric Tile — Brushed Obsidian / Titanium */}
          <article className="relative col-span-12 flex min-w-0 flex-col justify-between gap-3.5 overflow-hidden rounded-[1.45rem] border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-slate-800 p-5.5 text-white shadow-[0_14px_34px_-14px_rgba(9,9,11,0.5)] transition-all duration-200 hover:border-zinc-600 motion-safe:hover:-translate-y-0.5 md:col-span-6 lg:col-span-4 dark:border-white/15 dark:from-zinc-800 dark:via-zinc-900 dark:to-black">
            <div
              className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <span className="relative font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Experience
            </span>
            <div className="relative">
              <div className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text font-display text-[clamp(3rem,2.4rem+2vw,4.25rem)] leading-none font-bold tracking-tighter text-transparent">
                {profile.yearsExperience}
              </div>
              <p className="mt-2 mb-0 text-sm text-zinc-300">
                Years shipping enterprise web, mobile &amp; backend platforms for BT, PwC &amp;
                Condé Nast.
              </p>
            </div>
          </article>

          {/* Recognition Tile */}
          <article
            className={`${slateTile} col-span-12 justify-between bg-gradient-to-br from-white via-zinc-50 to-slate-100/90 md:col-span-6 lg:col-span-4 dark:from-zinc-900 dark:via-zinc-900 dark:to-slate-900/90`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={iconBadge} aria-hidden="true">
                <Award size={19} />
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-zinc-700 dark:border-white/12 dark:bg-white/8 dark:text-zinc-200">
                {starAward.year}
              </span>
            </div>
            <div>
              <h2 className="m-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                {starAward.title}
              </h2>
              <p className="mt-1 mb-0 text-sm text-zinc-600 dark:text-zinc-400">
                {onshoreAward.title} — travelling onshore to work with BT UK.
              </p>
            </div>
          </article>

          {/* Current Role Spotlight Tile */}
          <article className={`${slateTile} col-span-12 md:col-span-6 lg:col-span-4`}>
            <div className="flex items-center justify-between gap-3">
              <span className={iconBadge} aria-hidden="true">
                <Briefcase size={18} />
              </span>
              <span className="inline-flex items-center rounded-full bg-zinc-900 px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-white dark:bg-white dark:text-zinc-950">
                {profile.currentPeriod}
              </span>
            </div>
            <div>
              <span className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Current Role
              </span>
              <h2 className="mt-0.5 mb-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                EE · British Telecom
              </h2>
              <p className="mt-1 mb-0 text-sm text-zinc-600 dark:text-zinc-400">
                Building UK’s No. 1 5G/4G &amp; broadband customer journeys across React, Next.js,
                Flutter, Node.js, and Dynatrace.
              </p>
            </div>
          </article>

          {/* Education Tile */}
          <article className={`${slateTile} col-span-12 md:col-span-6 lg:col-span-4`}>
            <div className="flex items-center justify-between gap-3">
              <span className={iconBadge} aria-hidden="true">
                <GraduationCap size={18} />
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300">
                {recognitionAndEducation.education.period}
              </span>
            </div>
            <div>
              <span className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Education
              </span>
              <h2 className="mt-0.5 mb-0 font-display text-lg leading-snug font-semibold text-zinc-950 dark:text-white">
                {recognitionAndEducation.education.degree}
              </h2>
              <p className="mt-1 mb-0 text-sm text-zinc-600 dark:text-zinc-400">
                {recognitionAndEducation.education.institution}
              </p>
            </div>
          </article>

          {/* Core Stack Pill Tile */}
          <article className={`${slateTile} col-span-12 lg:col-span-4`}>
            <div className="flex items-center justify-between gap-3">
              <span className={iconBadge} aria-hidden="true">
                <Cpu size={18} />
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300">
                Core Stack
              </span>
            </div>
            <ul
              className="m-0 flex list-none flex-wrap gap-1.5 p-0"
              aria-label="Core engineering technologies"
            >
              {featuredStack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center rounded-[0.65rem] border border-zinc-200/90 bg-zinc-100/75 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-white/10 dark:bg-white/6 dark:text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
