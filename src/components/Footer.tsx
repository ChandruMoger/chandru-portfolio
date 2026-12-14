import { profile } from '../data/resumeData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex w-[min(100%-1.5rem,72rem)] flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
        <div className="font-mono">
          © {CURRENT_YEAR} {profile.name} · {profile.role}
        </div>
        <div className="flex items-center gap-5 font-mono">
          <a
            href="#top"
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
