import { Building2 } from 'lucide-react';
import { employmentHistory } from '../data/resumeData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="bento-section">
      <div className="container">
        <div className="bento-section-bar">
          <div>
            <span className="bento-kicker">04 / Employment Snapshot</span>
            <h2 className="bento-heading">Career track</h2>
          </div>
        </div>

        <div className="bento-grid">
          {employmentHistory.map((item) => (
            <article
              key={item.id}
              className={`bento-tile exp-tile md-span-6 lg-span-4${item.current ? ' is-current' : ''}`}
            >
              <div className="tile-top-row">
                <span className="tile-icon-box" aria-hidden="true">
                  <Building2 size={18} />
                </span>
                <span className={`mono-pill${item.current ? ' mono-pill-accent' : ''}`}>
                  {item.period}
                </span>
              </div>

              <div>
                <div className="bento-tile-label">{item.company}</div>
                <h3 className="tile-title">{item.role}</h3>
                <p className="tile-desc" style={{ marginBlockStart: '0.2rem' }}>
                  {item.location}
                </p>
              </div>

              <p className="tile-desc">{item.summary}</p>

              <div className="project-tile-footer">
                <div className="exp-deliverables">
                  Key Deliverables: <strong>{item.projects.join(', ')}</strong>
                </div>
                <ul className="chip-group" aria-label={`Technologies used at ${item.company}`}>
                  {item.tech.map((tech) => (
                    <li className="chip" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
