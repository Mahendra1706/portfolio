import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Footprints,
  Gamepad2,
  GraduationCap,
  HardDrive,
  Mail,
  MapPin,
  Network,
  Terminal,
  Volleyball,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { ModuleId, ProjectItem, RackModuleMeta } from '../../types/portfolio';
import { profileData } from '../../data/profile';
import { skillCategories, technicalInterestsList } from '../../data/skills';
import { projectsData } from '../../data/projects';
import { socialLinks } from '../../data/socials';
import { experienceData } from '../../data/experience';
import { personalInterests } from '../../data/interests';
import { SocialPlatformIcon } from '../ui/PlatformIcons';

interface ModuleDetailPanelProps {
  modules: RackModuleMeta[];
  selectedModule: ModuleId | null;
  selectedProjectId: string;
  onClose: () => void;
  onSelectModule: (id: ModuleId) => void;
  onSelectProject: (id: string) => void;
}

export default function ModuleDetailPanel({
  modules,
  selectedModule,
  selectedProjectId,
  onClose,
  onSelectModule,
  onSelectProject,
}: ModuleDetailPanelProps) {
  const reducedMotion = useReducedMotion();
  const activeIndex = modules.findIndex((m) => m.id === selectedModule);
  const activeModule = activeIndex >= 0 ? modules[activeIndex] : null;

  if (!activeModule) return null;

  const goPrev = () => {
    const prev = (activeIndex - 1 + modules.length) % modules.length;
    onSelectModule(modules[prev].id);
  };

  const goNext = () => {
    const next = (activeIndex + 1) % modules.length;
    onSelectModule(modules[next].id);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.aside
        key={activeModule.id}
        className="rack-panel"
        aria-label={`${activeModule.hardwareName} — ${activeModule.label}`}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 18, y: 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <div className="rack-panel__header">
          <div className="rack-panel__badge-row">
            <span className="rack-panel__code">
              {activeModule.partNumber} · {activeModule.rackUnits}
            </span>
            <span className="rack-panel__hw">{activeModule.hardwareName}</span>
          </div>

          <div className="rack-panel__controls">
            <button
              type="button"
              onClick={goPrev}
              className="rack-icon-btn"
              aria-label="Previous rack module"
              title="Previous module"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="rack-icon-btn"
              aria-label="Next rack module"
              title="Next module"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rack-icon-btn"
              aria-label="Close module panel"
              title="Close panel (Esc)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="rack-panel__title-block">
          <h2 className="rack-panel__title">{activeModule.label}</h2>
          <p className="rack-panel__subtitle">{activeModule.summary}</p>
        </div>

        <div className="rack-panel__body">
          {activeModule.id === 'console' && <ConsolePanel />}
          {activeModule.id === 'compute' && <ComputePanel />}
          {activeModule.id === 'storage' && (
            <StoragePanel
              projects={projectsData}
              selectedProjectId={selectedProjectId}
              onSelectProject={onSelectProject}
            />
          )}
          {activeModule.id === 'network' && <NetworkPanel />}
          {activeModule.id === 'cooling' && <CoolingPanel />}
          {activeModule.id === 'power' && <PowerPanel />}
          {activeModule.id === 'kvm' && <KvmPanel />}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

function ConsolePanel() {
  return (
    <div className="panel-stack">
      <div className="console-screen-card">
        <div className="console-screen-card__bar">
          <span className="console-dot" />
          <span>MGMT_CONSOLE // PROFILE_VERIFIED</span>
        </div>
        <div className="console-screen-card__identity">
          <h3>{profileData.name}</h3>
          <p className="console-role">{profileData.positioning}</p>
          <div className="console-meta-list">
            <span>
              <MapPin size={13} />
              {profileData.location}
            </span>
            <span className="console-status-pill">
              <span className="status-pulse" />
              {profileData.status}
            </span>
          </div>
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Introduction</h4>
        <div className="panel-prose">
          {profileData.aboutIntro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Education</h4>
        <div className="mini-info-card">
          <strong>{experienceData.education.degree}</strong>
          <span>
            {experienceData.education.institution} · {experienceData.education.graduationYear}
          </span>
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Internship Focus</h4>
        <div className="chip-grid">
          {profileData.professionalObjective.map((target) => (
            <span key={target} className="hardware-chip">
              {target}
            </span>
          ))}
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Engineering Philosophy</h4>
        <ul className="compact-list">
          {profileData.engineeringPhilosophy.slice(0, 3).map((pt) => (
            <li key={pt.title}>
              <strong>{pt.title}:</strong> {pt.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ComputePanel() {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    core: true,
    exploring: true,
    tools: true,
  });

  const toggle = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="panel-stack">
      <div className="panel-block">
        <h4 className="panel-block__label">Technical Interests</h4>
        <div className="chip-grid">
          {technicalInterestsList.map((item) => (
            <span key={item} className="hardware-chip">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="accordion-stack">
        {skillCategories.map((cat) => {
          const isOpen = !!openCategories[cat.id];
          return (
            <div
              key={cat.id}
              className={`accordion-card ${
                cat.isExploration ? 'accordion-card--exploration' : ''
              }`}
            >
              <button
                type="button"
                className="accordion-card__trigger"
                onClick={() => toggle(cat.id)}
                aria-expanded={isOpen}
              >
                <div>
                  <span className="accordion-card__title">{cat.title}</span>
                  <span className="accordion-card__sub">{cat.subtitle}</span>
                </div>
                <ChevronDown
                  size={16}
                  className={`accordion-card__chevron ${isOpen ? 'is-open' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="accordion-card__body">
                  {cat.groups.map((g) => (
                    <div key={g.label} className="skill-subgroup">
                      <span className="skill-subgroup__label">{g.label}</span>
                      <div className="chip-grid">
                        {g.items.map((skill) => (
                          <span
                            key={skill}
                            className={`hardware-chip ${
                              cat.isExploration ? 'hardware-chip--accent' : ''
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StoragePanel({
  projects,
  selectedProjectId,
  onSelectProject,
}: {
  projects: ProjectItem[];
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
}) {
  const activeProject =
    projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <div className="panel-stack">
      <div className="panel-block">
        <h4 className="panel-block__label">Drive Bays (Click to Slide & Inspect)</h4>
        <div className="drive-selector-grid">
          {projects.map((proj) => {
            const active = proj.id === activeProject.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj.id)}
                className={`drive-bay-btn ${active ? 'drive-bay-btn--active' : ''}`}
                aria-pressed={active}
              >
                <span className="drive-bay-btn__code">
                  <HardDrive size={12} />
                  {proj.bayCode}
                </span>
                <span className="drive-bay-btn__name">{proj.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="project-inspector">
        <div className="project-inspector__head">
          <div>
            <span className="project-inspector__bay">{activeProject.bayCode}</span>
            <h3 className="project-inspector__title">{activeProject.name}</h3>
          </div>
          <span className="status-badge">{activeProject.status}</span>
        </div>

        <p className="project-inspector__desc">{activeProject.shortDescription}</p>

        <div className="panel-block">
          <h4 className="panel-block__label">Problem Being Solved</h4>
          <p className="panel-text">{activeProject.problemSolved}</p>
        </div>

        <div className="panel-block">
          <h4 className="panel-block__label">Technical Stack</h4>
          <div className="chip-grid">
            {activeProject.stack.map((tech) => (
              <span key={tech} className="hardware-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="panel-block">
          <h4 className="panel-block__label">Architecture</h4>
          <p className="panel-text">{activeProject.architectureSummary}</p>
          <pre className="arch-diagram" aria-label="Architecture diagram">
            {activeProject.architectureDiagram.join('\n')}
          </pre>
        </div>

        <div className="panel-block">
          <h4 className="panel-block__label">Engineering Decisions</h4>
          <ul className="compact-list">
            {activeProject.engineeringDecisions.map((dec, idx) => (
              <li key={idx}>{dec}</li>
            ))}
          </ul>
        </div>

        {activeProject.verifiedBenchmarks.length > 0 && (
          <div className="panel-block">
            <h4 className="panel-block__label">Verified Outcomes</h4>
            <div className="chip-grid">
              {activeProject.verifiedBenchmarks.map((b) => (
                <span key={b} className="hardware-chip hardware-chip--accent">
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="project-inspector__actions">
          <a
            href={activeProject.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rack-btn rack-btn--primary"
          >
            <span>Inspect on GitHub</span>
            <ExternalLink size={14} />
          </a>

          {activeProject.huggingfaceUrl && (
            <a
              href={activeProject.huggingfaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rack-btn rack-btn--secondary"
            >
              <span>Hugging Face</span>
              <ExternalLink size={14} />
            </a>
          )}

          {activeProject.demoUrl && (
            <a
              href={activeProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rack-btn rack-btn--secondary"
            >
              <span>Live Demo</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function NetworkPanel() {
  const [hoveredPort, setHoveredPort] = useState<string | null>(null);

  return (
    <div className="panel-stack">
      <div className="switch-faceplate">
        <div className="switch-faceplate__top">
          <span>
            <Network size={13} /> 6-PORT GIGABIT SOCIAL SWITCH
          </span>
          <span className="switch-faceplate__hover-readout">
            {hoveredPort
              ? `LINK READY: ${hoveredPort.toUpperCase()}`
              : 'HOVER OR CLICK A PORT'}
          </span>
        </div>

        <div className="switch-ports-grid">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target={social.isEmail ? undefined : '_blank'}
              rel={social.isEmail ? undefined : 'noopener noreferrer'}
              className="switch-port-card"
              onMouseEnter={() => setHoveredPort(social.label)}
              onMouseLeave={() => setHoveredPort(null)}
              title={`${social.label} (${social.handle})`}
            >
              <div className="switch-port-card__top">
                <span className="switch-port-card__code">{social.portCode}</span>
                <span className="switch-port-led" aria-hidden="true" />
              </div>
              <div className="switch-port-card__body">
                <SocialPlatformIcon id={social.id} size={18} />
                <div>
                  <div className="switch-port-card__label">{social.label}</div>
                  <div className="switch-port-card__handle">{social.handle}</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function CoolingPanel() {
  const getInterestIcon = (id: string) => {
    switch (id) {
      case 'volleyball':
        return <Volleyball size={18} />;
      case 'gaming':
        return <Gamepad2 size={18} />;
      case 'walking':
        return <Footprints size={18} />;
      default:
        return <Wind size={18} />;
    }
  };

  return (
    <div className="panel-stack">
      <div className="cooling-banner">
        <Wind size={16} />
        <span>Thermal balance outside the terminal — authentic downtime.</span>
      </div>

      <div className="interests-cards-stack">
        {personalInterests.map((item) => (
          <div key={item.id} className="interest-card">
            <div className="interest-card__icon">{getInterestIcon(item.id)}</div>
            <div>
              <h4 className="interest-card__title">{item.title}</h4>
              <p className="interest-card__desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PowerPanel() {
  return (
    <div className="panel-stack">
      <div className="psu-status-card">
        <div className="psu-status-card__head">
          <Zap size={15} />
          <span>CURRENT STATUS</span>
        </div>
        <p className="psu-status-card__value">{experienceData.currentStatus}</p>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Academic Foundation</h4>
        <div className="mini-info-card">
          <div className="mini-info-card__row">
            <GraduationCap size={16} />
            <strong>{experienceData.education.degree}</strong>
          </div>
          <span>
            {experienceData.education.institution} · {experienceData.education.location}
          </span>
          <span className="mini-info-card__year">
            {experienceData.education.graduationYear}
          </span>
          <p className="panel-text">{experienceData.education.notes}</p>
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Chronological Timeline</h4>
        <div className="timeline-list">
          {experienceData.timeline.map((entry) => (
            <div key={entry.id} className="timeline-item">
              <div className="timeline-item__period">{entry.period}</div>
              <div className="timeline-item__title">{entry.title}</div>
              <div className="timeline-item__org">{entry.organization}</div>
              <p className="timeline-item__desc">{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KvmPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const linkedin = socialLinks.find((s) => s.id === 'linkedin');
  const github = socialLinks.find((s) => s.id === 'github');

  return (
    <div className="panel-stack">
      <div className="kvm-card">
        <div className="kvm-card__label">
          <Terminal size={14} />
          <span>KVM DIRECT ACCESS // RESUME & CONTACT</span>
        </div>
        <p className="panel-text">
          Download the latest verified PDF resume or reach out directly regarding internships and engineering work.
        </p>

        <div className="kvm-actions">
          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFilename}
            className="rack-btn rack-btn--primary"
          >
            <Download size={15} />
            <span>Download Resume (PDF)</span>
          </a>

          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rack-btn rack-btn--secondary"
          >
            <span>Open PDF in Tab</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <div className="panel-block">
        <h4 className="panel-block__label">Direct Channels</h4>
        <div className="kvm-contact-rows">
          <div className="kvm-contact-row">
            <a href={`mailto:${profileData.email}`} className="kvm-contact-link">
              <Mail size={15} />
              <span>{profileData.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="rack-icon-btn"
              aria-label="Copy email address"
              title="Copy email"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="kvm-contact-link-card"
            >
              <SocialPlatformIcon id="linkedin" size={16} />
              <span>LinkedIn ({linkedin.handle})</span>
              <ExternalLink size={13} />
            </a>
          )}

          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="kvm-contact-link-card"
            >
              <SocialPlatformIcon id="github" size={16} />
              <span>GitHub ({github.handle})</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
