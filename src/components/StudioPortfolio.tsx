import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  GraduationCap,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import {
  employmentHistory,
  executiveHighlights,
  profile,
  projects,
  recognitionAndEducation,
  skillCategories,
} from '../data/resumeData';
import type { DesignStyle, ProjectDomain, SectionId, Theme } from '../types/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

interface StudioNavItem {
  id: SectionId;
  num: string;
  label: string;
}

const studioNavItems: StudioNavItem[] = [
  { id: 'about', num: '01', label: 'About & Highlights' },
  { id: 'projects', num: '02', label: 'Selected Work' },
  { id: 'skills', num: '03', label: 'Technical Skills' },
  { id: 'experience', num: '04', label: 'Career Track' },
  { id: 'contact', num: '05', label: 'Contact' },
];

type ProjectFilterId = 'all' | ProjectDomain;

const projectFilters: { id: ProjectFilterId; label: string }[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'react', label: 'React & Next.js' },
  { id: 'mobile', label: 'Flutter' },
  { id: 'backend', label: 'Node & SQL' },
  { id: 'systems', label: 'Stencil / Angular' },
];

type CopyableField = 'email' | 'phone';

interface StudioPortfolioProps {
  activeSection: SectionId | '';
  theme: Theme;
  designStyle: DesignStyle;
  onToggleTheme: () => void;
  onChangeStyle: (style: DesignStyle) => void;
}

export default function StudioPortfolio({
  activeSection,
  theme,
  designStyle,
  onToggleTheme,
  onChangeStyle,
}: StudioPortfolioProps) {
  const [projectFilter, setProjectFilter] = useState<ProjectFilterId>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(projects[0]?.id ?? null);
  const [copiedField, setCopiedField] = useState<CopyableField | null>(null);

  const visibleProjects =
    projectFilter === 'all'
      ? projects
      : projects.filter((project) => project.domains.includes(projectFilter));

  const handleToggleProject = (projectId: string) => {
    setExpandedProjectId((current) => (current === projectId ? null : projectId));
  };

  const handleCopy = async (value: string, field: CopyableField) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div id="top" className="studio-shell">
      <div className="studio-layout">
        {/* Sticky Left Profile & Navigation Rail */}
        <aside className="studio-sidebar">
          <div className="studio-sidebar-top">
            <div className="studio-controls-row">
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
            </div>

            <div className="studio-profile-head">
              <div className="studio-portrait-frame">
                <img
                  src={profilePhoto}
                  alt={`${profile.name} — ${profile.role}`}
                  width={413}
                  height={531}
                  fetchPriority="high"
                  className="studio-portrait-img"
                />
              </div>

              <div>
                <h1 className="studio-name">{profile.name}</h1>
                <p className="studio-role">
                  {profile.role} · <span>{profile.currentCompany}</span>
                </p>
              </div>
            </div>

            <p className="studio-bio">{profile.subheadline}</p>

            <div className="studio-badge-strip">
              <span className="studio-mini-badge">{profile.yearsExperience} Years</span>
              <span className="studio-mini-badge">STAR 2021</span>
              <span className="studio-mini-badge">BT UK Onshore</span>
            </div>

            <nav className="studio-nav" aria-label="Portfolio sections">
              {studioNavItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`studio-nav-item${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span className="studio-nav-line" aria-hidden="true" />
                    <span className="studio-nav-num">{item.num}</span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="studio-sidebar-footer">
            <a
              href={`mailto:${profile.contact.email}`}
              className="studio-social-link"
              title={profile.contact.email}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={`tel:${profile.contact.phoneRaw}`}
              className="studio-social-link"
              title={profile.contact.phone}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-social-link"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </aside>

        {/* Scrolling Right Editorial Showcase */}
        <main id="main-content" className="studio-main">
          {/* 01 About & Highlights */}
          <section id="about" className="studio-section">
            <header className="studio-section-head">
              <span className="studio-section-num">01</span>
              <div>
                <h2 className="studio-section-title">About &amp; Engineering Highlights</h2>
                <p className="studio-section-sub">
                  Translating complex business goals into resilient, user-first web &amp; mobile
                  products.
                </p>
              </div>
            </header>

            <div className="studio-highlights-grid">
              {executiveHighlights.map((item) => (
                <article className="studio-highlight-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="studio-credentials-row">
              {recognitionAndEducation.awards.map((award) => (
                <div className="studio-credential" key={award.title}>
                  <Award size={17} className="studio-cred-icon is-award" aria-hidden="true" />
                  <div>
                    <strong>{award.title}</strong>
                    <span> · {award.year}</span>
                    <p>{award.detail}</p>
                  </div>
                </div>
              ))}
              <div className="studio-credential">
                <GraduationCap size={17} className="studio-cred-icon" aria-hidden="true" />
                <div>
                  <strong>{recognitionAndEducation.education.degree}</strong>
                  <span> · {recognitionAndEducation.education.period}</span>
                  <p>{recognitionAndEducation.education.institution}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 02 Selected Work with Inline Accordions */}
          <section id="projects" className="studio-section">
            <header className="studio-section-head studio-section-head-split">
              <div className="studio-section-head-left">
                <span className="studio-section-num">02</span>
                <div>
                  <h2 className="studio-section-title">Selected Work</h2>
                  <p className="studio-section-sub">
                    Click any project to expand its full responsibilities &amp; implementation scope.
                  </p>
                </div>
              </div>

              <div className="segmented-bar" role="tablist" aria-label="Filter projects">
                {projectFilters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === filter.id}
                    className={`segmented-btn${projectFilter === filter.id ? ' is-active' : ''}`}
                    onClick={() => {
                      setProjectFilter(filter.id);
                      setExpandedProjectId(null);
                    }}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </header>

            <div className="studio-project-list">
              {visibleProjects.map((project) => {
                const isExpanded = expandedProjectId === project.id;
                const panelId = `studio-project-${project.id}`;
                return (
                  <article
                    key={project.id}
                    className={`studio-project-row${isExpanded ? ' is-expanded' : ''}`}
                  >
                    <div className="studio-project-aside">
                      <span className="studio-client-tag">{project.client}</span>
                      <span className="studio-period-text">{project.duration}</span>
                      <span className="studio-role-text">{project.role}</span>
                    </div>

                    <div className="studio-project-body">
                      <div className="studio-project-title-row">
                        <h3>{project.title}</h3>
                      </div>

                      <p className="studio-project-desc">{project.overview}</p>
                      <p className="studio-project-impact">{project.impact}</p>

                      <ul className="chip-group" aria-label={`${project.shortTitle} stack`}>
                        {project.techStack.map((tech) => (
                          <li className="chip" key={tech}>
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        className={`studio-accordion-btn${isExpanded ? ' is-open' : ''}`}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => handleToggleProject(project.id)}
                      >
                        <span>{isExpanded ? 'Hide Case Study' : 'Inspect Case Study'}</span>
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          className={`accordion-chevron${isExpanded ? ' is-rotated' : ''}`}
                        />
                      </button>

                      <div
                        id={panelId}
                        className={`accordion-collapse${isExpanded ? ' is-open' : ''}`}
                        aria-hidden={!isExpanded}
                      >
                        <div className="accordion-inner">
                          <div className="accordion-content">
                            <h4 className="studio-resp-heading">Key Responsibilities</h4>
                            <ul className="responsibility-list">
                              {project.responsibilities.map((item) => (
                                <li key={item}>
                                  <CheckCircle2
                                    size={15}
                                    className="studio-resp-bullet"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 03 Technical Skills Spec Table */}
          <section id="skills" className="studio-section">
            <header className="studio-section-head">
              <span className="studio-section-num">03</span>
              <div>
                <h2 className="studio-section-title">Technical Skills</h2>
                <p className="studio-section-sub">
                  Production-tested languages, frameworks, databases, UI suites, and cloud tools.
                </p>
              </div>
            </header>

            <div className="studio-spec-list">
              {skillCategories.map((cat) => (
                <div className="studio-spec-row" key={cat.id}>
                  <div className="studio-spec-left">
                    <h3>{cat.label}</h3>
                    <p>{cat.summary}</p>
                  </div>
                  <ul className="chip-group" aria-label={`${cat.label} skills`}>
                    {cat.skills.map((skill) => (
                      <li className="chip" key={skill}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 04 Career Track */}
          <section id="experience" className="studio-section">
            <header className="studio-section-head">
              <span className="studio-section-num">04</span>
              <div>
                <h2 className="studio-section-title">Career Track</h2>
                <p className="studio-section-sub">
                  Progression across telecom, global media, and enterprise consulting.
                </p>
              </div>
            </header>

            <div className="studio-exp-list">
              {employmentHistory.map((item) => (
                <article
                  key={item.id}
                  className={`studio-exp-row${item.current ? ' is-current' : ''}`}
                >
                  <div className="studio-exp-aside">
                    <span className="studio-period-text">{item.period}</span>
                    {item.current && <span className="studio-now-pill">Current</span>}
                  </div>
                  <div className="studio-exp-body">
                    <h3>
                      {item.role} · <span>{item.company}</span>
                    </h3>
                    <div className="studio-exp-location">{item.location}</div>
                    <p>{item.summary}</p>
                    <div className="exp-deliverables">
                      Key Deliverables: <strong>{item.projects.join(', ')}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 05 Direct Contact */}
          <section id="contact" className="studio-section studio-section-last">
            <header className="studio-section-head">
              <span className="studio-section-num">05</span>
              <div>
                <h2 className="studio-section-title">Direct Contact</h2>
                <p className="studio-section-sub">
                  Reach out directly via email, phone, or LinkedIn.
                </p>
              </div>
            </header>

            <div className="studio-contact-list">
              <div className="studio-contact-item">
                <div className="contact-left">
                  <span className="studio-contact-icon" aria-hidden="true">
                    <Mail size={17} />
                  </span>
                  <div>
                    <div className="bento-tile-label">Email</div>
                    <a href={`mailto:${profile.contact.email}`} className="contact-value">
                      {profile.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-pill-btn"
                  onClick={() => handleCopy(profile.contact.email, 'email')}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="studio-contact-item">
                <div className="contact-left">
                  <span className="studio-contact-icon" aria-hidden="true">
                    <Phone size={17} />
                  </span>
                  <div>
                    <div className="bento-tile-label">Phone</div>
                    <a href={`tel:${profile.contact.phoneRaw}`} className="contact-value">
                      {profile.contact.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-pill-btn"
                  onClick={() => handleCopy(profile.contact.phoneRaw, 'phone')}
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-contact-item studio-contact-link-card"
              >
                <div className="contact-left">
                  <span className="studio-contact-icon" aria-hidden="true">
                    <ExternalLink size={17} />
                  </span>
                  <div>
                    <div className="bento-tile-label">LinkedIn</div>
                    <span className="contact-value">{profile.contact.linkedinDisplay}</span>
                  </div>
                </div>
                <ArrowUpRight size={17} aria-hidden="true" className="studio-contact-arrow" />
              </a>
            </div>

            <footer className="studio-footer">
              <span>
                © {CURRENT_YEAR} {profile.name} · React &amp; TypeScript
              </span>
              <a href="#top">Back to top ↑</a>
            </footer>
          </section>
        </main>
      </div>
    </div>
  );
}
