import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile } from '../data/resumeData';
import type { SectionId, Theme } from '../types/portfolio';

interface NavItem {
  id: SectionId;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'about', label: 'Capabilities' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Career' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: SectionId | '';
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenHover = () => {
    clearCloseTimer();
    setMobileOpen(true);
  };

  const handleLeaveHover = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setMobileOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    clearCloseTimer();
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none sticky top-3.5 z-40 py-1">
      <div className="mx-auto w-[min(100%-1.75rem,76rem)]">
        <div
          ref={dockRef}
          className="relative mx-auto w-[min(100%,24rem)] lg:w-fit"
          onMouseLeave={handleLeaveHover}
        >
          <nav
            className="pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border border-zinc-900/10 bg-white/85 py-1.5 pr-2 pl-2.5 shadow-[0_12px_32px_-14px_rgba(9,9,11,0.16)] backdrop-blur-xl dark:border-white/12 dark:bg-zinc-900/80 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-12px_rgba(0,0,0,0.8)]"
            aria-label="Primary navigation"
          >
            <a
              href="#top"
              className="inline-flex items-center gap-2 pr-2 font-display text-[0.92rem] font-bold text-zinc-950 dark:text-white"
              onClick={handleNavClick}
            >
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-zinc-300 to-zinc-700 p-[1.5px] dark:from-zinc-300 dark:to-zinc-600">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  width={32}
                  height={32}
                  className="size-full rounded-full bg-white object-cover object-[50%_18%]"
                />
              </span>
              <span>{profile.name}</span>
            </a>

            <ul className="m-0 hidden list-none items-center gap-1 p-0 lg:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[0.86rem] transition-all ${
                        isActive
                          ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 font-semibold text-white shadow-xs dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                          : 'font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-white'
                      }`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="inline-grid size-8.5 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 transition-all hover:border-zinc-400 dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100 dark:hover:border-white/30"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                type="button"
                className="inline-grid size-8.5 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-gradient-to-b from-white to-zinc-100 text-zinc-900 transition-all hover:border-zinc-400 lg:hidden dark:border-white/12 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100 dark:hover:border-white/30"
                onMouseEnter={handleOpenHover}
                onFocus={handleOpenHover}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-dock-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </nav>

          {mobileOpen && (
            <div
              id="mobile-dock-drawer"
              className="pointer-events-auto absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 rounded-[1.4rem] border border-zinc-200 bg-white p-2 shadow-[0_18px_40px_-14px_rgba(9,9,11,0.2)] before:absolute before:-top-2.5 before:inset-x-0 before:h-2.5 before:content-[''] motion-safe:animate-dropdown-enter lg:hidden dark:border-white/15 dark:bg-zinc-900 dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.85)]"
              role="menu"
              onMouseEnter={handleOpenHover}
            >
              <ul className="m-0 grid list-none gap-1 p-0">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id} role="none">
                      <a
                        href={`#${item.id}`}
                        role="menuitem"
                        className={`block rounded-xl px-3.5 py-2.5 text-[0.92rem] font-medium transition-all ${
                          isActive
                            ? 'bg-gradient-to-b from-zinc-800 to-zinc-950 font-semibold text-white dark:from-white dark:to-zinc-200 dark:text-zinc-950'
                            : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/8 dark:hover:text-white'
                        }`}
                        onClick={handleNavClick}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
