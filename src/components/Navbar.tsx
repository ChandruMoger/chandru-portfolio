import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile } from '../data/resumeData';
import type { DesignStyle, SectionId, Theme } from '../types/portfolio';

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
  designStyle: DesignStyle;
  onToggleTheme: () => void;
  onChangeStyle: (style: DesignStyle) => void;
}

export default function Navbar({
  activeSection,
  theme,
  designStyle,
  onToggleTheme,
  onChangeStyle,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="dock-header">
      <div className="container">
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
            <div className="style-switch" role="group" aria-label="Switch portfolio layout style">
              <button
                type="button"
                className={`style-switch-btn${designStyle === 'bento' ? ' is-active' : ''}`}
                onClick={() => onChangeStyle('bento')}
                aria-pressed={designStyle === 'bento'}
              >
                Bento
              </button>
              <button
                type="button"
                className={`style-switch-btn${designStyle === 'studio' ? ' is-active' : ''}`}
                onClick={() => onChangeStyle('studio')}
                aria-pressed={designStyle === 'studio'}
              >
                Studio
              </button>
            </div>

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
          <div id="mobile-dock-drawer" className="mobile-dock-drawer">
            <ul className="mobile-dock-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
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
    </header>
  );
}
