import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import { profile } from '../data/resumeData';

type CopyableField = 'email' | 'phone';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<CopyableField | null>(null);

  const handleCopy = async (value: string, fieldName: CopyableField) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldName);
      window.setTimeout(() => {
        setCopiedField((current) => (current === fieldName ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="bento-section">
      <div className="container">
        <div className="bento-section-bar">
          <div>
            <span className="bento-kicker">05 / Contact</span>
            <h2 className="bento-heading">Direct channels</h2>
          </div>
        </div>

        <div className="bento-grid">
          <article className="bento-tile contact-bento-tile md-span-6 lg-span-4">
            <div className="contact-left">
              <span className="tile-icon-box" aria-hidden="true">
                <Mail size={18} />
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
          </article>

          <article className="bento-tile contact-bento-tile md-span-6 lg-span-4">
            <div className="contact-left">
              <span className="tile-icon-box" aria-hidden="true">
                <Phone size={18} />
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
          </article>

          <article className="bento-tile contact-bento-tile md-span-12 lg-span-4">
            <div className="contact-left">
              <span className="tile-icon-box" aria-hidden="true">
                <ExternalLink size={18} />
              </span>
              <div>
                <div className="bento-tile-label">LinkedIn</div>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {profile.contact.linkedinDisplay}
                </a>
              </div>
            </div>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
            >
              Open
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
