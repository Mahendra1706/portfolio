import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { DEFAULT_CAMERA_POSITION, DEFAULT_CAMERA_TARGET } from '../../data/rackModules';
import { ModuleId, RackModuleMeta } from '../../types/portfolio';

interface CameraRigProps {
  modules: RackModuleMeta[];
  selectedModule: ModuleId | null;
  resetSignal: number;
  reducedMotion: boolean;
}

export default function CameraRig({
  modules,
  selectedModule,
  resetSignal,
  reducedMotion,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...DEFAULT_CAMERA_POSITION));
  const desiredTarget = useRef(new THREE.Vector3(...DEFAULT_CAMERA_TARGET));

  useEffect(() => {
    const active = modules.find((m) => m.id === selectedModule);
    if (active) {
      desiredPos.current.set(...active.cameraPosition);
      desiredTarget.current.set(...active.cameraTarget);
    } else {
      desiredPos.current.set(...DEFAULT_CAMERA_POSITION);
      desiredTarget.current.set(...DEFAULT_CAMERA_TARGET);
    }

    if (reducedMotion && controlsRef.current) {
      camera.position.copy(desiredPos.current);
      controlsRef.current.target.copy(desiredTarget.current);
      controlsRef.current.update();
      isAnimating.current = false;
    } else {
      isAnimating.current = true;
    }
  }, [selectedModule, resetSignal, modules, camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const t = 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(desiredPos.current, t);
    controlsRef.current.target.lerp(desiredTarget.current, t);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.015 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.015
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={3.0}
      maxDistance={8.5}
      minPolarAngle={Math.PI * 0.18}
      maxPolarAngle={Math.PI * 0.78}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}
