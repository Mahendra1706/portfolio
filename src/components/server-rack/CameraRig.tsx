import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  DEFAULT_CAMERA_POSITION,
  DEFAULT_CAMERA_TARGET,
} from '../../data/rackModules';
import { ModuleId, RackModuleMeta } from '../../types/portfolio';

interface CameraRigProps {
  modules: RackModuleMeta[];
  selectedModule: ModuleId | null;
  resetSignal: number;
  reducedMotion: boolean;
  onUserDragChange: (dragging: boolean) => void;
}

export default function CameraRig({
  modules,
  selectedModule,
  resetSignal,
  reducedMotion,
  onUserDragChange,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();
  const isAnimating = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...DEFAULT_CAMERA_POSITION));
  const desiredTarget = useRef(new THREE.Vector3(...DEFAULT_CAMERA_TARGET));

  useEffect(() => {
    const active = modules.find((m) => m.id === selectedModule);
    const aspect = size.width / Math.max(size.height, 1);

    if (active) {
      desiredPos.current.set(...active.cameraPosition);
      desiredTarget.current.set(...active.cameraTarget);
    } else {
      // Scale distance slightly on narrow viewports so the full rack always fits vertically
      const distanceScale = aspect < 0.85 ? 1.24 : aspect < 1.1 ? 1.1 : 1.0;
      desiredPos.current.set(
        DEFAULT_CAMERA_POSITION[0] * distanceScale,
        DEFAULT_CAMERA_POSITION[1],
        DEFAULT_CAMERA_POSITION[2] * distanceScale
      );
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
  }, [selectedModule, resetSignal, modules, camera, reducedMotion, size.width, size.height]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const t = 1 - Math.exp(-3.8 * delta);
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
      dampingFactor={0.045}
      rotateSpeed={0.68}
      zoomSpeed={0.75}
      enablePan={false}
      minDistance={3.2}
      maxDistance={12.0}
      minPolarAngle={Math.PI * 0.16}
      maxPolarAngle={Math.PI * 0.82}
      onStart={() => {
        isAnimating.current = false;
        onUserDragChange(true);
      }}
      onEnd={() => {
        onUserDragChange(false);
      }}
    />
  );
}
