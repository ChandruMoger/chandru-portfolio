import { useState } from 'react';
import { Briefcase, CheckCircle2, ChevronDown } from 'lucide-react';
import { projects } from '../data/resumeData';
import type { ProjectDomain } from '../types/portfolio';

type ProjectFilterId = 'all' | ProjectDomain;

interface ProjectFilterOption {
  id: ProjectFilterId;
  label: string;
}

const projectFilters: ProjectFilterOption[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'react', label: 'React & Next.js' },
  { id: 'mobile', label: 'Flutter' },
  { id: 'backend', label: 'Node & SQL' },
  { id: 'systems', label: 'Stencil / Angular' },
];

function getProjectSpanClass(index: number, total: number): string {
  if (total === 1) return 'lg-span-12';
  if (total === 2) return 'md-span-6 lg-span-6';
  if (total === 5) {
    if (index === 0) return 'md-span-12 lg-span-7';
    if (index === 1) return 'md-span-6 lg-span-5';
    return 'md-span-6 lg-span-4';
  }
  return 'md-span-6 lg-span-4';
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.domains.includes(activeFilter));

  const handleToggleProject = (projectId: string) => {
    setExpandedProjectId((current) => (current === projectId ? null : projectId));
  };

  return (
    <section id="projects" className="bento-section">
      <div className="container">
        <div className="bento-section-bar">
          <div>
            <span className="bento-kicker">02 / Selected Work</span>
            <h2 className="bento-heading">Enterprise products &amp; platforms</h2>
          </div>

          <div className="segmented-bar" role="tablist" aria-label="Filter projects by technology">
            {projectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`segmented-btn${activeFilter === filter.id ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setExpandedProjectId(null);
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid bento-grid-accordion">
          {visibleProjects.map((project, index) => {
            const isFeatured = activeFilter === 'all' && index === 0;
            const isExpanded = expandedProjectId === project.id;
            const spanClass = getProjectSpanClass(index, visibleProjects.length);
            const panelId = `project-case-study-${project.id}`;

            return (
              <article
                key={project.id}
                className={`bento-tile project-bento-tile ${spanClass}${isFeatured ? ' is-featured' : ''}${isExpanded ? ' is-expanded' : ''}`}
              >
                <div className="tile-top-row">
                  <span className="mono-pill mono-pill-accent">
                    <Briefcase size={12} aria-hidden="true" style={{ marginInlineEnd: '0.35rem' }} />
                    {project.client}
                  </span>
                  <span className="mono-pill">{project.duration}</span>
                </div>

                <div>
                  <h3 className="tile-title">{project.title}</h3>
                  <div className="bento-tile-label" style={{ marginBlockStart: '0.2rem' }}>
                    {project.role}
                  </div>
                </div>

                <p className="tile-desc">{project.overview}</p>

                <p className="project-impact-box">{project.impact}</p>

                <div className="project-tile-footer">
                  <ul className="chip-group" aria-label={`${project.shortTitle} technical stack`}>
                    {project.techStack.map((tech) => (
                      <li className="chip" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`project-open-btn${isExpanded ? ' is-open' : ''}`}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => handleToggleProject(project.id)}
                  >
                    <span>{isExpanded ? 'Hide Case Study' : 'Inspect Case Study'}</span>
                    <ChevronDown
                      size={16}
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
                        <h4 className="accordion-label">Key Responsibilities</h4>
                        <ul className="responsibility-list">
                          {project.responsibilities.map((item) => (
                            <li key={item}>
                              <CheckCircle2 size={15} className="resp-bullet" aria-hidden="true" />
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
      </div>
    </section>
  );
}
