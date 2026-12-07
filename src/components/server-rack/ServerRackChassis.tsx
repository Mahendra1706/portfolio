import { useMemo } from 'react';
import * as THREE from 'three';
import { RACK_DIMENSIONS, RACK_PALETTE } from './rackConfig';

const ScrewPositionsY = [
  2.18, 1.86, 1.5, 1.18, 0.82, 0.25, -0.17, -0.56, -0.94, -1.28, -1.6, -1.96,
];

function createTopPlateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e7e4dc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#3c4046';
    ctx.font = 'bold 26px "JetBrains Mono", monospace';
    ctx.fillText('MAHENDRA.OS', 28, 56);

    ctx.fillStyle = '#527FA8';
    ctx.fillRect(238, 36, 10, 22);

    ctx.fillStyle = '#6d7278';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('42U STUDIO RACK · AI/ML SYSTEMS', 262, 54);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function ServerRackChassis() {
  const { width, depth, height, railWidth } = RACK_DIMENSIONS;
  const halfW = width / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  const nameplateTex = useMemo(() => createTopPlateTexture(), []);

  return (
    <group name="server-rack-chassis">
      {/* Top & bottom warm matte studio cap plates */}
      <mesh position={[0, halfH + 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.06, 0.11, depth + 0.06]} />
        <meshStandardMaterial
          color={RACK_PALETTE.shellWarmCream}
          metalness={0.05}
          roughness={0.78}
        />
      </mesh>
      <mesh position={[0, -halfH - 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.06, 0.11, depth + 0.06]} />
        <meshStandardMaterial
          color={RACK_PALETTE.shellWarmCream}
          metalness={0.05}
          roughness={0.78}
        />
      </mesh>

      {/* Top recessed nameplate decal */}
      <mesh position={[0, halfH + 0.055, halfD + 0.032]}>
        <planeGeometry args={[1.42, 0.075]} />
        <meshStandardMaterial map={nameplateTex} roughness={0.65} metalness={0.04} />
      </mesh>

      {/* Rubberized matte studio leveling feet */}
      {[
        [-halfW + 0.2, -halfH - 0.145, halfD - 0.2],
        [halfW - 0.2, -halfH - 0.145, halfD - 0.2],
        [-halfW + 0.2, -halfH - 0.145, -halfD + 0.2],
        [halfW - 0.2, -halfH - 0.145, -halfD + 0.2],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.1, 0.115, 0.075, 24]} />
          <meshStandardMaterial
            color={RACK_PALETTE.frameCharcoal}
            metalness={0.06}
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Open-frame 4-post studio rack (no heavy painted black side walls!) */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Front vertical rack post (matte warm stone/putty) */}
          <mesh
            position={[side * (halfW - railWidth / 2 - 0.03), 0, halfD - 0.055]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[railWidth, height - 0.02, 0.095]} />
            <meshStandardMaterial
              color={RACK_PALETTE.shellPutty}
              metalness={0.08}
              roughness={0.75}
            />
          </mesh>

          {/* Rear vertical rack post */}
          <mesh
            position={[side * (halfW - railWidth / 2 - 0.03), 0, -halfD + 0.055]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[railWidth, height - 0.02, 0.095]} />
            <meshStandardMaterial
              color={RACK_PALETTE.shellPutty}
              metalness={0.08}
              roughness={0.75}
            />
          </mesh>

          {/* Horizontal open side-truss tie bars (top, middle, bottom) so components remain visible */}
          {[halfH - 0.22, 0.08, -halfH + 0.22].map((ty, tIdx) => (
            <mesh
              key={tIdx}
              position={[side * (halfW - 0.085), ty, 0]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.055, 0.075, depth - 0.18]} />
              <meshStandardMaterial
                color={RACK_PALETTE.frameSlate}
                metalness={0.1}
                roughness={0.72}
              />
            </mesh>
          ))}

          {/* Tactile hex rack screws along front rails */}
          {ScrewPositionsY.map((sy, sIdx) => (
            <mesh
              key={sIdx}
              position={[
                side * (halfW - railWidth / 2 - 0.03),
                sy,
                halfD - 0.002,
              ]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.021, 0.021, 0.02, 6]} />
              <meshStandardMaterial
                color={RACK_PALETTE.frameSlate}
                metalness={0.22}
                roughness={0.55}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Clean rear vertical PDU / cable management spine (visible through open frame!) */}
      <mesh position={[0.76, 0, -halfD + 0.07]} castShadow>
        <boxGeometry args={[0.16, height - 0.3, 0.08]} />
        <meshStandardMaterial
          color={RACK_PALETTE.frameCharcoal}
          metalness={0.08}
          roughness={0.8}
        />
      </mesh>
      {/* Rear horizontal cross-braces */}
      {[1.55, 0.05, -1.45].map((by, idx) => (
        <mesh key={idx} position={[0, by, -halfD + 0.055]} castShadow>
          <boxGeometry args={[width - 0.24, 0.07, 0.05]} />
          <meshStandardMaterial
            color={RACK_PALETTE.shellLightStone}
            metalness={0.06}
            roughness={0.78}
          />
        </mesh>
      ))}
    </group>
  );
}
