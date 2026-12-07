import { useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  ModuleId,
  ProjectItem,
  RackModuleMeta,
  SocialItem,
} from '../../types/portfolio';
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

function createConsoleScreenTexture(isSelected: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#182028';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle scanline grid
    ctx.fillStyle = 'rgba(82, 127, 168, 0.08)';
    for (let y = 0; y < canvas.height; y += 6) {
      ctx.fillRect(0, y, canvas.width, 2);
    }

    // Header bar
    ctx.fillStyle = isSelected ? '#527FA8' : '#35495e';
    ctx.fillRect(16, 16, canvas.width - 32, 28);

    ctx.fillStyle = '#f5f4f0';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText('SYS.CONSOLE // MAHENDRA GURJAR', 26, 35);

    ctx.fillStyle = '#9ec3e6';
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText('ROLE   : AI/ML ENGINEER & DEV', 24, 78);
    ctx.fillText('LOC    : AHMEDABAD, INDIA', 24, 108);

    ctx.fillStyle = '#77c79a';
    ctx.fillText('STATUS : SEEKING INTERNSHIPS', 24, 138);

    ctx.fillStyle = '#7f8c98';
    ctx.font = '400 14px "JetBrains Mono", monospace';
    ctx.fillText('> CLICK CONSOLE TO OPEN PROFILE', 24, 170);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBayLabelTexture(index: number, name: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e7e4dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#527FA8';
    ctx.fillRect(12, 16, 44, 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText(`0${index + 1}`, 21, 36);

    ctx.fillStyle = '#202124';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    const shortTitle =
      name.length > 14 ? name.split(' ')[0].toUpperCase() : name.toUpperCase();
    ctx.fillText(shortTitle, 68, 37);

    ctx.fillStyle = '#777A7C';
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText('NVMe HOT-SWAP', 14, 74);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSwitchStripTexture(socials: SocialItem[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d6d2c8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#3c4046';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText('CONSOLE', 30, 56);

    const shortCodes = ['GITHUB', 'LINKEDIN', 'HF', 'DEV.TO', 'IG', 'EMAIL'];
    socials.slice(0, 6).forEach((_, i) => {
      const cx = 195 + i * 116;
      ctx.fillStyle = '#202124';
      ctx.font = 'bold 17px "JetBrains Mono", monospace';
      ctx.fillText(shortCodes[i] || `P${i + 1}`, cx, 30);
    });

    ctx.fillStyle = '#527FA8';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText('SFP+ UPLINK', 885, 56);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
  const frontZ = depth / 2 - 0.08;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetZ = isSelected ? pullOutDistance : isHovered ? 0.045 : 0;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      1 - Math.exp(-7.5 * delta)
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

  return (
    <group
      ref={groupRef}
      position={[0, meta.yCenter, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Internal chassis body visible through open studio rack (matte warm slate) */}
      <mesh position={[0, 0, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[innerWidth - 0.1, meta.height - 0.04, depth - 0.2]} />
        <meshStandardMaterial
          color={RACK_PALETTE.shellLightStone}
          metalness={0.07}
          roughness={0.78}
        />
      </mesh>

      {/* Side chassis cooling slots visible from 3/4 rotation */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * ((innerWidth - 0.1) / 2 + 0.002), 0, -0.05]}
        >
          <boxGeometry args={[0.008, meta.height * 0.45, depth * 0.52]} />
          <meshStandardMaterial
            color={RACK_PALETTE.frameSlate}
            metalness={0.05}
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Tactile matte front bezel */}
      <mesh position={[0, 0, frontZ]} castShadow receiveShadow>
        <boxGeometry args={[innerWidth, meta.height, 0.075]} />
        <meshStandardMaterial
          color={
            isSelected || isHovered
              ? RACK_PALETTE.shellWarmCream
              : RACK_PALETTE.shellPutty
          }
          metalness={0.05}
          roughness={0.76}
        />
      </mesh>

      {/* Subtle top selection indicator strip */}
      <mesh position={[0, meta.height / 2 - 0.013, frontZ + 0.039]}>
        <boxGeometry args={[innerWidth - 0.08, 0.011, 0.006]} />
        <meshStandardMaterial
          color={
            isSelected || isHovered
              ? RACK_PALETTE.accentBlue
              : RACK_PALETTE.shellLightStone
          }
          emissive={isSelected || isHovered ? RACK_PALETTE.accentBlue : '#000000'}
          emissiveIntensity={isSelected ? 0.9 : isHovered ? 0.4 : 0}
          roughness={0.6}
        />
      </mesh>

      {/* Left & right machined matte rack handles */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * (innerWidth / 2 - 0.065), 0, frontZ + 0.056]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.028, meta.height * 0.62, 0.045]} />
            <meshStandardMaterial
              color={RACK_PALETTE.frameCharcoal}
              metalness={0.1}
              roughness={0.72}
            />
          </mesh>
        </group>
      ))}

      {/* Clean floating original-part label */}
      {(isHovered || isSelected) && (
        <Html
          position={[innerWidth / 2 + 0.16, 0, frontZ]}
          center={false}
          style={{ pointerEvents: 'none' }}
        >
          <div className="rack-floating-label">
            <span className="rack-floating-label__code">
              {meta.hardwareName.toUpperCase()}
            </span>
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

  const frontZ = RACK_DIMENSIONS.depth / 2 - 0.08;
  const getMeta = (id: ModuleId) =>
    modules.find((m) => m.id === id) as RackModuleMeta;

  return (
    <group name="server-rack-modules">
      <ConsoleModule
        meta={getMeta('console')}
        frontZ={frontZ}
        isSelected={selectedModule === 'console'}
        isHovered={hoveredModule === 'console'}
        onSelect={() => onSelectModule('console')}
        onHover={(h) => onHoverModule(h ? 'console' : null)}
      />

      <ComputeModule
        meta={getMeta('compute')}
        frontZ={frontZ}
        isSelected={selectedModule === 'compute'}
        isHovered={hoveredModule === 'compute'}
        onSelect={() => onSelectModule('compute')}
        onHover={(h) => onHoverModule(h ? 'compute' : null)}
      />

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

      <CoolingModule
        meta={getMeta('cooling')}
        frontZ={frontZ}
        isSelected={selectedModule === 'cooling'}
        isHovered={hoveredModule === 'cooling'}
        reducedMotion={reducedMotion}
        onSelect={() => onSelectModule('cooling')}
        onHover={(h) => onHoverModule(h ? 'cooling' : null)}
      />

      <PowerModule
        meta={getMeta('power')}
        frontZ={frontZ}
        isSelected={selectedModule === 'power'}
        isHovered={hoveredModule === 'power'}
        onSelect={() => onSelectModule('power')}
        onHover={(h) => onHoverModule(h ? 'power' : null)}
      />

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
  const screenTex = useMemo(
    () => createConsoleScreenTexture(isSelected),
    [isSelected]
  );

  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.14}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Recessed dark bezel frame */}
      <mesh position={[-0.26, 0, frontZ + 0.036]}>
        <boxGeometry args={[1.42, 0.42, 0.016]} />
        <meshStandardMaterial
          color={RACK_PALETTE.chassisRecess}
          metalness={0.06}
          roughness={0.78}
        />
      </mesh>

      {/* Crisp OLED LCD CanvasTexture display */}
      <mesh position={[-0.26, 0, frontZ + 0.045]}>
        <planeGeometry args={[1.32, 0.35]} />
        <meshStandardMaterial
          map={screenTex}
          emissive="#182028"
          emissiveIntensity={0.25}
          roughness={0.35}
        />
      </mesh>

      {/* Tactile rotary dial */}
      <mesh
        position={[0.64, 0.05, frontZ + 0.056]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.072, 0.078, 0.042, 24]} />
        <meshStandardMaterial
          color={RACK_PALETTE.frameCharcoal}
          metalness={0.08}
          roughness={0.72}
        />
      </mesh>

      {/* 3 mechanical tactile keycaps */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[0.64 + (i - 1) * 0.14, -0.11, frontZ + 0.048]}
          castShadow
        >
          <boxGeometry args={[0.1, 0.065, 0.028]} />
          <meshStandardMaterial
            color={
              i === 0
                ? RACK_PALETTE.keycapAccent
                : i === 1
                  ? RACK_PALETTE.accentBlue
                  : RACK_PALETTE.keycapLight
            }
            metalness={0.04}
            roughness={0.74}
          />
        </mesh>
      ))}

      {/* Service micro-USB / serial port & power LED */}
      <mesh position={[0.9, 0.1, frontZ + 0.042]}>
        <boxGeometry args={[0.09, 0.045, 0.012]} />
        <meshStandardMaterial color={RACK_PALETTE.chassisRecess} roughness={0.8} />
      </mesh>
      <mesh position={[0.9, 0.0, frontZ + 0.045]}>
        <sphereGeometry args={[0.015, 12, 12]} />
        <meshStandardMaterial
          color={RACK_PALETTE.ledGreen}
          emissive={RACK_PALETTE.ledGreen}
          emissiveIntensity={0.95}
        />
      </mesh>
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
      {/* Dual CPU socket bays with visible copper/slate heatsink fin stacks */}
      {[-0.54, 0.28].map((cx, idx) => (
        <group key={idx} position={[cx, 0, frontZ + 0.032]}>
          <mesh>
            <boxGeometry args={[0.74, 0.4, 0.022]} />
            <meshStandardMaterial
              color={RACK_PALETTE.chassisMatteDark}
              metalness={0.08}
              roughness={0.82}
            />
          </mesh>
          {/* Matte copper heatpipe bus */}
          <mesh position={[0, 0.12, 0.008]}>
            <boxGeometry args={[0.62, 0.025, 0.018]} />
            <meshStandardMaterial
              color={RACK_PALETTE.copperMatte}
              metalness={0.22}
              roughness={0.55}
            />
          </mesh>
          {/* Slotted heatsink grille fins */}
          {[-0.12, -0.05, 0.02, 0.09].map((fy, fIdx) => (
            <mesh key={fIdx} position={[0, fy, 0.01]}>
              <boxGeometry args={[0.66, 0.022, 0.016]} />
              <meshStandardMaterial
                color={RACK_PALETTE.shellLightStone}
                metalness={0.1}
                roughness={0.7}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Memory DIMM / Diagnostic status bar & physical power button */}
      <group position={[0.86, 0, frontZ + 0.04]}>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.042, 0.042, 0.018, 20]} />
          <meshStandardMaterial
            color={RACK_PALETTE.accentBlue}
            metalness={0.06}
            roughness={0.7}
          />
        </mesh>
        {[-0.02, -0.08, -0.14].map((ly, idx) => (
          <mesh key={idx} position={[0, ly, 0.004]}>
            <boxGeometry args={[0.14, 0.022, 0.01]} />
            <meshStandardMaterial
              color={idx === 0 ? RACK_PALETTE.ledGreen : RACK_PALETTE.accentBlue}
              emissive={idx === 0 ? RACK_PALETTE.ledGreen : RACK_PALETTE.accentBlue}
              emissiveIntensity={isSelected ? 1.0 : 0.55}
            />
          </mesh>
        ))}
      </group>
    </ModuleShell>
  );
}

function DriveBay({
  index,
  project,
  position,
  isModuleSelected,
  isProjectSelected,
  isHovered,
  onHover,
  onClick,
}: {
  index: number;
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
  const labelTex = useMemo(
    () => createBayLabelTexture(index, project.name),
    [index, project.name]
  );

  useFrame((_, delta) => {
    if (!bayRef.current) return;
    const targetZ = active ? 0.24 : isHovered ? 0.09 : 0;
    bayRef.current.position.z = THREE.MathUtils.lerp(
      bayRef.current.position.z,
      targetZ,
      1 - Math.exp(-8.5 * delta)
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
      {/* Matte drive caddy body */}
      <mesh castShadow receiveShadow position={[0, 0, -0.07]}>
        <boxGeometry args={[0.63, 0.28, 0.26]} />
        <meshStandardMaterial
          color={RACK_PALETTE.chassisMatteDark}
          metalness={0.08}
          roughness={0.78}
        />
      </mesh>

      {/* Drive front bezel */}
      <mesh castShadow position={[0, 0, 0.062]}>
        <boxGeometry args={[0.62, 0.27, 0.022]} />
        <meshStandardMaterial
          color={
            active || isHovered
              ? RACK_PALETTE.shellWarmCream
              : RACK_PALETTE.shellPutty
          }
          metalness={0.05}
          roughness={0.76}
        />
      </mesh>

      {/* Crisp bay sticker label */}
      <mesh position={[0.04, 0.02, 0.075]}>
        <planeGeometry args={[0.42, 0.16]} />
        <meshStandardMaterial map={labelTex} roughness={0.7} />
      </mesh>

      {/* Tactile release latch tab */}
      <mesh position={[-0.24, 0, 0.078]} castShadow>
        <boxGeometry args={[0.075, 0.2, 0.022]} />
        <meshStandardMaterial
          color={
            active ? RACK_PALETTE.accentBlue : RACK_PALETTE.keycapAccent
          }
          metalness={0.06}
          roughness={0.7}
        />
      </mesh>

      {/* Drive activity LED */}
      <mesh position={[0.25, -0.08, 0.076]}>
        <sphereGeometry args={[0.014, 10, 10]} />
        <meshStandardMaterial
          color={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
          emissive={active ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
          emissiveIntensity={active ? 1.2 : 0.75}
        />
      </mesh>

      {isHovered && (
        <Html position={[0, 0.2, 0.09]} center style={{ pointerEvents: 'none' }}>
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
  const bayCoords: [number, number][] = [
    [-0.67, 0.175],
    [0, 0.175],
    [0.67, 0.175],
    [-0.67, -0.175],
    [0, -0.175],
    [0.67, -0.175],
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
      {/* Recessed dark drive cage */}
      <mesh position={[0, 0, frontZ + 0.015]}>
        <boxGeometry args={[2.04, 0.71, 0.032]} />
        <meshStandardMaterial
          color={RACK_PALETTE.chassisRecess}
          metalness={0.05}
          roughness={0.85}
        />
      </mesh>

      {projects.slice(0, 6).map((proj, idx) => {
        const [bx, by] = bayCoords[idx];
        return (
          <DriveBay
            key={proj.id}
            index={idx}
            project={proj}
            position={[bx, by, frontZ + 0.01]}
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
  const stripTex = useMemo(() => createSwitchStripTexture(socials), [socials]);

  return (
    <ModuleShell
      meta={meta}
      isSelected={isSelected}
      isHovered={isHovered}
      pullOutDistance={0.14}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* Switch silkscreen top faceplate */}
      <mesh position={[0, 0.05, frontZ + 0.039]}>
        <planeGeometry args={[1.98, 0.18]} />
        <meshStandardMaterial map={stripTex} roughness={0.75} metalness={0.03} />
      </mesh>

      {/* Serial Console port (left) */}
      <mesh position={[-0.84, -0.02, frontZ + 0.042]}>
        <boxGeometry args={[0.14, 0.11, 0.018]} />
        <meshStandardMaterial color={RACK_PALETTE.accentBlue} roughness={0.65} />
      </mesh>

      {/* 6 real clickable RJ45 Ethernet ports with internal gold pins */}
      {socials.slice(0, 6).map((social, idx) => {
        const px = -0.56 + idx * 0.225;
        const portHover = hoveredPortId === social.id;
        return (
          <group
            key={social.id}
            position={[px, -0.025, frontZ + 0.042]}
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
            {/* Molded RJ45 port housing */}
            <mesh>
              <boxGeometry args={[0.155, 0.125, 0.02]} />
              <meshStandardMaterial
                color={
                  portHover ? RACK_PALETTE.accentBlue : RACK_PALETTE.frameCharcoal
                }
                metalness={0.1}
                roughness={0.72}
              />
            </mesh>
            {/* Inner RJ45 T-slot cavity */}
            <mesh position={[0, -0.006, 0.009]}>
              <boxGeometry args={[0.11, 0.082, 0.01]} />
              <meshStandardMaterial color="#121417" roughness={0.85} />
            </mesh>
            {/* Tiny gold RJ45 pins */}
            {[-0.03, -0.01, 0.01, 0.03].map((pinX, pIdx) => (
              <mesh key={pIdx} position={[pinX, 0.022, 0.012]}>
                <boxGeometry args={[0.008, 0.018, 0.005]} />
                <meshStandardMaterial
                  color={RACK_PALETTE.goldPin}
                  metalness={0.5}
                  roughness={0.4}
                />
              </mesh>
            ))}
            {/* Link activity LED */}
            <mesh position={[0.056, 0.048, 0.012]}>
              <sphereGeometry args={[0.011, 10, 10]} />
              <meshStandardMaterial
                color={portHover ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen}
                emissive={
                  portHover ? RACK_PALETTE.accentBlueBright : RACK_PALETTE.ledGreen
                }
                emissiveIntensity={portHover ? 1.3 : 0.85}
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

      {/* Dual SFP+ Uplink cages (right) */}
      {[0.77, 0.91].map((sx, idx) => (
        <mesh key={idx} position={[sx, -0.02, frontZ + 0.042]}>
          <boxGeometry args={[0.11, 0.11, 0.02]} />
          <meshStandardMaterial
            color={RACK_PALETTE.chassisRecess}
            metalness={0.18}
            roughness={0.68}
          />
        </mesh>
      ))}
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
    const speed = active ? 5.2 : 1.65;
    rotorRef.current.rotation.z -= delta * speed;
  });

  return (
    <group position={[x, 0, frontZ + 0.032]}>
      {/* Square matte fan frame with corner rubber mounts */}
      <mesh>
        <boxGeometry args={[0.5, 0.48, 0.024]} />
        <meshStandardMaterial
          color={RACK_PALETTE.frameCharcoal}
          metalness={0.06}
          roughness={0.8}
        />
      </mesh>
      {[
        [-0.21, 0.2],
        [0.21, 0.2],
        [-0.21, -0.2],
        [0.21, -0.2],
      ].map(([mx, my], idx) => (
        <mesh key={idx} position={[mx, my, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.01, 12]} />
          <meshStandardMaterial color={RACK_PALETTE.keycapAccent} roughness={0.8} />
        </mesh>
      ))}

      {/* Circular intake cavity */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.004]}>
        <cylinderGeometry args={[0.215, 0.215, 0.024, 32]} />
        <meshStandardMaterial color="#181a1e" roughness={0.85} />
      </mesh>

      {/* Concentric wire finger guard rings */}
      {[0.13, 0.205].map((r, idx) => (
        <mesh key={idx} position={[0, 0, 0.022]}>
          <torusGeometry args={[r, 0.006, 10, 32]} />
          <meshStandardMaterial
            color={active ? RACK_PALETTE.accentBlue : RACK_PALETTE.shellLightStone}
            metalness={0.18}
            roughness={0.62}
          />
        </mesh>
      ))}

      {/* Rotating hub + 7 curved fan blades */}
      <group ref={rotorRef} position={[0, 0, 0.008]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.022, 24]} />
          <meshStandardMaterial
            color={RACK_PALETTE.shellWarmCream}
            metalness={0.05}
            roughness={0.72}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.006]}>
          <cylinderGeometry args={[0.028, 0.028, 0.014, 20]} />
          <meshStandardMaterial
            color={active ? RACK_PALETTE.accentBlue : RACK_PALETTE.keycapAccent}
            roughness={0.7}
          />
        </mesh>
        {[0, 1, 2, 3, 4, 5, 6].map((b) => {
          const angle = (b * Math.PI * 2) / 7;
          return (
            <group key={b} rotation={[0, 0, angle]}>
              <mesh position={[0.12, 0, 0]} rotation={[0.42, 0.1, 0]}>
                <boxGeometry args={[0.135, 0.044, 0.007]} />
                <meshStandardMaterial
                  color={active ? '#5b7288' : '#4a4f57'}
                  metalness={0.08}
                  roughness={0.72}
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
      {[-0.64, 0, 0.64].map((fx) => (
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
      {[-0.49, 0.49].map((px, idx) => (
        <group key={idx} position={[px, 0, frontZ + 0.032]}>
          {/* PSU cartridge housing */}
          <mesh>
            <boxGeometry args={[0.88, 0.4, 0.024]} />
            <meshStandardMaterial
              color={RACK_PALETTE.chassisMatteDark}
              metalness={0.08}
              roughness={0.8}
            />
          </mesh>
          {/* PSU wire bail handle */}
          <mesh position={[-0.31, 0, 0.025]}>
            <boxGeometry args={[0.06, 0.28, 0.028]} />
            <meshStandardMaterial
              color={RACK_PALETTE.shellLightStone}
              metalness={0.12}
              roughness={0.7}
            />
          </mesh>
          {/* Recessed IEC power socket */}
          <mesh position={[-0.12, -0.05, 0.013]}>
            <boxGeometry args={[0.16, 0.12, 0.01]} />
            <meshStandardMaterial color="#141618" roughness={0.85} />
          </mesh>
          {/* Illuminated power rocker switch */}
          <mesh position={[0.07, -0.05, 0.017]}>
            <boxGeometry args={[0.08, 0.11, 0.015]} />
            <meshStandardMaterial
              color={RACK_PALETTE.keycapAccent}
              emissive={RACK_PALETTE.keycapAccent}
              emissiveIntensity={0.35}
              roughness={0.6}
            />
          </mesh>
          {/* Segmented LED load meter */}
          {[0, 1, 2, 3].map((b) => (
            <mesh key={b} position={[-0.14 + b * 0.07, 0.1, 0.015]}>
              <boxGeometry args={[0.048, 0.03, 0.008]} />
              <meshStandardMaterial
                color={
                  b < 2
                    ? RACK_PALETTE.ledGreen
                    : b === 2
                      ? RACK_PALETTE.accentBlue
                      : RACK_PALETTE.frameSlate
                }
                emissive={b < 3 ? RACK_PALETTE.ledGreen : '#000000'}
                emissiveIntensity={b < 3 ? 0.6 : 0}
              />
            </mesh>
          ))}
          {/* Airflow vent slots */}
          {[-0.08, 0, 0.08].map((ly, lIdx) => (
            <mesh key={lIdx} position={[0.27, ly, 0.014]}>
              <boxGeometry args={[0.22, 0.032, 0.008]} />
              <meshStandardMaterial color="#141619" roughness={0.85} />
            </mesh>
          ))}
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
      pullOutDistance={0.28}
      onSelect={onSelect}
      onHover={onHover}
    >
      {/* KVM Drawer bezel */}
      <mesh position={[0, 0, frontZ + 0.034]}>
        <boxGeometry args={[1.72, 0.2, 0.02]} />
        <meshStandardMaterial
          color={RACK_PALETTE.frameCharcoal}
          metalness={0.08}
          roughness={0.78}
        />
      </mesh>

      {/* Miniature tactile keyboard keycaps row */}
      <group position={[-0.25, 0.02, frontZ + 0.048]}>
        {[-0.45, -0.33, -0.21, -0.09, 0.03, 0.15, 0.27, 0.39].map((kx, idx) => (
          <mesh key={idx} position={[kx, 0, 0]}>
            <boxGeometry args={[0.095, 0.065, 0.016]} />
            <meshStandardMaterial
              color={
                idx === 0
                  ? RACK_PALETTE.keycapAccent
                  : RACK_PALETTE.keycapLight
              }
              roughness={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* Trackpad + physical click bar */}
      <mesh position={[0.45, 0.01, frontZ + 0.046]}>
        <boxGeometry args={[0.28, 0.11, 0.012]} />
        <meshStandardMaterial color="#272b30" roughness={0.65} />
      </mesh>

      {/* Drawer pull handle */}
      <mesh position={[0, -0.065, frontZ + 0.056]} castShadow>
        <boxGeometry args={[0.78, 0.035, 0.024]} />
        <meshStandardMaterial
          color={
            isSelected ? RACK_PALETTE.accentBlue : RACK_PALETTE.shellWarmCream
          }
          metalness={0.06}
          roughness={0.72}
        />
      </mesh>

      {/* Front USB port + LED */}
      <mesh position={[-0.78, 0, frontZ + 0.046]}>
        <boxGeometry args={[0.08, 0.04, 0.01]} />
        <meshStandardMaterial color="#121417" roughness={0.8} />
      </mesh>
      <mesh position={[0.76, 0, frontZ + 0.046]}>
        <sphereGeometry args={[0.013, 12, 12]} />
        <meshStandardMaterial
          color={RACK_PALETTE.accentBlue}
          emissive={RACK_PALETTE.accentBlue}
          emissiveIntensity={isSelected ? 1.1 : 0.7}
        />
      </mesh>
    </ModuleShell>
  );
}
