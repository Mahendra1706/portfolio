import { useState } from 'react';
import { ExternalLink, HardDrive } from 'lucide-react';
import { ProjectCategory } from '../../types/portfolio';
import { projectsData } from '../../data/projects';

interface SelectedProjectsSectionProps {
  onInspectInRack: (projectId: string) => void;
}

const categories: ProjectCategory[] = [
  'All',
  'Systems & CUDA',
  'ML & Research',
  'Open Source & Tools',
];

export default function SelectedProjectsSection({
  onInspectInRack,
}: SelectedProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="portfolio-section"
      aria-label="Selected Projects"
    >
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">SELECTED PROJECTS</span>
            <h2 className="section-title">Built and measured from the ground up.</h2>
          </div>
          <p className="section-lead">
            Verified repositories covering CUDA inference runtimes, 4-bit GGML quantization in C, Mixture-of-Experts routing, transformer interpretability, and AI agent memory diagnostics.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-tab ${
                  activeCategory === cat ? 'filter-tab--active' : ''
                }`}
              >
                <span>{cat}</span>
                <span className="filter-tab__count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="surface-card project-card-clean">
              <div className="project-card-clean__top">
                <span className="project-card-clean__bay">
                  <HardDrive size={12} />
                  {project.bayCode} · {project.category}
                </span>
                <span className="status-badge">{project.status}</span>
              </div>

              <h3 className="project-card-clean__title">{project.name}</h3>
              <p className="project-card-clean__desc">{project.shortDescription}</p>

              <div className="project-card-clean__subblock">
                <span className="mini-label">Problem & Architecture</span>
                <p>{project.architectureSummary}</p>
              </div>

              <div className="chip-grid">
                {project.stack.map((tech) => (
                  <span key={tech} className="hardware-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {project.verifiedBenchmarks.length > 0 && (
                <div className="project-card-clean__metrics">
                  {project.verifiedBenchmarks.map((m) => (
                    <span key={m} className="hardware-chip hardware-chip--accent">
                      {m}
                    </span>
                  ))}
                </div>
              )}

              <div className="project-card-clean__footer">
                <button
                  type="button"
                  onClick={() => onInspectInRack(project.id)}
                  className="rack-btn rack-btn--secondary"
                >
                  <HardDrive size={13} />
                  <span>Open Drive in 3D Rack</span>
                </button>

                <div className="project-card-clean__links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-ext-link"
                  >
                    <span>GitHub</span>
                    <ExternalLink size={13} />
                  </a>
                  {project.huggingfaceUrl && (
                    <a
                      href={project.huggingfaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-ext-link"
                    >
                      <span>Hugging Face</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
