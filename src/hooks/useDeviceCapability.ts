import { useEffect, useState } from 'react';

interface DeviceCapability {
  canUse3D: boolean;
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [state, setState] = useState<DeviceCapability>(() => {
    if (typeof window === 'undefined') {
      return { canUse3D: false, prefersReducedMotion: false, isTouchDevice: false };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    return { canUse3D: false, prefersReducedMotion: reduced, isTouchDevice: isTouch };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compute = () => {
      const reduced = motionQuery.matches;
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      const lowEnd = cores <= 4 || memory <= 4;
      const webgl = !reduced && !isMobile && !lowEnd && detectWebGL();
      setState({
        canUse3D: webgl,
        prefersReducedMotion: reduced,
        isTouchDevice: isTouch,
      });
    };

    compute();
    window.addEventListener('resize', compute, { passive: true });
    motionQuery.addEventListener('change', compute);
    return () => {
      window.removeEventListener('resize', compute);
      motionQuery.removeEventListener('change', compute);
    };
  }, []);

  return state;
}
