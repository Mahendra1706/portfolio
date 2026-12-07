import { useState } from 'react';
import { Download, Menu, RotateCcw, X } from 'lucide-react';
import { ModuleId } from '../../types/portfolio';
import { profileData } from '../../data/profile';
import { rackModules } from '../../data/rackModules';

interface NavbarProps {
  selectedModule: ModuleId | null;
  onSelectModule: (id: ModuleId) => void;
  onResetView: () => void;
}

const menuLabels: Record<ModuleId, string> = {
  console: 'About',
  compute: 'Skills',
  storage: 'Projects',
  network: 'Connect',
  cooling: 'Beyond',
  power: 'Education',
  kvm: 'Contact',
};

export default function Navbar({
  selectedModule,
  onSelectModule,
  onResetView,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="top-nav">
      <div className="site-container top-nav__inner">
        <button
          type="button"
          onClick={() => {
            onResetView();
            setMobileOpen(false);
          }}
          className="top-nav__brand"
          title="Reset to full rack view"
        >
          <span className="top-nav__dot" aria-hidden="true" />
          <span className="top-nav__os">MAHENDRA.OS</span>
          <span className="top-nav__sep" aria-hidden="true">
            /
          </span>
          <span className="top-nav__name">{profileData.name}</span>
        </button>

        <nav className="top-nav__desktop" aria-label="Server rack navigation">
          <ul className="top-nav__links">
            {rackModules.map((mod) => {
              const active = selectedModule === mod.id;
              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`top-nav__link-btn ${
                      active ? 'top-nav__link-btn--active' : ''
                    }`}
                    title={`${mod.hardwareName} — ${mod.label}`}
                  >
                    {menuLabels[mod.id]}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="top-nav__actions">
            <button
              type="button"
              onClick={onResetView}
              className="top-nav__reset-btn"
              title="Reset 3D camera to full rack (Esc)"
            >
              <RotateCcw size={13} />
              <span>Full Rack</span>
            </button>

            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className="top-nav__resume-btn"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </div>
        </nav>

        <div className="top-nav__mobile-controls">
          <button
            type="button"
            onClick={() => {
              onResetView();
              setMobileOpen(false);
            }}
            className="rack-icon-btn"
            aria-label="Reset full rack view"
            title="Full rack"
          >
            <RotateCcw size={15} />
          </button>
          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFilename}
            className="top-nav__resume-btn"
          >
            <Download size={14} />
            <span>CV</span>
          </a>
          <button
            type="button"
            className="rack-icon-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle rack menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="top-nav__mobile-drawer">
          {rackModules.map((mod) => {
            const active = selectedModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                className={`top-nav__mobile-btn ${
                  active ? 'top-nav__mobile-btn--active' : ''
                }`}
                onClick={() => {
                  onSelectModule(mod.id);
                  setMobileOpen(false);
                }}
              >
                <span>{mod.hardwareName}</span>
                <span className="top-nav__mobile-sub">{menuLabels[mod.id]}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
