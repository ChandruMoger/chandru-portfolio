import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { profile, recognitionAndEducation } from '../data/resumeData';

const featuredStack = [
  'ReactJS',
  'NextJS',
  'Node.js',
  'Flutter',
  'Angular',
  'TypeScript',
  'PostgreSQL',
  'MongoDB',
  'StencilJS',
  'AWS',
  'Dynatrace',
];

export default function Hero() {
  const starAward = recognitionAndEducation.awards[0];
  const onshoreAward = recognitionAndEducation.awards[1];

  return (
    <section id="top" className="bento-section hero-bento">
      <div className="container">
        <div className="bento-grid">
          {/* Primary Identity Bento Tile */}
          <article className="bento-tile tile-hero-main lg-span-8 lg-row-2">
            <div className="hero-identity-row">
              <div className="hero-portrait-wrap">
                <img
                  src={profilePhoto}
                  alt={`${profile.name} — ${profile.role}`}
                  width={413}
                  height={531}
                  fetchPriority="high"
                  className="hero-portrait-img"
                />
                <span className="hero-portrait-status" title="Senior Software Engineer @ BT" />
              </div>

                <div className="hero-identity-copy">
                  <div className="live-badge">
                    <span className="live-dot" aria-hidden="true" />
                    <span>
                      {profile.role} @ {profile.currentCompany}
                    </span>
                  </div>

                  <h1 className="hero-display">
                    {profile.name}
                    <br />
                    <span className="hero-display-muted">Full-Stack &amp; Mobile Engineer.</span>
                  </h1>
                </div>
              </div>

              <p className="hero-lead">{profile.subheadline}</p>

              <div className="hero-cta-row">
                <a href="#projects" className="btn btn-primary">
                  <span>Explore Selected Work</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn btn-secondary">
                  <span>Contact Details</span>
                </a>
              </div>

              <div className="hero-meta-strip">
                <a href={`mailto:${profile.contact.email}`} className="hero-meta-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>{profile.contact.email}</span>
                </a>
                <a href={`tel:${profile.contact.phoneRaw}`} className="hero-meta-link">
                  <Phone size={14} aria-hidden="true" />
                  <span>{profile.contact.phone}</span>
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-meta-link"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
          </article>

          {/* Experience Big Metric Tile */}
          <article className="bento-tile tile-metric-accent md-span-6 lg-span-4">
            <span className="bento-tile-label">Experience</span>
            <div>
              <div className="metric-big">{profile.yearsExperience}</div>
              <p className="metric-sub">
                Years shipping enterprise web, mobile &amp; backend platforms for BT, PwC &amp;
                Condé Nast.
              </p>
            </div>
          </article>

          {/* Recognition Tile */}
          <article className="bento-tile tile-award md-span-6 lg-span-4">
            <div className="tile-top-row">
              <span className="award-badge-icon" aria-hidden="true">
                <Award size={19} />
              </span>
              <span className="mono-pill">{starAward.year}</span>
            </div>
            <div>
              <h2 className="tile-title">{starAward.title}</h2>
              <p className="tile-desc">{onshoreAward.title} — travelling onshore to work with BT UK.</p>
            </div>
          </article>

          {/* Current Role Spotlight Tile */}
          <article className="bento-tile md-span-6 lg-span-4">
            <div className="tile-top-row">
              <span className="tile-icon-box" aria-hidden="true">
                <Briefcase size={18} />
              </span>
              <span className="mono-pill mono-pill-accent">{profile.currentPeriod}</span>
            </div>
            <div>
              <span className="bento-tile-label">Current Role</span>
              <h2 className="tile-title">EE · British Telecom</h2>
              <p className="tile-desc">
                Building UK’s No. 1 5G/4G &amp; broadband customer journeys across React, Next.js,
                Flutter, Node.js, and Dynatrace.
              </p>
            </div>
          </article>

          {/* Education Tile */}
          <article className="bento-tile md-span-6 lg-span-4">
            <div className="tile-top-row">
              <span className="tile-icon-box" aria-hidden="true">
                <GraduationCap size={18} />
              </span>
              <span className="mono-pill">{recognitionAndEducation.education.period}</span>
            </div>
            <div>
              <span className="bento-tile-label">Education</span>
              <h2 className="tile-title">{recognitionAndEducation.education.degree}</h2>
              <p className="tile-desc">{recognitionAndEducation.education.institution}</p>
            </div>
          </article>

          {/* Core Stack Pill Tile */}
          <article className="bento-tile md-span-12 lg-span-4">
            <div className="tile-top-row">
              <span className="tile-icon-box" aria-hidden="true">
                <Cpu size={18} />
              </span>
              <span className="mono-pill">Core Stack</span>
            </div>
            <ul className="chip-group" aria-label="Core engineering technologies">
              {featuredStack.map((tech) => (
                <li className="chip" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
