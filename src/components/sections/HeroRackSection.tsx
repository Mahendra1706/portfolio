import { lazy, Suspense, useEffect } from 'react';
import { ModuleId } from '../../types/portfolio';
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
    <section
      id="rack"
      className="rack-viewport"
      aria-label="Interactive 3D Server Rack"
    >
      <div
        className={`site-container rack-viewport__workspace ${
          selectedModule ? 'rack-viewport__workspace--split' : ''
        }`}
      >
        <div className="rack-viewport__stage">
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
            <span>Scroll to zoom</span>
            <span>·</span>
            <span>Click any hardware unit</span>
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
    </section>
  );
}
