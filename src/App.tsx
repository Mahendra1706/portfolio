import { useCallback, useState } from 'react';
import { ModuleId } from './types/portfolio';
import { projectsData } from './data/projects';
import Navbar from './components/sections/Navbar';
import HeroRackSection from './components/sections/HeroRackSection';
import EngineeringPhilosophySection from './components/sections/EngineeringPhilosophySection';
import SelectedProjectsSection from './components/sections/SelectedProjectsSection';
import CurrentlyExploringSection from './components/sections/CurrentlyExploringSection';
import EducationExperienceSection from './components/sections/EducationExperienceSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/sections/Footer';

export default function App() {
  const [selectedModule, setSelectedModule] = useState<ModuleId | null>(null);
  const [hoveredModule, setHoveredModule] = useState<ModuleId | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projectsData[0].id
  );
  const [resetSignal, setResetSignal] = useState(0);

  const handleResetView = useCallback(() => {
    setSelectedModule(null);
    setHoveredModule(null);
    setResetSignal((n) => n + 1);
  }, []);

  const handleInspectProjectInRack = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setSelectedModule('storage');
    const el = document.getElementById('rack');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="os-shell">
      <Navbar />
      <main>
        <HeroRackSection
          selectedModule={selectedModule}
          hoveredModule={hoveredModule}
          selectedProjectId={selectedProjectId}
          resetSignal={resetSignal}
          onSelectModule={setSelectedModule}
          onHoverModule={setHoveredModule}
          onSelectProject={setSelectedProjectId}
          onResetView={handleResetView}
        />
        <EngineeringPhilosophySection />
        <SelectedProjectsSection onInspectInRack={handleInspectProjectInRack} />
        <CurrentlyExploringSection />
        <EducationExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
