import { Compass, Cpu } from 'lucide-react';
import { currentlyExploringTopics, skillCategories } from '../../data/skills';

export default function CurrentlyExploringSection() {
  const coreCategory = skillCategories.find((c) => c.id === 'core');
  const toolsCategory = skillCategories.find((c) => c.id === 'tools');

  return (
    <section
      id="exploring"
      className="portfolio-section"
      aria-label="Currently Exploring and Technical Skills"
    >
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">CURRENTLY EXPLORING</span>
            <h2 className="section-title">Active systems study & confirmed stack.</h2>
          </div>
          <p className="section-lead">
            Topics I am actively investigating right now, alongside the core languages, frameworks, and systems tooling verified across my work.
          </p>
        </div>

        <div className="exploring-grid">
          {currentlyExploringTopics.map((topic, idx) => (
            <article key={topic.id} className="surface-card exploring-card">
              <div className="exploring-card__head">
                <span className="exploring-card__num">
                  <Compass size={13} />
                  0{idx + 1}
                </span>
                <span className="exploring-card__ctx">{topic.context}</span>
              </div>
              <h3 className="exploring-card__title">{topic.title}</h3>
              <p className="exploring-card__note">{topic.note}</p>
            </article>
          ))}
        </div>

        <div className="skills-summary-grid">
          {coreCategory?.groups.map((group) => (
            <div key={group.label} className="surface-card skill-summary-card">
              <h3 className="skill-summary-card__title">
                <Cpu size={14} />
                {group.label}
              </h3>
              <div className="chip-grid">
                {group.items.map((item) => (
                  <span key={item} className="hardware-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {toolsCategory?.groups.map((group) => (
            <div key={group.label} className="surface-card skill-summary-card">
              <h3 className="skill-summary-card__title">
                <Cpu size={14} />
                {group.label}
              </h3>
              <div className="chip-grid">
                {group.items.map((item) => (
                  <span key={item} className="hardware-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
