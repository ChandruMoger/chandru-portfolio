import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import { profile } from '../data/resumeData';

type CopyableField = 'email' | 'phone';

const contactTileClass =
  'relative col-span-12 flex h-full min-w-0 items-center justify-between gap-3.5 overflow-hidden rounded-[1.45rem] border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 p-5.5 shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_28px_-16px_rgba(9,9,11,0.1)] backdrop-blur-md transition-all duration-200 hover:border-zinc-400/75 hover:shadow-[0_16px_34px_-16px_rgba(9,9,11,0.16)] motion-safe:hover:-translate-y-0.5 dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_38px_-18px_rgba(0,0,0,0.8)] dark:hover:border-white/25';

const contactIconClass =
  'inline-grid size-9.5 shrink-0 place-items-center rounded-xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 shadow-2xs dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<CopyableField | null>(null);

  const handleCopy = async (value: string, fieldName: CopyableField) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldName);
      window.setTimeout(() => {
        setCopiedField((current) => (current === fieldName ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="py-7 md:py-10">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="mb-1 inline-flex items-center font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              05 / Contact
            </span>
            <h2 className="m-0 font-display text-[clamp(1.45rem,1.15rem+1.2vw,2.05rem)] leading-tight font-bold tracking-tight text-zinc-950 dark:text-white">
              Direct channels
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:auto-rows-fr">
          <article className={`${contactTileClass} md:col-span-6 lg:col-span-4`}>
            <div className="flex min-w-0 items-center gap-3.5">
              <span className={contactIconClass} aria-hidden="true">
                <Mail size={18} />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Email
                </div>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="block break-words text-[0.94rem] font-semibold text-zinc-950 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                >
                  {profile.contact.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              className="inline-grid size-8.5 shrink-0 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 transition-all hover:border-zinc-400 dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100 dark:hover:border-white/30"
              onClick={() => handleCopy(profile.contact.email, 'email')}
              aria-label="Copy email address"
              title="Copy email"
            >
              {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </article>

          <article className={`${contactTileClass} md:col-span-6 lg:col-span-4`}>
            <div className="flex min-w-0 items-center gap-3.5">
              <span className={contactIconClass} aria-hidden="true">
                <Phone size={18} />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Phone
                </div>
                <a
                  href={`tel:${profile.contact.phoneRaw}`}
                  className="block break-words text-[0.94rem] font-semibold text-zinc-950 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                >
                  {profile.contact.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              className="inline-grid size-8.5 shrink-0 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 transition-all hover:border-zinc-400 dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100 dark:hover:border-white/30"
              onClick={() => handleCopy(profile.contact.phoneRaw, 'phone')}
              aria-label="Copy phone number"
              title="Copy phone number"
            >
              {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </article>

          <article className={`${contactTileClass} lg:col-span-4`}>
            <div className="flex min-w-0 items-center gap-3.5">
              <span className={contactIconClass} aria-hidden="true">
                <ExternalLink size={18} />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[0.74rem] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  LinkedIn
                </div>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block break-words text-[0.94rem] font-semibold text-zinc-950 transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                >
                  {profile.contact.linkedinDisplay}
                </a>
              </div>
            </div>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-gradient-to-b from-zinc-800 to-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:from-zinc-700 hover:to-zinc-900 dark:from-white dark:to-zinc-200 dark:text-zinc-950 dark:hover:from-zinc-50 dark:hover:to-zinc-300"
            >
              Open
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
