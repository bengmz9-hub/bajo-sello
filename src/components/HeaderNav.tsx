import { useEffect, useRef, useState } from 'react';
import { CANAL_META } from '../data/expedientes';

interface HeaderNavProps {
  activeCaseCode: string;
  osReduced: boolean;
  forceFull: boolean;
  onToggleMotion: () => void;
}

type SceneId = 'escena-vitrina' | 'escena-expediente' | 'escena-archivo';

export function HeaderNav({
  activeCaseCode,
  osReduced,
  forceFull,
  onToggleMotion
}: HeaderNavProps) {
  const [activeScene, setActiveScene] = useState<SceneId>('escena-vitrina');
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const sync = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / max));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      const sec2 = document.getElementById('escena-expediente');
      const sec3 = document.getElementById('escena-archivo');
      if (sec3 && sec3.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        setActiveScene('escena-archivo');
      } else if (sec2 && sec2.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        setActiveScene('escena-expediente');
      } else {
        setActiveScene('escena-vitrina');
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navItems: { id: SceneId; label: string }[] = [
    { id: 'escena-vitrina', label: 'I · La pieza' },
    { id: 'escena-expediente', label: 'II · El expediente' },
    { id: 'escena-archivo', label: 'III · Pruebas y vídeo' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#070b12]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[56px] max-w-6xl items-center justify-between gap-3 px-4">
        <a
          href="#escena-vitrina"
          className="flex items-center gap-2.5 text-white no-underline"
          aria-label="Bajo Sello — Volver al inicio"
        >
          <span
            className="inline-flex h-6 items-center border-2 border-bs-seal bg-bs-paper px-1.5 font-mono text-[11px] font-black tracking-wider text-bs-seal"
            style={{ transform: 'rotate(-2deg)' }}
            aria-hidden="true"
          >
            BS
          </span>
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-slate-100">
            {CANAL_META.nombre}
          </span>
          <span className="hidden border-l border-white/15 pl-2.5 font-mono text-[11px] text-slate-400 sm:inline">
            {activeCaseCode}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Navegación de escenas" className="flex items-center gap-1 overflow-x-auto font-mono text-[11px]">
            {navItems.map((item) => {
              const isActive = activeScene === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap border px-2.5 py-1 transition-colors ${
                    isActive
                      ? 'border-bs-seal-bright bg-bs-seal/20 text-white'
                      : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {osReduced && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={forceFull}
              className="hidden cursor-pointer whitespace-nowrap border border-amber-300/35 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-amber-100 hover:border-amber-200/70 md:inline-flex"
            >
              {forceFull ? 'Animaciones: activas' : 'Activar animaciones'}
            </button>
          )}
        </div>
      </div>

      {/* Barra superior de progreso basada exclusivamente en transform (composite-only) */}
      <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-bs-seal-bright"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </header>
  );
}
