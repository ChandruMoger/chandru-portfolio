import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { profile } from '../data/resumeData';
import { MONO_EASE } from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

type CopyField = 'email' | 'phone' | null;

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<CopyField>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: Exclude<CopyField, null>, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2200);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <section id="contact" className="pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <SpotlightCard
          inverted
          hoverLift={false}
          className="rounded-[2.25rem] border border-zinc-800 bg-zinc-950 p-7 text-zinc-50 shadow-[0_32px_80px_-28px_rgba(9,9,11,0.55)] sm:p-10 md:p-14 dark:border-zinc-800 dark:bg-[#111113]"
        >
          {/* Subtle Monochrome Dot Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_70%_at_80%_20%,black,transparent)]"
          />

          <div className="relative z-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                05 · Contact
              </div>
              <h2 className="mt-3 m-0 font-display text-[clamp(2rem,1.4rem+2.2vw,3.35rem)] leading-[1.06] font-bold tracking-[-0.035em] text-white">
                Let’s build something{' '}
                <span className="font-serif font-normal italic text-zinc-300">enduring</span>{' '}
                together.
              </h2>
              <p className="mt-3 m-0 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Open to discussing senior full-stack, React, Next.js, and Flutter engineering
                opportunities or enterprise architecture collaborations.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-4 md:auto-rows-fr md:grid-cols-3">
              {/* Email Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: MONO_EASE }}
                className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-white/[0.04] p-5 transition-colors hover:border-zinc-600 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-grid size-9 place-items-center rounded-xl bg-white/10 text-white">
                      <Mail size={16} />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', profile.contact.email)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-1 font-mono text-[0.68rem] font-medium text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedField === 'email' ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Check size={12} />
                            Copied
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Copy size={12} />
                            Copy
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                  <div className="mt-4 font-mono text-[0.7rem] tracking-wider text-zinc-400 uppercase">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="mt-1 block break-all font-display text-base font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    {profile.contact.email}
                  </a>
                </div>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  <span>Open mail client</span>
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: MONO_EASE }}
                className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-white/[0.04] p-5 transition-colors hover:border-zinc-600 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-grid size-9 place-items-center rounded-xl bg-white/10 text-white">
                      <Phone size={16} />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', profile.contact.phone)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-1 font-mono text-[0.68rem] font-medium text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedField === 'phone' ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Check size={12} />
                            Copied
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Copy size={12} />
                            Copy
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                  <div className="mt-4 font-mono text-[0.7rem] tracking-wider text-zinc-400 uppercase">
                    Phone
                  </div>
                  <a
                    href={`tel:${profile.contact.phoneRaw}`}
                    className="mt-1 block font-display text-base font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
                <a
                  href={`tel:${profile.contact.phoneRaw}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  <span>Call directly</span>
                  <ArrowUpRight size={13} />
                </a>
              </motion.div>

              {/* LinkedIn Card */}
              <motion.a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: MONO_EASE }}
                className="group/li flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-950 transition-colors hover:bg-zinc-100"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-grid size-9 place-items-center rounded-xl bg-zinc-950 text-white">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-zinc-950 transition-transform duration-300 group-hover/li:translate-x-0.5 group-hover/li:-translate-y-0.5"
                    />
                  </div>
                  <div className="mt-4 font-mono text-[0.7rem] tracking-wider text-zinc-500 uppercase">
                    LinkedIn
                  </div>
                  <div className="mt-1 break-all font-display text-base font-bold text-zinc-950">
                    {profile.contact.linkedinDisplay}
                  </div>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-700">
                  <span>View profile &amp; connect</span>
                </span>
              </motion.a>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
