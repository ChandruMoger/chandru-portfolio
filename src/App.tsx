import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StudioPortfolio from './components/StudioPortfolio';
import type { DesignStyle, SectionId, Theme } from './types/portfolio';

const SECTION_IDS: readonly SectionId[] = ['about', 'projects', 'skills', 'experience', 'contact'];

function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

const STYLE_STORAGE_KEY = 'cm-portfolio-design-style';

function getInitialTheme(): Theme {
  const hour = new Date().getHours();
  return hour >= 19 || hour < 6 ? 'dark' : 'light';
}

function getInitialStyle(): DesignStyle {
  if (typeof window === 'undefined') return 'studio';
  const stored = window.localStorage.getItem(STYLE_STORAGE_KEY);
  return stored === 'bento' ? 'bento' : 'studio';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [designStyle, setDesignStyle] = useState<DesignStyle>(getInitialStyle);
  const [activeSection, setActiveSection] = useState<SectionId | ''>('about');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.style = designStyle;
  }, [designStyle]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId && isSectionId(topId)) {
          setActiveSection(topId);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [designStyle]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleChangeStyle = (next: DesignStyle) => {
    setDesignStyle(next);
    try {
      window.localStorage.setItem(STYLE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (designStyle === 'studio') {
    return (
      <>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <StudioPortfolio
          activeSection={activeSection}
          theme={theme}
          designStyle={designStyle}
          onToggleTheme={handleToggleTheme}
          onChangeStyle={handleChangeStyle}
        />
      </>
    );
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar
        activeSection={activeSection}
        theme={theme}
        designStyle={designStyle}
        onToggleTheme={handleToggleTheme}
        onChangeStyle={handleChangeStyle}
      />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
