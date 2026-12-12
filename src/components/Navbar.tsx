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
    <header className="dock-header">
      <div className="container">
          <div ref={dockRef} className="dock-anchor" onMouseLeave={handleLeaveHover}>
            <nav className="dock-shell" aria-label="Primary navigation">
              <a href="#top" className="dock-brand" onClick={handleNavClick}>
                <span className="dock-avatar">
                  <img
                    src={profilePhoto}
                    alt={profile.name}
                    width={32}
                    height={32}
                    className="dock-avatar-img"
                  />
                </span>
                <span>{profile.name}</span>
              </a>

              <ul className="dock-links">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`dock-link${activeSection === item.id ? ' is-active' : ''}`}
                      aria-current={activeSection === item.id ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="dock-actions">
                <button
                  type="button"
                  className="icon-pill-btn"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <button
                  type="button"
                  className="icon-pill-btn mobile-menu-toggle"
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
                  className="mobile-dock-drawer"
                  role="menu"
                  onMouseEnter={handleOpenHover}
                >
                  <ul className="mobile-dock-list">
                    {navItems.map((item) => (
                      <li key={item.id} role="none">
                        <a
                          href={`#${item.id}`}
                          role="menuitem"
                          className={`mobile-dock-link${activeSection === item.id ? ' is-active' : ''}`}
                          onClick={handleNavClick}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
          )}
              </div>
      </div>
        </header>
        );
}
