import { useCallback, useState } from 'react';
import { ModuleId } from './types/portfolio';
import { projectsData } from './data/projects';
import Navbar from './components/sections/Navbar';
import HeroRackSection from './components/sections/HeroRackSection';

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

  const handleSelectFromNav = useCallback((id: ModuleId) => {
    setSelectedModule((prev) => (prev === id ? id : id));
  }, []);

  return (
    <div className="os-shell os-shell--rack-only">
      <Navbar
        selectedModule={selectedModule}
        onSelectModule={handleSelectFromNav}
        onResetView={handleResetView}
      />
      <main className="rack-main">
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
      </main>
    </div>
  );
}
