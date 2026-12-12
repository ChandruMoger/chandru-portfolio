import { ArrowUp } from 'lucide-react';
import { profile } from '../data/resumeData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bento-footer">
      <div className="container">
        <div className="footer-tile">
          <div>
            © {CURRENT_YEAR} {profile.name} · React &amp; TypeScript
          </div>
          <div className="footer-links">
            <a href={`mailto:${profile.contact.email}`}>Email</a>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="#top" className="hero-meta-link">
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
