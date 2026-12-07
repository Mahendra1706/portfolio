import { ModuleId, ProjectItem, RackModuleMeta, SocialItem } from '../../types/portfolio';
import { ExternalLink, HardDrive, Mail } from 'lucide-react';

interface RackFallback2DProps {
  modules: RackModuleMeta[];
  projects: ProjectItem[];
  socials: SocialItem[];
  selectedModule: ModuleId | null;
  selectedProjectId: string;
  onSelectModule: (id: ModuleId) => void;
  onSelectProject: (id: string) => void;
}

export default function RackFallback2D({
  modules,
  projects,
  socials,
  selectedModule,
  selectedProjectId,
  onSelectModule,
  onSelectProject,
}: RackFallback2DProps) {
  return (
    <div
      className="rack-fallback"
      role="region"
      aria-label="Interactive Server Rack Schematic"
    >
      <div className="rack-fallback__chassis">
        <div className="rack-fallback__header">
          <span>MAHENDRA.OS // 19" HARDWARE CHASSIS</span>
          <span className="rack-fallback__status">2D SCHEMATIC MODE</span>
        </div>

        <div className="rack-fallback__units">
          {modules.map((mod) => {
            const active = selectedModule === mod.id;
            return (
              <div
                key={mod.id}
                className={`rack-fallback__unit ${active ? 'rack-fallback__unit--active' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className="rack-fallback__unit-btn"
                  aria-pressed={active}
                >
                  <div className="rack-fallback__unit-meta">
                    <span className="rack-fallback__code">
                      {mod.partNumber} · {mod.rackUnits}
                    </span>
                    <span className="rack-fallback__title">
                      {mod.hardwareName} — {mod.label}
                    </span>
                  </div>
                  <span
                    className={`rack-fallback__led ${active ? 'rack-fallback__led--on' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {mod.id === 'storage' && (
                  <div className="rack-fallback__bays">
                    {projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onSelectModule('storage');
                          onSelectProject(p.id);
                        }}
                        className={`rack-fallback__bay ${
                          active && selectedProjectId === p.id
                            ? 'rack-fallback__bay--active'
                            : ''
                        }`}
                      >
                        <HardDrive size={12} />
                        <span>{p.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                {mod.id === 'network' && (
                  <div className="rack-fallback__ports">
                    {socials.map((s) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target={s.isEmail ? undefined : '_blank'}
                        rel={s.isEmail ? undefined : 'noopener noreferrer'}
                        className="rack-fallback__port"
                        title={s.label}
                      >
                        {s.isEmail ? <Mail size={11} /> : <ExternalLink size={11} />}
                        <span>{s.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
