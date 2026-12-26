import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANAL } from '../data/canal';

gsap.registerPlugin(ScrollTrigger);

interface MethodSectionProps {
  reducedMotion: boolean;
}

export function MethodSection({ reducedMotion }: MethodSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const spineDesktopRef = useRef<HTMLDivElement | null>(null);
  const spineMobileRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [reachedMax, setReachedMax] = useState<number>(0);
  const [railVisible, setRailVisible] = useState<boolean>(false);

  useEffect(() => {
    if (!sectionRef.current || !timelineWrapRef.current) return;

    if (reducedMotion) {
      if (spineDesktopRef.current) spineDesktopRef.current.style.transform = 'scaleY(1)';
      if (spineMobileRef.current) spineMobileRef.current.style.transform = 'scaleY(1)';
      setReachedMax(CANAL.metodoPasos.length - 1);
      return;
    }

    const ctx = gsap.context(() => {
      const setDesktopSpine = spineDesktopRef.current
        ? gsap.quickSetter(spineDesktopRef.current, 'scaleY')
        : null;
      const setMobileSpine = spineMobileRef.current
        ? gsap.quickSetter(spineMobileRef.current, 'scaleY')
        : null;

      // Relleno continuo de la espina vertical roja en GPU (scaleY: 0 -> 1)
      ScrollTrigger.create({
        trigger: timelineWrapRef.current,
        start: 'top 58%',
        end: 'bottom 52%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          setDesktopSpine?.(p);
          setMobileSpine?.(p);
        }
      });

      // Visibilidad contextual del índice lateral derecho (solo dentro de #metodo)
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 45%',
        end: 'bottom 55%',
        onToggle: (self) => setRailVisible(self.isActive)
      });

      // Foco editorial progresivo por cada uno de los 8 pasos
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        ScrollTrigger.create({
          trigger: row,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => {
            setActiveIndex(idx);
            setReachedMax((prev) => Math.max(prev, idx));
          },
          onEnterBack: () => setActiveIndex(idx)
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const jumpToStep = (idx: number) => {
    const el = rowRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center'
    });
  };

  return (
    <section id="metodo" ref={sectionRef} className="relative py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl sm:mb-20 lg:mx-auto lg:text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#a62626]">
            Cómo trabajamos
          </p>
          <h2 className="mt-3.5 text-[clamp(1.75rem,3.8vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#1c1d1f] sm:mt-4">
            Ocho pasos detrás de cada investigación.
          </h2>
        </div>

        {/* Escenario de espina vertical arquitectónica (texto editorial puro, sin tarjetas) */}
        <div ref={timelineWrapRef} className="relative">
          {/* Espina vertical central en escritorio (>= 1024px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-[1px] -translate-x-1/2 bg-[#c9c4b8]/75 lg:block"
          >
            <div
              ref={spineDesktopRef}
              className="-ml-[0.25px] h-full w-[1.5px] origin-top bg-[#a62626]"
              style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          {/* Espina vertical izquierda en móvil/tablet (< 1024px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-2.5 w-[1px] bg-[#c9c4b8]/75 lg:hidden"
          >
            <div
              ref={spineMobileRef}
              className="-ml-[0.25px] h-full w-[1.5px] origin-top bg-[#a62626]"
              style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <ol className="space-y-12 sm:space-y-16 lg:space-y-24">
            {CANAL.metodoPasos.map((item, idx) => {
              const textOnRight = idx % 2 === 0;
              const isActive = reducedMotion || activeIndex === idx;
              const isReached = reducedMotion || idx <= reachedMax || idx <= activeIndex;

              return (
                <li
                  key={item.step}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="method-step-row relative pl-9 lg:pl-0"
                >
                  {/* Nodo rombo izquierdo en móvil/tablet */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1.5 left-[6.5px] h-2 w-2 rotate-45 border border-[#a62626] transition-all duration-300 lg:hidden ${
                      isActive
                        ? 'scale-125 bg-[#a62626]'
                        : isReached
                          ? 'bg-[#a62626]'
                          : 'bg-[#efece6]'
                    }`}
                  />

                  {/* Nodo rombo + rama horizontal fina en escritorio */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#a62626] transition-all duration-300 lg:block ${
                      isActive
                        ? 'scale-125 bg-[#a62626]'
                        : isReached
                          ? 'bg-[#a62626]'
                          : 'bg-[#efece6]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 hidden h-[1px] w-9 bg-[#a62626] transition-transform duration-300 lg:block ${
                      textOnRight ? 'left-1/2 origin-left' : 'right-1/2 origin-right'
                    }`}
                    style={{
                      transform: isActive
                        ? 'scaleX(1)'
                        : isReached
                          ? 'scaleX(0.45)'
                          : 'scaleX(0)'
                    }}
                  />

                  {/* Layout móvil/tablet: flujo limpio a la derecha de la espina */}
                  <div
                    className={`space-y-2 transition-opacity duration-300 lg:hidden ${
                      isActive ? 'opacity-100' : isReached ? 'opacity-85' : 'opacity-55'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#a62626]">
                      {item.step} · {item.tag}
                    </p>
                    <h3 className="text-[clamp(1.3rem,5vw,1.7rem)] leading-[1.14] font-semibold tracking-[-0.025em] text-[#1c1d1f]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5e5b54] sm:text-base">
                      {item.body}
                    </p>
                    <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5b54]">
                      {item.metric}
                    </p>
                  </div>

                  {/* Layout escritorio: 2 columnas alternas con numeral monumental opuesto */}
                  <div className="hidden lg:grid lg:grid-cols-2 lg:items-center lg:gap-24">
                    {/* Columna izquierda */}
                    <div
                      className={`text-right transition-all duration-500 ${
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : isReached
                            ? 'translate-y-0 opacity-55'
                            : 'translate-y-2 opacity-30'
                      }`}
                    >
                      {textOnRight ? (
                        <div>
                          <div
                            className={`text-[clamp(3.6rem,5.4vw,5.2rem)] leading-none font-bold tracking-[-0.06em] transition-colors duration-500 select-none ${
                              isActive
                                ? 'text-[#1c1d1f]'
                                : isReached
                                  ? 'text-[#9e988c]'
                                  : 'text-[#d6d0c4]'
                            }`}
                          >
                            {item.step}
                          </div>
                          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5e5b54]">
                            {item.metric}
                          </p>
                        </div>
                      ) : (
                        <div className="ml-auto max-w-md">
                          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#a62626]">
                            {item.step} · {item.tag}
                          </p>
                          <h3 className="mt-2.5 text-[clamp(1.45rem,2.2vw,2rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#1c1d1f]">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-[#5e5b54]">
                            {item.body}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Columna derecha */}
                    <div
                      className={`text-left transition-all duration-500 ${
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : isReached
                            ? 'translate-y-0 opacity-55'
                            : 'translate-y-2 opacity-30'
                      }`}
                    >
                      {textOnRight ? (
                        <div className="max-w-md">
                          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#a62626]">
                            {item.step} · {item.tag}
                          </p>
                          <h3 className="mt-2.5 text-[clamp(1.45rem,2.2vw,2rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#1c1d1f]">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-[#5e5b54]">
                            {item.body}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <div
                            className={`text-[clamp(3.6rem,5.4vw,5.2rem)] leading-none font-bold tracking-[-0.06em] transition-colors duration-500 select-none ${
                              isActive
                                ? 'text-[#1c1d1f]'
                                : isReached
                                  ? 'text-[#9e988c]'
                                  : 'text-[#d6d0c4]'
                            }`}
                          >
                            {item.step}
                          </div>
                          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5e5b54]">
                            {item.metric}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Índice lateral contextual (solo escritorio xl+ y solo mientras #metodo está en pantalla) */}
      <nav
        aria-label="Saltar a un paso del método"
        className={`fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-300 xl:flex ${
          railVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {CANAL.metodoPasos.map((item, idx) => {
          const active = activeIndex === idx;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => jumpToStep(idx)}
              aria-label={`Ir al paso ${item.step}: ${item.tag}`}
              aria-current={active ? 'step' : undefined}
              className="group flex cursor-pointer items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.16em] transition-opacity duration-200 ${
                  active
                    ? 'text-[#a62626] opacity-100'
                    : 'text-[#5e5b54] opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.step}
              </span>
              <span
                className={`block h-[1.5px] transition-all duration-300 ${
                  active
                    ? 'w-5 bg-[#a62626]'
                    : 'w-2.5 bg-[#c9c4b8] group-hover:w-4 group-hover:bg-[#5e5b54]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </section>
  );
}
