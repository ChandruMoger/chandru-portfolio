import { Blocks, Globe, Layers, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { executiveHighlights } from '../data/resumeData';

const highlightIcons: LucideIcon[] = [Layers, Globe, Blocks, Wrench];

export default function AboutSection() {
  return (
    <section id="about" className="bento-section">
      <div className="container">
        <div className="bento-section-bar">
          <div>
            <span className="bento-kicker">01 / Capabilities</span>
            <h2 className="bento-heading">Engineering focus &amp; strengths</h2>
          </div>
        </div>

        <div className="bento-grid">
          {executiveHighlights.map((item, idx) => {
            const Icon = highlightIcons[idx % highlightIcons.length];
            return (
              <article className="bento-tile md-span-6 lg-span-3" key={item.title}>
                <span className="tile-icon-box" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3 className="tile-title">{item.title}</h3>
                <p className="tile-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
