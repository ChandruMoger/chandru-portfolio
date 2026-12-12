import { useState } from 'react';
import { Cloud, Code2, Database, Palette, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillCategories } from '../data/resumeData';
import type { SkillCategoryId } from '../types/portfolio';

type SkillFilter = 'all' | SkillCategoryId;

const categoryIcons: Record<SkillCategoryId, LucideIcon> = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Database,
  'state-ui': Palette,
  'cloud-tools': Cloud,
};

function getSkillSpanClass(index: number, total: number): string {
  if (total === 1) return 'lg-span-12';
  if (total === 5) {
    if (index === 0) return 'md-span-6 lg-span-7';
    if (index === 1) return 'md-span-6 lg-span-5';
    return 'md-span-6 lg-span-4';
  }
  return 'md-span-6 lg-span-4';
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="bento-section">
      <div className="container">
        <div className="bento-section-bar">
          <div>
            <span className="bento-kicker">03 / Technical Skills</span>
            <h2 className="bento-heading">Stack &amp; tooling matrix</h2>
          </div>

          <div className="segmented-bar" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`segmented-btn${selectedCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`segmented-btn${selectedCategory === cat.id ? ' is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          {visibleCategories.map((cat, index) => {
            const Icon = categoryIcons[cat.id];
            const spanClass = getSkillSpanClass(index, visibleCategories.length);
            return (
              <article className={`bento-tile ${spanClass}`} key={cat.id}>
                <div className="tile-top-row">
                  <span className="tile-icon-box" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="mono-pill">{cat.skills.length} skills</span>
                </div>

                <div>
                  <h3 className="tile-title">{cat.label}</h3>
                  <p className="tile-desc">{cat.summary}</p>
                </div>

                <ul className="chip-group" aria-label={`${cat.label} skills`}>
                  {cat.skills.map((skill) => (
                    <li className="chip" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
