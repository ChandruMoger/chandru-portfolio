import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { ScrollProgressBar } from './components/MotionPrimitives';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import type { SectionId, Theme } from './types/portfolio';

const SECTION_IDS: SectionId[] = ['projects', 'about', 'experience', 'skills', 'contact'];

function getTimeBasedTheme(): Theme {
  const hour = new Date().getHours();
  return hour >= 19 || hour < 6 ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => getTimeBasedTheme());
  const [activeSection, setActiveSection] = useState<SectionId | ''>('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-[#fafafa] text-zinc-950 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-50">
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white dark:focus:bg-zinc-50 dark:focus:text-zinc-950"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <ProjectsSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
