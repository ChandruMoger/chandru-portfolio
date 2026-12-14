import type { MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile } from '../data/resumeData';
import { MONO_EASE } from '../lib/motion';
import { RevealLine } from './MotionPrimitives';

const CYCLING_WORDS = ['scalable', 'resilient', 'thoughtful'] as const;

const MARQUEE_STACK = [
  'ReactJS',
  'NextJS',
  'TypeScript',
  'Flutter',
  'Node.js',
  'PostgreSQL',
  'StencilJS',
  'Angular',
  'React Native',
  'AWS',
  'Dynatrace',
  'REST APIs',
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 3200);
    return () => window.clearInterval(intervalId);
  }, []);

  // 3D Magnetic Tilt & Specular Glare for Portrait Card
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const springX = useSpring(rawX, { stiffness: 180, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const rotateY = useTransform(springX, [0, 1], [-6, 6]);
  const glareX = useTransform(springX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(springY, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX} ${glareY}, rgba(255,255,255,0.34), transparent 70%)`;

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width);
    rawY.set((event.clientY - rect.top) / rect.height);
  };

  const handlePortraitLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <section id="top" className="relative overflow-x-clip pt-12 pb-10 md:pt-18 md:pb-16">
      {/* Architectural Monochrome Dot Grid Backdrop */}
      <div
        aria-hidden="true"
        className="bg-mono-dots pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_25%,transparent_100%)]"
      />

      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <div className="grid grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left Kinetic Editorial Typography */}
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: MONO_EASE }}
              className="inline-flex items-center gap-2.5 self-start rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-700 shadow-2xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-zinc-950 opacity-50 motion-safe:animate-ping dark:bg-zinc-100" />
                <span className="relative inline-flex size-2 rounded-full bg-zinc-950 dark:bg-zinc-100" />
              </span>
              <span>
                {profile.role} · {profile.currentCompany}
              </span>
            </motion.div>

            <h1 className="m-0 font-display text-[clamp(2.65rem,1.65rem+3.6vw,4.85rem)] leading-[1.02] font-bold tracking-[-0.04em] text-zinc-950 dark:text-zinc-50">
              <RevealLine delay={0.06}>{profile.name}</RevealLine>
              <span className="mt-2.5 block text-[clamp(1.8rem,1.15rem+2.15vw,3.1rem)] leading-[1.12] font-medium tracking-[-0.03em] text-zinc-500 dark:text-zinc-400">
                <RevealLine delay={0.14}>
                  <span className="inline-flex flex-wrap items-baseline gap-x-2.5">
                    <span>Engineering</span>
                    <span className="relative inline-flex h-[1.18em] items-baseline overflow-hidden align-bottom">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={CYCLING_WORDS[wordIndex]}
                          initial={{ y: '100%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          exit={{ y: '-100%', opacity: 0 }}
                          transition={{ duration: 0.42, ease: MONO_EASE }}
                          className="inline-block font-serif font-normal italic text-zinc-950 underline decoration-zinc-300 decoration-1 underline-offset-8 dark:text-zinc-50 dark:decoration-zinc-700"
                        >
                          {CYCLING_WORDS[wordIndex]}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </span>
                </RevealLine>
                <RevealLine delay={0.22}>web &amp; mobile systems.</RevealLine>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: MONO_EASE }}
              className="m-0 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[1.05rem] dark:text-zinc-400"
            >
              {profile.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: MONO_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-zinc-950 px-6.5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_-12px_rgba(9,9,11,0.5)] transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span
                  aria-hidden="true"
                  className="animate-mono-beam pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-zinc-950/15"
                />
                <span className="relative">Explore Selected Work</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6.5 py-3.5 text-sm font-semibold text-zinc-950 transition-colors hover:border-zinc-950 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-100 dark:hover:border-zinc-300 dark:hover:bg-zinc-900"
              >
                <span>Get in Touch</span>
                <ArrowDownRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </motion.a>
            </motion.div>

            {/* Clean Architectural Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: MONO_EASE }}
              className="mt-3 grid grid-cols-3 gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800"
            >
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  {profile.yearsExperience}
                </div>
                <div className="mt-0.5 font-mono text-[0.72rem] text-zinc-500 dark:text-zinc-400">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  05
                </div>
                <div className="mt-0.5 font-mono text-[0.72rem] text-zinc-500 dark:text-zinc-400">
                  Enterprise Systems
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  STAR ’21
                </div>
                <div className="mt-0.5 font-mono text-[0.72rem] text-zinc-500 dark:text-zinc-400">
                  Performer · BT UK
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Interactive Monochrome Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: MONO_EASE }}
            className="col-span-12 [perspective:1100px] lg:col-span-5"
          >
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="group relative mx-auto max-w-sm rounded-[2rem] border border-zinc-200 bg-white p-3 shadow-[0_28px_70px_-28px_rgba(9,9,11,0.2)] transition-shadow duration-500 hover:shadow-[0_34px_80px_-24px_rgba(9,9,11,0.28)] dark:border-zinc-800 dark:bg-[#111113] dark:shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]"
            >
              {/* Cool Silver Monochrome Studio Backdrop + mix-blend-multiply */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] bg-gradient-to-b from-zinc-100 via-zinc-200/90 to-zinc-300/90">
                <img
                  src={profilePhoto}
                  alt={`${profile.name} — ${profile.role}`}
                  width={413}
                  height={531}
                  fetchPriority="high"
                  className="size-full object-cover object-[50%_14%] grayscale-[90%] contrast-[1.08] transition-all duration-700 ease-out mix-blend-multiply group-hover:scale-[1.03] group-hover:grayscale-0"
                />

                {/* Pointer-Reactive Specular Light Glare */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top Corner Index Badge */}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/80 px-2.5 py-1 font-mono text-[0.65rem] font-medium tracking-wider text-zinc-100 uppercase backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
                  <span>UK Onshore · BT</span>
                </div>

                {/* Soft Bottom Vignette */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/65 via-zinc-950/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Minimal Frosted Caption & Direct Actions */}
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-2xl border border-white/50 bg-white/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
                  <div>
                    <div className="font-display text-xs font-bold text-zinc-950">
                      {profile.name}
                    </div>
                    <div className="font-mono text-[0.68rem] text-zinc-600">
                      Senior Software Engineer
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`mailto:${profile.contact.email}`}
                      aria-label="Email Chandrashekhar"
                      className="inline-grid size-7.5 place-items-center rounded-full bg-zinc-100 text-zinc-900 transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      <Mail size={13} />
                    </a>
                    <a
                      href={`tel:${profile.contact.phoneRaw}`}
                      aria-label="Call Chandrashekhar"
                      className="inline-grid size-7.5 place-items-center rounded-full bg-zinc-100 text-zinc-900 transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      <Phone size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Infinite Monochrome Stack Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          aria-label="Core engineering technologies"
          className="relative mt-14 overflow-hidden border-y border-zinc-200/80 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] dark:border-zinc-800/80"
        >
          <div className="animate-mono-marquee flex w-max items-center gap-8">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-8 font-mono text-xs font-medium tracking-widest text-zinc-500 uppercase dark:text-zinc-400"
              >
                <span className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50">
                  {item}
                </span>
                <span className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
