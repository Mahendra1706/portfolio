import { useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { ModuleId, ProjectItem, RackModuleMeta, SocialItem } from '../../types/portfolio';
import { RACK_DIMENSIONS, RACK_PALETTE } from './rackConfig';

interface RackModulesProps {
  modules: RackModuleMeta[];
  projects: ProjectItem[];
  socials: SocialItem[];
  selectedModule: ModuleId | null;
  hoveredModule: ModuleId | null;
  selectedProjectId: string;
  reducedMotion: boolean;
  onSelectModule: (id: ModuleId) => void;
  onHoverModule: (id: ModuleId | null) => void;
  onSelectProject: (projectId: string) => void;
}

function ModuleShell({
  meta,
  isSelected,
  isHovered,
  pullOutDistance = 0.16,
  onSelect,
  onHover,
  children,
}: {
  meta: RackModuleMeta;
  isSelected: boolean;
  isHovered: boolean;
  pullOutDistance?: number;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { innerWidth, depth } = RACK_DIMENSIONS;
  const frontZ = depth / 2 - 0.1;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetZ = isSelected ? pullOutDistance : isHovered ? 0.045 : 0;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      1 - Math.exp(-10 * delta)
    );
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect();
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHover(true);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    onHover(false);
  };

  const highlightColor = isSelected
    ? RACK_PALETTE.accentBlueBright
    : isHovered
      ? RACK_PALETTE.accentBlue
      : RACK_PALETTE.aluminumMid;

  return (
    <group
      ref={groupRef}
      position={[0, meta.yCenter, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Internal chassis body */}
      <mesh position={[0, 0, -0.04]} castShadow receiveShadow>
        <boxGeometry args={[innerWidth - 0.08, meta.height - 0.04, depth - 0.24]} />
        <meshStandardMaterial
          color={RACK_PALETTE.graphiteDeep}
          metalness={0.5}
          roughness={0.52}
        />
      </mesh>

      {/* Brushed aluminum faceplate */}
      <mesh position={[0, 0, frontZ]} castShadow receiveShadow>
        <boxGeometry args={[innerWidth, meta.height, 0.07]} />
        <meshStandardMaterial
          color={isSelected || isHovered ? '#cfd4db' : RACK_PALETTE.aluminumLight}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Active/Hover top bezel accent strip */}
      <mesh position={[0, meta.height / 2 - 0.014, frontZ + 0.036]}>
        <boxGeometry args={[innerWidth - 0.06, 0.012, 0.008]} />
        <meshStandardMaterial
          color={highlightColor}
          emissive={isSelected || isHovered ? RACK_PALETTE.accentBlue : '#000000'}
          emissiveIntensity={isSelected ? 1.1 : isHovered ? 0.55 : 0}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Left & right rack ear handles */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (innerWidth / 2 - 0.055), 0, frontZ + 0.055]}
          castShadow
        >
          <boxGeometry args={[0.032, meta.height * 0.62, 0.05]} />
          <meshStandardMaterial
            color={RACK_PALETTE.aluminumDark}
            metalness={0.86}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* Floating minimalist component label on hover or selection */}
      {(isHovered || isSelected) && (
        <Html
          position={[innerWidth / 2 + 0.16, 0, frontZ]}
          center={false}
          style={{ pointerEvents: 'none' }}
        >
          <div className="rack-floating-label">
            <span className="rack-floating-label__code">{meta.unitCode}</span>
            <span className="rack-floating-label__name">{meta.label}</span>
          </div>
        </Html>
      )}

      {children}
    </group>
  );
}

export default function RackModules({
  modules,
  projects,
  socials,
  selectedModule,
  hoveredModule,
  selectedProjectId,
  reducedMotion,
  onSelectModule,
  onHoverModule,
  onSelectProject,
}: RackModulesProps) {
  const [hoveredBayId, setHoveredBayId] = useState<string | null>(null);
  const [hoveredPortId, setHoveredPortId] = useState<string | null>(null);

  const frontZ = RACK_DIMENSIONS.depth / 2 - 0.1;

  const getMeta = (id: ModuleId) =>
    modules.find((m) => m.id === id) as RackModuleMeta;

  return (
    <group name="server-rack-modules">
      {/* MODULE 01 — MANAGEMENT CONSOLE (ABOUT ME) */}
      <ConsoleModule
        meta={getMeta('console')}
        frontZ={frontZ}
        isSelected={selectedModule === 'console'}
        isHovered={hoveredModule === 'console'}
        onSelect={() => onSelectModule('console')}
        onHover={(h) => onHoverModule(h ? 'console' : null)}
      />

      {/* MODULE 02 — COMPUTE NODE (TECHNICAL EXPERTISE) */}
      <ComputeModule
        meta={getMeta('compute')}
        frontZ={frontZ}
        isSelected={selectedModule === 'compute'}
        isHovered={hoveredModule === 'compute'}
        onSelect={() => onSelectModule('compute')}
        onHover={(h) => onHoverModule(h ? 'compute' : null)}
      />

      {/* MODULE 03 — STORAGE ARRAY (PROJECT ARCHIVE) */}
      <StorageModule
        meta={getMeta('storage')}
        frontZ={frontZ}
        projects={projects}
        isSelected={selectedModule === 'storage'}
        isHovered={hoveredModule === 'storage'}
        selectedProjectId={selectedProjectId}
        hoveredBayId={hoveredBayId}
        onHoverBay={setHoveredBayId}
        onSelect={() => onSelectModule('storage')}
        onHover={(h) => onHoverModule(h ? 'storage' : null)}
        onSelectProject={(pid) => {
          onSelectModule('storage');
          onSelectProject(pid);
        }}
      />

      {/* MODULE 04 — NETWORK SWITCH (CONNECT WITH ME) */}
      <NetworkModule
        meta={getMeta('network')}
        frontZ={frontZ}
        socials={socials}
        isSelected={selectedModule === 'network'}
        isHovered={hoveredModule === 'network'}
        hoveredPortId={hoveredPortId}
        onHoverPort={setHoveredPortId}
        onSelect={() => onSelectModule('network')}
        onHover={(h) => onHoverModule(h ? 'network' : null)}
      />

      {/* MODULE 05 — COOLING SYSTEM (BEYOND THE TERMINAL) */}
      <CoolingModule
        meta={getMeta('cooling')}
        frontZ={frontZ}
        isSelected={selectedModule === 'cooling'}
        isHovered={hoveredModule === 'cooling'}
        reducedMotion={reducedMotion}
        onSelect={() => onSelectModule('cooling')}
        onHover={(h) => onHoverModule(h ? 'cooling' : null)}
      />

      {/* MODULE 06 — POWER SUPPLY (EXPERIENCE & EDUCATION) */}
      <PowerModule
        meta={getMeta('power')}
        frontZ={frontZ}
        isSelected={selectedModule === 'power'}
        isHovered={hoveredModule === 'power'}
        onSelect={() => onSelectModule('power')}
        onHover={(h) => onHoverModule(h ? 'power' : null)}
      />

      {/* MODULE 07 — MANAGEMENT KVM CONSOLE (RESUME & CONTACT) */}
      <KvmModule
        meta={getMeta('kvm')}
        frontZ={frontZ}
        isSelected={selectedModule === 'kvm'}
        isHovered={hoveredModule === 'kvm'}
        onSelect={() => onSelectModule('kvm')}
        onHover={(h) => onHoverModule(h ? 'kvm' : null)}
      />
    </group>
  );
}

function ConsoleModule({
  meta,
  frontZ,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.14}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Recessed dark OLED management screen */}
      <mesh position={[-0.22, 0, frontZ + 0.034]}>
        <boxGeometry args={[1.38, 0.36, 0.02]} />
        <meshStandardMaterial
          color="#12161c"
          metalness={0.25}
          roughness={0.18}
        />
      </mesh>
      {/* Crisp screen telemetry bar lines */}
      <mesh position={[-0.45, 0.06, frontZ + 0.046]}>
        <boxGeometry args={[0.78, 0.032, 0.004]} />
        <meshStandardMaterial
          color={RACK_PALETTE.accentBlue}
          emissive={RACK_PALETTE.accentBlue}
          emissiveIntensity={isSelected ? 1.2 : 0.65}
        />
      </mesh>
      <mesh position={[-0.55, -0.02, frontZ + 0.046]}>
        <boxGeometry args={[0.58, 0.02, 0.004]} />
        <meshStandardMaterial
          color="#8fb1d0"
          emissive="#8fb1d0"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[-0.64, -0.08, frontZ + 0.046]}>
        <boxGeometry args={[0.4, 0.018, 0.004]} />
        <meshStandardMaterial color="#586370" />
      </mesh>

      {/* Tactile rotary dial & 3 physical buttons */}
      <mesh
        position={[0.72, 0.02, frontZ + 0.05]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.075, 0.08, 0.04, 24]} />
        <meshStandardMaterial
          color={RACK_PALETTE.graphite}
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>
      {[0.92, 0.92, 0.92].map((bx, i) => (
        <mesh key={i} position={[bx, 0.09 - i * 0.09, frontZ + 0.042]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshStandardMaterial
            color={i === 0 ? RACK_PALETTE.accentBlue : RACK_PALETTE.graphite}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      ))}
    </ModuleShell>
  );
}

function ComputeModule({
  meta,
  frontZ,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.16}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Dual recessed compute blade ventilation bays */}
      {[-0.52, 0.36].map((cx, idx) => (
        <group key={idx} position={[cx, 0, frontZ + 0.033]}>
          <mesh>
            <boxGeometry args={[0.78, 0.4, 0.02]} />
            <meshStandardMaterial
              color="#1b1e23"
              metalness={0.5}
              roughness={0.55}
            />
          </mesh>
          {/* Horizontal heatsink fins */}
          {[-0.12, -0.06, 0, 0.06, 0.12].map((fy, fIdx) => (
            <mesh key={fIdx} position={[0, fy, 0.008]}>
              <boxGeometry args={[0.7, 0.018, 0.015]} />
              <meshStandardMaterial
                color={RACK_PALETTE.aluminumDark}
                metalness={0.85}
                roughness={0.26}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Status LED cluster */}
      {[0.14, 0.04, -0.06].map((ly, idx) => (
        <mesh key={idx} position={[0.92, ly, frontZ + 0.04]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial
            color={idx === 0 ? RACK_PALETTE.accentBlue : RACK_PALETTE.ledGreen}
            emissive={idx === 0 ? RACK_PALETTE.accentBlue : RACK_PALETTE.ledGreen}
            emissiveIntensity={isSelected ? 1.2 : 0.7}
          />
        </mesh>
      ))}
    </ModuleShell>
  );
}

function DriveBay({
  project,
  position,
  isModuleSelected,
  isProjectSelected,
  isHovered,
  onHover,
  onClick,
}: {
  project: ProjectItem;
  position: [number, number, number];
  isModuleSelected: boolean;
  isProjectSelected: boolean;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}) {
  const bayRef = useRef<THREE.Group>(null);
  const active = isModuleSelected && isProjectSelected;

  useFrame((_, delta) => {
    if (!bayRef.current) return;
    const targetZ = active ? 0.24 : isHovered ? 0.09 : 0;
    bayRef.current.position.z = THREE.MathUtils.lerp(
      bayRef.current.position.z,
      targetZ,
      1 - Math.exp(-12 * delta)
    );
  });

  return (
    <group
      ref={bayRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHover(false);
      }}
    >
      {/* Drive sled chassis */}
      <mesh castShadow receiveShadow position={[0, 0, -0.06]}>
        <boxGeometry args={[0.64, 0.3, 0.22]} />
        <meshStandardMaterial
          color={active ? '#343a42' : RACK_PALETTE.graphite}
          metalness={0.62}
          roughness={0.42}
        />
      </mesh>
      {/* Front drive faceplate */}
      <mesh castShadow position={[0, 0, 0.052]}>
        <boxGeometry args={[0.62, 0.28, 0.025]} />
        <meshStandardMaterial
          color={active || isHovered ? '#3b4149' : '#25292e'}
          metalness={0.55}
          roughness={0.45}
        />
      </mesh>
      {/* Brushed pull latch */}
      <mesh position={[-0.22, 0, 0.072]}>
        <boxGeometry args={[0.07, 0.2, 0.024]} />
        <meshStandardMaterial
          color={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.aluminumMid}
          metalness={0.84}
          roughness={0.25}
        />
      </mesh>
      {/* Drive activity LED */}
      <mesh position={[0.24, 0.08, 0.068]}>
        <sphereGeometry args={[0.015, 10, 10]} />
        <meshStandardMaterial
          color={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
          emissive={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
          emissiveIntensity={active ? 1.4 : 0.75}
        />
      </mesh>

      {isHovered && (
        <Html position={[0, 0.21, 0.08]} center style={{ pointerEvents: 'none' }}>
          <div className="rack-port-tooltip">{project.name}</div>
        </Html>
      )}
    </group>
  );
}

function StorageModule({
  meta,
  frontZ,
  projects,
  isSelected,
  isHovered,
  selectedProjectId,
  hoveredBayId,
  onHoverBay,
  onSelect,
  onHover,
  onSelectProject,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  projects: ProjectItem[];
  isSelected: boolean;
  isHovered: boolean;
  selectedProjectId: string;
  hoveredBayId: string | null;
  onHoverBay: (id: string | null) => void;
  onSelect: () => void;
  onHover: (h: boolean) => void;
  onSelectProject: (id: string) => void;
}) {
  // 3 columns x 2 rows of hot-swap drive bays
  const bayCoords: [number, number][] = [
    [-0.68, 0.19],
    [0, 0.19],
    [0.68, 0.19],
    [-0.68, -0.19],
    [0, -0.19],
    [0.68, -0.19],
  ];

  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.1}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Recessed bay frame */}
      <mesh position={[0, 0, frontZ + 0.015]}>
        <boxGeometry args={[2.06, 0.76, 0.03]} />
        <meshStandardMaterial color="#14161a" metalness={0.4} roughness={0.6} />
      </mesh>

      {projects.slice(0, 6).map((proj, idx) => {
        const [bx, by] = bayCoords[idx];
        return (
          <DriveBay
            key={proj.id}
            project={proj}
            position={[bx, by, frontZ + 0.015]}
            isModuleSelected={isSelected}
            isProjectSelected={selectedProjectId === proj.id}
            isHovered={hoveredBayId === proj.id}
            onHover={(h) => onHoverBay(h ? proj.id : null)}
            onClick={() => onSelectProject(proj.id)}
          />
        );
      })}
    </ModuleShell>
  );
}

function NetworkModule({
  meta,
  frontZ,
  socials,
  isSelected,
  isHovered,
  hoveredPortId,
  onHoverPort,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  socials: SocialItem[];
  isSelected: boolean;
  isHovered: boolean;
  hoveredPortId: string | null;
  onHoverPort: (id: string | null) => void;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.14}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Switch port bank bezel */}
      <mesh position={[0, 0, frontZ + 0.032]}>
        <boxGeometry args={[1.98, 0.22, 0.02]} />
        <meshStandardMaterial color="#181b20" metalness={0.5} roughness={0.5} />
      </mesh>

      {socials.slice(0, 6).map((social, idx) => {
        const px = -0.75 + idx * 0.3;
        const portHover = hoveredPortId === social.id;
        return (
          <group
            key={social.id}
            position={[px, 0, frontZ + 0.044]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
              if (social.isEmail) {
                window.location.href = social.url;
              } else {
                window.open(social.url, '_blank', 'noopener,noreferrer');
              }
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
              onHoverPort(social.id);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'auto';
              onHoverPort(null);
            }}
          >
            {/* Metallic RJ45 / SFP port shroud */}
            <mesh>
              <boxGeometry args={[0.19, 0.14, 0.028]} />
              <meshStandardMaterial
                color={portHover ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.aluminumMid}
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
            {/* Port jack cavity */}
            <mesh position={[0, -0.01, 0.012]}>
              <boxGeometry args={[0.13, 0.09, 0.012]} />
              <meshStandardMaterial color="#0d0f12" roughness={0.7} />
            </mesh>
            {/* Link status LED */}
            <mesh position={[0.06, 0.052, 0.016]}>
              <sphereGeometry args={[0.012, 10, 10]} />
              <meshStandardMaterial
                color={portHover ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
                emissive={portHover ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
                emissiveIntensity={portHover ? 1.4 : 0.8}
              />
            </mesh>

            {portHover && (
              <Html position={[0, 0.16, 0.02]} center style={{ pointerEvents: 'none' }}>
                <div className="rack-port-tooltip">
                  {social.label} · {social.handle}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </ModuleShell>
  );
}

function CoolingFan({
  x,
  frontZ,
  active,
  reducedMotion,
}: {
  x: number;
  frontZ: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rotorRef.current || reducedMotion) return;
    const speed = active ? 4.2 : 1.1;
    rotorRef.current.rotation.z -= delta * speed;
  });

  return (
    <group position={[x, 0, frontZ + 0.032]}>
      {/* Circular aluminum fan housing */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.23, 0.23, 0.03, 32]} />
        <meshStandardMaterial color="#16191d" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Outer protective ring */}
      <mesh>
        <torusGeometry args={[0.22, 0.015, 12, 32]} />
        <meshStandardMaterial
          color={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.aluminumDark}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      {/* Rotating hub + 6 precision blades */}
      <group ref={rotorRef} position={[0, 0, 0.006]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.025, 20]} />
          <meshStandardMaterial
            color={RACK_PALETTE.aluminumMid}
            metalness={0.85}
            roughness={0.24}
          />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((b) => {
          const angle = (b * Math.PI) / 3;
          return (
            <group key={b} rotation={[0, 0, angle]}>
              <mesh position={[0.115, 0, 0]} rotation={[0.35, 0, 0]}>
                <boxGeometry args={[0.15, 0.042, 0.008]} />
                <meshStandardMaterial
                  color={active ? '#46586b' : '#353a42'}
                  metalness={0.65}
                  roughness={0.35}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function CoolingModule({
  meta,
  frontZ,
  isSelected,
  isHovered,
  reducedMotion,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  isSelected: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.14}
      onSelect={onSelect}
      onHover={onHover}
    >
      {[-0.62, 0, 0.62].map((fx) => (
        <CoolingFan
          key={fx}
          x={fx}
          frontZ={frontZ}
          active={isSelected}
          reducedMotion={reducedMotion}
        />
      ))}
    </ModuleShell>
  );
}

function PowerModule({
  meta,
  frontZ,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.15}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Dual redundant PSU units */}
      {[-0.5, 0.48].map((px, idx) => (
        <group key={idx} position={[px, 0, frontZ + 0.032]}>
          <mesh>
            <boxGeometry args={[0.88, 0.42, 0.024]} />
            <meshStandardMaterial
              color="#1f2328"
              metalness={0.55}
              roughness={0.45}
            />
          </mesh>
          {/* Redundant PSU pull handle */}
          <mesh position={[-0.3, 0, 0.025]}>
            <boxGeometry args={[0.07, 0.3, 0.032]} />
            <meshStandardMaterial
              color={RACK_PALETTE.aluminumMid}
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>
          {/* Power intake grille louvers */}
          {[-0.1, -0.02, 0.06, 0.14].map((ly, lIdx) => (
            <mesh key={lIdx} position={[0.05, ly, 0.014]}>
              <boxGeometry args={[0.42, 0.025, 0.008]} />
              <meshStandardMaterial color="#101215" roughness={0.7} />
            </mesh>
          ))}
          {/* PSU status LED */}
          <mesh position={[0.35, 0.12, 0.016]}>
            <sphereGeometry args={[0.016, 12, 12]} />
            <meshStandardMaterial
              color={idx === 0 ? RACK_PALETTE.ledGreen : RACK_PALETTE.accentBlue}
              emissive={idx === 0 ? RACK_PALETTE.ledGreen : RACK_PALETTE.accentBlue}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      ))}
    </ModuleShell>
  );
}

function KvmModule({
  meta,
  frontZ,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  meta: RackModuleMeta;
  frontZ: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.22}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* KVM pull-out tray face & recessed latch */}
      <mesh position={[0, 0, frontZ + 0.032]}>
        <boxGeometry args={[1.65, 0.18, 0.02]} />
        <meshStandardMaterial
          color="#23272d"
          metalness={0.62}
          roughness={0.38}
        />
      </mesh>
      {/* Wide aluminum drawer handle */}
      <mesh position={[0, -0.01, frontZ + 0.055]}>
        <boxGeometry args={[0.88, 0.055, 0.026]} />
        <meshStandardMaterial
          color={isSelected ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.aluminumMid}
          metalness={0.86}
          roughness={0.24}
        />
      </mesh>
      {/* Front console USB / service port */}
      <mesh position={[-0.68, 0, frontZ + 0.044]}>
        <boxGeometry args={[0.09, 0.045, 0.01]} />
        <meshStandardMaterial color="#0e1013" roughness={0.6} />
      </mesh>
      {/* Status indicator */}
      <mesh position={[0.68, 0, frontZ + 0.045]}>
        <sphereGeometry args={[0.014, 12, 12]} />
        <meshStandardMaterial
          color={RACK_PALETTE.accentBlue}
          emissive={RACK_PALETTE.accentBlue}
          emissiveIntensity={isSelected ? 1.3 : 0.7}
        />
      </mesh>
    </ModuleShell>
  );
}
