import { ArrowUp } from 'lucide-react';
import { profile } from '../data/resumeData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="pt-7 pb-11">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[1.45rem] border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 px-5.5 py-4.5 text-[0.85rem] text-zinc-500 backdrop-blur-md dark:border-white/10 dark:from-zinc-900/90 dark:to-zinc-950/90 dark:text-zinc-400">
          <div>
            © {CURRENT_YEAR} {profile.name} · React, TypeScript &amp; Tailwind CSS
          </div>
          <div className="flex flex-wrap items-center gap-4.5">
            <a
              href={`mailto:${profile.contact.email}`}
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Email
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
