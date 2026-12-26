import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionPreference } from './hooks/useMotionPreference';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { Act0Surveillance } from './components/Act0Surveillance';
import { HeroDeclassify } from './components/HeroDeclassify';
import { VideoShowcase } from './components/VideoShowcase';
import { MethodSection } from './components/MethodSection';
import { ChannelFooter } from './components/ChannelFooter';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const { osReduced, forceFull, reducedMotion, toggleForceFull } = useMotionPreference();
  const { scrollToTarget } = useSmoothScroll(reducedMotion);

  useEffect(() => {
    if (!rootRef.current || !progressRef.current) return;

    const ctx = gsap.context(() => {
      const setBar = gsap.quickSetter(progressRef.current, 'scaleX');
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => setBar(self.progress)
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="paper-grain-layer relative min-h-screen bg-[#efece6] text-[#1c1d1f] selection:bg-[#a62626] selection:text-white"
    >
      <Navbar
        osReduced={osReduced}
        forceFull={forceFull}
        onToggleMotion={toggleForceFull}
        onNavigate={scrollToTarget}
      />

      {/* Indicador discreto de progreso global (composite-only scaleX) */}
      <div
        className="fixed bottom-6 left-6 z-30 hidden items-center gap-3 xl:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5e5b54]">
          ARCHIVO
        </span>
        <div className="h-[2px] w-20 overflow-hidden bg-[#c9c4b8]">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#a62626]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      <main>
        <Act0Surveillance reducedMotion={reducedMotion} />
        <HeroDeclassify
          reducedMotion={reducedMotion}
          onToggleMotion={toggleForceFull}
          onNavigate={scrollToTarget}
        />
        <VideoShowcase reducedMotion={reducedMotion} />
        <MethodSection reducedMotion={reducedMotion} />
      </main>

      <ChannelFooter />
    </div>
  );
}

export default App;
