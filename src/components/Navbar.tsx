import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile } from '../data/resumeData';
import { MONO_EASE } from '../lib/motion';
import type { SectionId, Theme } from '../types/portfolio';

interface NavItem {
  id: SectionId;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: SectionId | '';
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<SectionId | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Pointer-reactive iOS Liquid Glass caustic sheen
  const rawX = useMotionValue(-180);
  const rawY = useMotionValue(-80);
  const sheenX = useSpring(rawX, { stiffness: 260, damping: 28 });
  const sheenY = useSpring(rawY, { stiffness: 260, damping: 28 });

  const liquidSheen = useMotionTemplate`radial-gradient(190px circle at ${sheenX}px ${sheenY}px, rgba(255, 255, 255, 0.52), rgba(255, 255, 255, 0.12) 45%, transparent 72%)`;
  const liquidSheenDark = useMotionTemplate`radial-gradient(200px circle at ${sheenX}px ${sheenY}px, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05) 45%, transparent 72%)`;

  const handleDockMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
  };

  const handleDockMouseLeave = () => {
    rawX.set(-180);
    rawY.set(-80);
    setHoveredNav(null);
  };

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

  const highlightedSection = hoveredNav ?? activeSection;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: MONO_EASE }}
      className="pointer-events-none sticky top-4 z-40"
    >
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <div
          ref={dockRef}
          className="relative mx-auto w-[min(100%,24rem)] lg:w-fit"
          onMouseLeave={handleLeaveHover}
        >
          <nav
            onMouseMove={handleDockMouseMove}
            onMouseLeave={handleDockMouseLeave}
            className="liquid-glass-dock group/dock pointer-events-auto flex w-full items-center justify-between gap-4 overflow-hidden rounded-full py-1.5 pr-2 pl-2.5"
            aria-label="Primary navigation"
          >
            {/* Top Curved Glass Specular Reflection */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/55 to-transparent dark:from-white/[0.11]"
            />

            {/* Pointer-Tracking Liquid Specular Glint */}
            <motion.span
              aria-hidden="true"
              style={{ background: liquidSheen }}
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/dock:opacity-100 dark:hidden"
            />
            <motion.span
              aria-hidden="true"
              style={{ background: liquidSheenDark }}
              className="pointer-events-none absolute inset-0 hidden rounded-full opacity-0 transition-opacity duration-300 group-hover/dock:opacity-100 dark:block"
            />

            <a
              href="#top"
              className="group relative z-10 inline-flex items-center gap-2.5 pr-1 font-display text-sm font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              onClick={handleNavClick}
            >
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full border border-white/80 bg-zinc-200 shadow-xs dark:border-white/20">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  width={32}
                  height={32}
                  className="size-full object-cover object-[50%_18%] grayscale transition-all duration-500 mix-blend-multiply group-hover:grayscale-0"
                />
              </span>
              <span>{profile.name}</span>
            </a>

            <ul
              className="relative z-10 m-0 hidden list-none items-center gap-0.5 p-0 lg:flex"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const isHighlighted = highlightedSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onMouseEnter={() => setHoveredNav(item.id)}
                      onFocus={() => setHoveredNav(item.id)}
                      className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[0.84rem] transition-colors duration-200 ${
                        isActive || isHighlighted
                          ? 'font-semibold text-zinc-950 dark:text-white'
                          : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                      }`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="liquidGlassLens"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="liquid-glass-lens absolute inset-0 -z-10 rounded-full"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="relative z-10 flex items-center gap-1.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="liquid-glass-orb inline-grid size-8.5 cursor-pointer place-items-center rounded-full text-zinc-900 transition-transform dark:text-zinc-100"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -65, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 65, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <button
                type="button"
                className="liquid-glass-orb inline-grid size-8.5 cursor-pointer place-items-center rounded-full text-zinc-900 transition-transform active:scale-95 lg:hidden dark:text-zinc-100"
                onMouseEnter={handleOpenHover}
                onFocus={handleOpenHover}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-dock-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-dock-drawer"
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: MONO_EASE }}
                className="liquid-glass-drawer pointer-events-auto absolute inset-x-0 top-[calc(100%+0.55rem)] z-50 rounded-3xl p-2 before:absolute before:-top-2.5 before:inset-x-0 before:h-2.5 before:content-[''] lg:hidden"
                role="menu"
                onMouseEnter={handleOpenHover}
              >
                <ul className="m-0 grid list-none gap-1 p-0">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        role="none"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.18, delay: idx * 0.03 }}
                      >
                        <a
                          href={`#${item.id}`}
                          role="menuitem"
                          className={`block rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? 'liquid-glass-lens font-semibold text-zinc-950 dark:text-white'
                              : 'text-zinc-600 hover:bg-zinc-950/[0.05] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white'
                          }`}
                          onClick={handleNavClick}
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
