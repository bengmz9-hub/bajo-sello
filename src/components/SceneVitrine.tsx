import { useEffect, useRef, useState } from 'react';
import type { Expediente } from '../data/tipos';

interface SceneVitrineProps {
  expediente: Expediente;
  reducedMotion: boolean;
}

export function SceneVitrine({ expediente, reducedMotion }: SceneVitrineProps) {
  const vitrina = expediente.vitrina;
  const trackRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const dustRef = useRef<HTMLDivElement | null>(null);

  const [visibleCallouts, setVisibleCallouts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!vitrina) return;
    const track = trackRef.current;
    if (!track) return;

    let topOffset = 0;
    let maxScroll = 1;
    let targetP = 0;
    let currentP = 0;
    let running = false;
    let rafId = 0;
    let lastTime = performance.now();

    const measure = () => {
      const rect = track.getBoundingClientRect();
      topOffset = rect.top + window.scrollY;
      maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    };

    const applyVisuals = (p: number) => {
      const isCompact = window.innerWidth < 860;
      if (reducedMotion || isCompact) {
        if (layerRef.current) layerRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
        if (beamRef.current) beamRef.current.style.transform = 'translate3d(0, 0, 0)';
        if (dustRef.current) dustRef.current.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const scale = 1 + p * 0.11;
      const tx = (p - 0.5) * -2.6;
      const ty = Math.sin(p * Math.PI) * -1.4;
      const rot = (p - 0.5) * 1.4;

      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      }
      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${((p - 0.5) * 18).toFixed(2)}%, 0, 0)`;
      }
      if (dustRef.current) {
        dustRef.current.style.transform = `translate3d(${((p - 0.5) * 10).toFixed(1)}px, ${(-p * 24).toFixed(1)}px, 0)`;
      }
    };

    const syncCallouts = (p: number) => {
      const next: Record<string, boolean> = {};
      const showAll = reducedMotion || window.innerWidth < 860;
      for (const c of vitrina.callouts) {
        next[c.id] = showAll || p >= c.triggerProgress;
      }
      setVisibleCallouts((prev) => {
        for (const k of Object.keys(next)) {
          if (prev[k] !== next[k]) return next;
        }
        return prev;
      });
    };

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.1));
      lastTime = now;
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0005) {
        currentP = targetP;
        applyVisuals(currentP);
        running = false;
        return;
      }
      const decay = 1 - Math.exp(-0.09 * 60 * dt);
      currentP += diff * decay;
      applyVisuals(currentP);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const raw = (window.scrollY - topOffset) / maxScroll;
      const clamped = Math.max(0, Math.min(1, raw));
      targetP = reducedMotion ? 0 : clamped;
      syncCallouts(clamped);

      if (reducedMotion) {
        currentP = 0;
        applyVisuals(0);
        return;
      }
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        onScroll();
      }, 80);
    };

    measure();
    applyVisuals(0);
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [vitrina, reducedMotion]);

  if (!vitrina) return null;

  return (
    <section
      id="escena-vitrina"
      ref={trackRef}
      aria-label="Escena I: La pieza en vitrina"
      className="scroll-track-tall relative bg-[#060b11] md:h-[220vh]"
    >
      <div className="scroll-sticky-stage vitrine-stage-bg relative flex flex-col items-center justify-center gap-4 overflow-hidden px-3 pt-[72px] pb-6 md:sticky md:top-0 md:h-[100svh] md:min-h-[540px] md:px-6 md:pb-5">
        <div className="vitrine-case-frame relative aspect-[16/9] w-full max-w-[1180px] overflow-hidden md:max-h-[calc(100svh-86px)]">
          <div className="vitrine-mullion" aria-hidden="true" />

          {/* Barra superior sutil de vitrina */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-10 flex items-center justify-between gap-2 border-b border-white/5 bg-black/25 px-4 py-2 font-mono text-[11px] text-slate-300/80 sm:px-6">
            <span className="truncate">{vitrina.etiquetaSuperior}</span>
            <span className="hidden text-slate-400 sm:inline">{expediente.codigo}</span>
          </div>

          {/* Escenario de imagen AVIF ligera + capas GPU */}
          <div className="absolute inset-0 z-[1] overflow-hidden">
            <div
              ref={layerRef}
              className="h-full w-full will-change-transform"
              style={{ transform: 'translate3d(0, 0, 0) scale(1)' }}
            >
              <picture>
                <source srcSet={vitrina.imagenAvif} type="image/avif" />
                <img
                  src={vitrina.imagenWebp}
                  width={1280}
                  height={720}
                  alt={vitrina.imagenAlt}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
            <div
              ref={beamRef}
              className="vitrine-spotlight-beam pointer-events-none absolute -inset-[10%] z-[2] will-change-transform"
              aria-hidden="true"
            />
            <div
              ref={dustRef}
              className="vitrine-dust-layer pointer-events-none absolute inset-0 z-[3] opacity-60 will-change-transform"
              aria-hidden="true"
            />
          </div>

          {/* Anotaciones vectoriales SVG nítidas (escritorio) */}
          <svg
            viewBox="0 0 1280 720"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[6] hidden h-full w-full md:block"
          >
            {vitrina.callouts.map((c) => {
              const isVis = Boolean(visibleCallouts[c.id]);
              const isRed = c.acento === 'rojo';
              return (
                <g
                  key={c.id}
                  id={c.id}
                  className={`callout-group ${isVis ? 'is-visible' : ''}`}
                >
                  <polyline
                    className="callout-line"
                    points={c.polylinePoints}
                    stroke={isRed ? 'rgba(239, 98, 92, 0.92)' : 'rgba(238, 243, 248, 0.86)'}
                    strokeWidth={isRed ? 1.6 : 1.3}
                  />
                  <circle
                    cx={c.anchorX}
                    cy={c.anchorY}
                    r={7}
                    fill="none"
                    stroke={isRed ? 'rgba(239, 98, 92, 0.45)' : 'rgba(238, 243, 248, 0.42)'}
                    strokeWidth={1}
                  />
                  <circle
                    cx={c.anchorX}
                    cy={c.anchorY}
                    r={3.2}
                    fill={isRed ? '#ff6f65' : '#ffffff'}
                  />
                  <text
                    x={c.textX}
                    y={c.textY}
                    textAnchor={c.textAnchor}
                    fill="#f1f5fa"
                    fontSize={23}
                    fontWeight={500}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {c.titulo}
                  </text>
                  <text
                    x={c.textX}
                    y={c.textY + 24}
                    textAnchor={c.textAnchor}
                    fill="#95a7ba"
                    fontSize={14}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {c.subtitulo}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Pie de vitrina */}
          <div className="pointer-events-none absolute right-5 bottom-3 left-6 z-[7] flex items-center justify-between gap-2 font-mono text-[11px] sm:bottom-4">
            <span className="tracking-[0.26em] text-slate-200/85 uppercase">I · LA PIEZA</span>
            <span className="hidden text-slate-400/90 lg:inline">{vitrina.notaMotor}</span>
            <span className="tracking-[0.14em] text-slate-300/80 uppercase">Desliza ↓</span>
          </div>
        </div>

        {/* Lista de anotaciones accesible y legible en móvil (<860px) */}
        <ul
          aria-label="Anotaciones técnicas de la pieza"
          className="grid w-full max-w-[1180px] grid-cols-1 gap-2 md:hidden"
        >
          {vitrina.callouts.map((c) => (
            <li
              key={c.id}
              className={`border bg-[#0d1622]/90 px-3.5 py-2.5 ${
                c.acento === 'rojo'
                  ? 'border-white/15 border-l-2 border-l-bs-seal-bright'
                  : 'border-white/15 border-l-2 border-l-slate-200'
              }`}
            >
              <div className="text-sm font-semibold text-slate-100">{c.titulo}</div>
              <div className="text-xs text-slate-400">{c.subtitulo}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
