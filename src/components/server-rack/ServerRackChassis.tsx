import { RACK_DIMENSIONS, RACK_PALETTE } from './rackConfig';

const ScrewPositionsY = [
  2.32, 2.0, 1.62, 1.25, 0.85, 0.28, -0.18, -0.58, -1.0, -1.35, -1.72, -2.08,
];

export default function ServerRackChassis() {
  const { width, depth, height, railWidth } = RACK_DIMENSIONS;
  const halfW = width / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  return (
    <group name="server-rack-chassis">
      {/* Top & bottom brushed aluminum frame plates */}
      <mesh position={[0, halfH + 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.08, 0.11, depth + 0.06]} />
        <meshStandardMaterial
          color={RACK_PALETTE.aluminumLight}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, -halfH - 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.08, 0.11, depth + 0.06]} />
        <meshStandardMaterial
          color={RACK_PALETTE.aluminumLight}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Machined leveling feet */}
      {[
        [-halfW + 0.22, -halfH - 0.15, halfD - 0.22],
        [halfW - 0.22, -halfH - 0.15, halfD - 0.22],
        [-halfW + 0.22, -halfH - 0.15, -halfD + 0.22],
        [halfW - 0.22, -halfH - 0.15, -halfD + 0.22],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.11, 0.13, 0.08, 24]} />
          <meshStandardMaterial
            color={RACK_PALETTE.graphiteDeep}
            metalness={0.65}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Side outer enclosures (matte graphite with aluminum trim) */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            position={[side * (halfW - 0.04), 0, -0.02]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.08, height, depth]} />
            <meshStandardMaterial
              color={RACK_PALETTE.graphite}
              metalness={0.55}
              roughness={0.48}
            />
          </mesh>

          {/* Vertical side ventilation slots */}
          {[-1.4, -0.7, 0, 0.7, 1.4].map((vy, vIdx) => (
            <mesh
              key={vIdx}
              position={[side * (halfW + 0.002), vy, 0.15]}
              castShadow={false}
            >
              <boxGeometry args={[0.01, 0.36, 0.86]} />
              <meshStandardMaterial
                color={RACK_PALETTE.graphiteDeep}
                metalness={0.35}
                roughness={0.68}
              />
            </mesh>
          ))}

          {/* Front vertical brushed-aluminum mounting rails */}
          <mesh
            position={[side * (halfW - railWidth / 2 - 0.06), 0, halfD - 0.06]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[railWidth, height - 0.04, 0.08]} />
            <meshStandardMaterial
              color={RACK_PALETTE.aluminumMid}
              metalness={0.86}
              roughness={0.25}
            />
          </mesh>

          {/* Mounting hex screws along rails */}
          {ScrewPositionsY.map((sy, sIdx) => (
            <mesh
              key={sIdx}
              position={[
                side * (halfW - railWidth / 2 - 0.06),
                sy,
                halfD - 0.015,
              ]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.022, 0.022, 0.025, 6]} />
              <meshStandardMaterial
                color={RACK_PALETTE.aluminumDark}
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Rear panel with recessed ventilation and power trunk */}
      <mesh position={[0, 0, -halfD + 0.04]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.16, height - 0.04, 0.08]} />
        <meshStandardMaterial
          color={RACK_PALETTE.graphiteDeep}
          metalness={0.5}
          roughness={0.55}
        />
      </mesh>

      {/* Rear spine bus bar & perforated air exhaust grilles */}
      {[-1.6, -0.8, 0, 0.8, 1.6].map((ry, rIdx) => (
        <mesh key={rIdx} position={[0, ry, -halfD - 0.004]}>
          <boxGeometry args={[1.9, 0.42, 0.015]} />
          <meshStandardMaterial
            color="#141619"
            metalness={0.35}
            roughness={0.7}
          />
        </mesh>
      ))}
      <mesh position={[0.92, 0, -halfD - 0.01]}>
        <boxGeometry args={[0.14, height - 0.45, 0.04]} />
        <meshStandardMaterial
          color={RACK_PALETTE.aluminumDark}
          metalness={0.75}
          roughness={0.32}
        />
      </mesh>

      {/* Top engraved nameplate bar */}
      <mesh position={[0, halfH + 0.055, halfD + 0.032]}>
        <boxGeometry args={[0.95, 0.055, 0.01]} />
        <meshStandardMaterial
          color={RACK_PALETTE.graphiteDeep}
          metalness={0.6}
          roughness={0.38}
        />
      </mesh>
      <mesh position={[-0.38, halfH + 0.055, halfD + 0.038]}>
        <boxGeometry args={[0.06, 0.018, 0.008]} />
        <meshStandardMaterial
          color={RACK_PALETTE.accentBlue}
          emissive={RACK_PALETTE.accentBlue}
          emissiveIntensity={0.85}
        />
      </mesh>
    </group>
  );
}
