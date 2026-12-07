import { lazy, Suspense, useEffect } from 'react';
import { RotateCcw, Server } from 'lucide-react';
import { ModuleId } from '../../types/portfolio';
import { profileData } from '../../data/profile';
import { rackModules } from '../../data/rackModules';
import { projectsData } from '../../data/projects';
import { socialLinks } from '../../data/socials';
import ModuleDetailPanel from '../panels/ModuleDetailPanel';

const LazyRackCanvas = lazy(() => import('../server-rack/RackCanvas'));

interface HeroRackSectionProps {
  selectedModule: ModuleId | null;
  hoveredModule: ModuleId | null;
  selectedProjectId: string;
  resetSignal: number;
  onSelectModule: (id: ModuleId | null) => void;
  onHoverModule: (id: ModuleId | null) => void;
  onSelectProject: (id: string) => void;
  onResetView: () => void;
}

export default function HeroRackSection({
  selectedModule,
  hoveredModule,
  selectedProjectId,
  resetSignal,
  onSelectModule,
  onHoverModule,
  onSelectProject,
  onResetView,
}: HeroRackSectionProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'Escape') {
        onResetView();
        return;
      }

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= rackModules.length) {
        onSelectModule(rackModules[num - 1].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onResetView, onSelectModule]);

  return (
    <section id="rack" className="hero-rack" aria-label="Interactive 3D Server Rack">
      <div className="site-container hero-rack__header">
        <div className="hero-rack__intro">
          <div className="hero-rack__status-chip">
            <span className="status-pulse" aria-hidden="true" />
            <span>{profileData.status}</span>
          </div>

          <h1 className="hero-rack__title">{profileData.heroTitle}</h1>
          <p className="hero-rack__subtitle">{profileData.heroSubtitle}</p>
          <p className="hero-rack__quote">"{profileData.heroQuote}"</p>
          <p className="hero-rack__instruction">{profileData.heroInstruction}</p>
        </div>

        <div className="hero-rack__toolbar">
          <button
            type="button"
            onClick={onResetView}
            className="rack-btn rack-btn--secondary"
            title="Reset 3D camera & close active panel (Esc)"
          >
            <RotateCcw size={14} />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Main Rack + Side Information Panel Workspace */}
      <div
        className={`site-container hero-rack__workspace ${
          selectedModule ? 'hero-rack__workspace--split' : ''
        }`}
      >
        <div className="hero-rack__stage">
          <Suspense
            fallback={
              <div className="rack-loader">
                <div className="rack-loader__pulse" />
                <span>Loading Interactive Server Rack…</span>
              </div>
            }
          >
            <LazyRackCanvas
              modules={rackModules}
              projects={projectsData}
              socials={socialLinks}
              selectedModule={selectedModule}
              hoveredModule={hoveredModule}
              selectedProjectId={selectedProjectId}
              resetSignal={resetSignal}
              onSelectModule={onSelectModule}
              onHoverModule={onHoverModule}
              onSelectProject={onSelectProject}
            />
          </Suspense>

          <div className="hero-rack__controls-hint" aria-hidden="true">
            <span>Drag to rotate 360°</span>
            <span>·</span>
            <span>Scroll / pinch to zoom</span>
            <span>·</span>
            <span>Click modules or press 1–7</span>
          </div>
        </div>

        {selectedModule && (
          <div className="hero-rack__panel-wrap">
            <ModuleDetailPanel
              modules={rackModules}
              selectedModule={selectedModule}
              selectedProjectId={selectedProjectId}
              onClose={() => onSelectModule(null)}
              onSelectModule={(id) => onSelectModule(id)}
              onSelectProject={onSelectProject}
            />
          </div>
        )}
      </div>

      {/* Accessible Module Quick-Select Strip */}
      <div className="site-container">
        <div
          className="module-strip"
          role="tablist"
          aria-label="Server rack module selector"
        >
          {rackModules.map((mod) => {
            const active = selectedModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectModule(active ? null : mod.id)}
                onMouseEnter={() => onHoverModule(mod.id)}
                onMouseLeave={() => onHoverModule(null)}
                className={`module-pill ${active ? 'module-pill--active' : ''}`}
              >
                <span className="module-pill__num">
                  <Server size={11} />
                  {mod.hardwareName}
                </span>
                <span className="module-pill__label">· {mod.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
