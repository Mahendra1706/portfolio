import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { ModuleId, ProjectItem, RackModuleMeta, SocialItem } from '../../types/portfolio';
import { DEFAULT_CAMERA_POSITION } from '../../data/rackModules';
import { isWebGLAvailable, useReducedMotionPreference } from './rackConfig';
import ServerRackChassis from './ServerRackChassis';
import RackModules from './RackModules';
import CameraRig from './CameraRig';
import RackFallback2D from './RackFallback2D';

interface RackErrorBoundaryState {
  hasError: boolean;
}

class RackErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  RackErrorBoundaryState
> {
  state: RackErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RackErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface RackCanvasProps {
  modules: RackModuleMeta[];
  projects: ProjectItem[];
  socials: SocialItem[];
  selectedModule: ModuleId | null;
  hoveredModule: ModuleId | null;
  selectedProjectId: string;
  resetSignal: number;
  onSelectModule: (id: ModuleId | null) => void;
  onHoverModule: (id: ModuleId | null) => void;
  onSelectProject: (id: string) => void;
}

export default function RackCanvas({
  modules,
  projects,
  socials,
  selectedModule,
  hoveredModule,
  selectedProjectId,
  resetSignal,
  onSelectModule,
  onHoverModule,
  onSelectProject,
}: RackCanvasProps) {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  const fallback = (
    <RackFallback2D
      modules={modules}
      projects={projects}
      socials={socials}
      selectedModule={selectedModule}
      selectedProjectId={selectedProjectId}
      onSelectModule={(id) => onSelectModule(id)}
      onSelectProject={onSelectProject}
    />
  );

  if (webglReady === false) {
    return fallback;
  }

  return (
    <div className="rack-canvas-shell">
      {!sceneLoaded && (
        <div className="rack-loader" aria-live="polite">
          <div className="rack-loader__pulse" />
          <span>Initializing 3D Rack Hardware…</span>
        </div>
      )}

      {webglReady && (
        <RackErrorBoundary fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{
              position: DEFAULT_CAMERA_POSITION,
              fov: 38,
              near: 0.1,
              far: 50,
            }}
            onCreated={() => setSceneLoaded(true)}
            onPointerMissed={() => onSelectModule(null)}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#F5F4F0']} />

            {/* Studio lighting rig */}
            <ambientLight intensity={0.62} />
            <directionalLight
              position={[4.5, 6.5, 5.5]}
              intensity={1.35}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-near={1}
              shadow-camera-far={20}
              shadow-camera-left={-4}
              shadow-camera-right={4}
              shadow-camera-top={4}
              shadow-camera-bottom={-4}
              shadow-bias={-0.0004}
            />
            <directionalLight position={[-5, 2, 3]} intensity={0.55} color="#eef3f8" />
            <directionalLight position={[0, -3, -4]} intensity={0.35} color="#f5f4f0" />

            {/* Self-contained studio softboxes (no external HDR CDN dependency) */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 4, 0, 0]}>
                <Lightformer
                  form="rect"
                  intensity={1.8}
                  color="#ffffff"
                  scale={[8, 4, 1]}
                  position={[0, 4, 4]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.1}
                  color="#e7eef6"
                  scale={[5, 8, 1]}
                  position={[-5, 1, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                />
                <Lightformer
                  form="rect"
                  intensity={0.9}
                  color="#f6f4ef"
                  scale={[5, 8, 1]}
                  position={[5, 1, 2]}
                  rotation={[0, -Math.PI / 2, 0]}
                />
              </group>
            </Environment>

            <Suspense fallback={null}>
              <group position={[0, -0.05, 0]}>
                <ServerRackChassis />
                <RackModules
                  modules={modules}
                  projects={projects}
                  socials={socials}
                  selectedModule={selectedModule}
                  hoveredModule={hoveredModule}
                  selectedProjectId={selectedProjectId}
                  reducedMotion={reducedMotion}
                  onSelectModule={(id) => onSelectModule(id)}
                  onHoverModule={onHoverModule}
                  onSelectProject={onSelectProject}
                />
              </group>

              <ContactShadows
                position={[0, -2.74, 0]}
                opacity={0.34}
                scale={8.5}
                blur={2.1}
                far={4.5}
              />
            </Suspense>

            <CameraRig
              modules={modules}
              selectedModule={selectedModule}
              resetSignal={resetSignal}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </RackErrorBoundary>
      )}
    </div>
  );
}
