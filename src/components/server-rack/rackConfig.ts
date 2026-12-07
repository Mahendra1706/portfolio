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

export const RACK_PALETTE = {
  aluminumLight: '#d8dadf',
  aluminumMid: '#b9bec6',
  aluminumDark: '#8c929c',
  graphite: '#2c3036',
  graphiteDeep: '#1d2024',
  charcoal: '#202124',
  accentBlue: '#527FA8',
  accentBlueBright: '#6b9bc7',
  ledGreen: '#4f8f6e',
  ledAmber: '#c28b42',
  copperAccent: '#9b7152',
};

export const RACK_DIMENSIONS = {
  width: 2.74,
  depth: 1.86,
  height: 5.05,
  railWidth: 0.14,
  innerWidth: 2.38,
};
