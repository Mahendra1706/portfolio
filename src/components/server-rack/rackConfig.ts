import { useEffect, useState } from 'react';

export function useReducedMotionPreference(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Warm, matte tactile studio palette inspired by industrial lab gear & retro workstations
export const RACK_PALETTE = {
  shellWarmCream: '#e7e4dc',
  shellPutty: '#d6d2c8',
  shellLightStone: '#c6c2b8',
  frameSlate: '#5c6168',
  frameCharcoal: '#3c4046',
  chassisMatteDark: '#2f3338',
  chassisRecess: '#222529',
  keycapLight: '#efece4',
  keycapAccent: '#d97f54',
  accentBlue: '#527FA8',
  accentBlueBright: '#6b9bc7',
  ledGreen: '#4e946f',
  ledAmber: '#d29346',
  copperMatte: '#b8845c',
  goldPin: '#c7a455',
};

export const RACK_DIMENSIONS = {
  width: 2.68,
  depth: 1.78,
  height: 4.78,
  railWidth: 0.13,
  innerWidth: 2.34,
};
