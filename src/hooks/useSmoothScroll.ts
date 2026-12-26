import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !isFinePointer) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    // Reloj único: autoRaf: false para que solo GSAP ticker dirija los frames.
    // respectReducedMotion: false porque este bloque solo corre cuando el usuario
    // no tiene reducedMotion o ha activado explícitamente Motion: ON (?motion=full).
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.075,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
      respectReducedMotion: false
    });

    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    // prioritize = true: Lenis actualiza la posición antes de que GSAP mute estilos
    gsap.ticker.add(update, false, true);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      gsap.ticker.remove(update);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToTarget = useCallback(
    (selector: string) => {
      const el = document.querySelector(selector);
      if (!(el instanceof HTMLElement)) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return { scrollToTarget };
}
