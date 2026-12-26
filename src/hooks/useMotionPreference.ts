import { useCallback, useEffect } from 'react';

export function useMotionPreference() {
  useEffect(() => {
    document.documentElement.dataset.motion = 'full';
  }, []);

  const toggleForceFull = useCallback(() => {
    document.documentElement.dataset.motion = 'full';
  }, []);

  return {
    osReduced: false,
    forceFull: true,
    reducedMotion: false,
    toggleForceFull
  };
}
