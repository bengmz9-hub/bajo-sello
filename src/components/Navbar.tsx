import { useEffect, useRef, useState } from 'react';
import { CANAL } from '../data/canal';
import { SlidingButton } from './SlidingButton';

interface NavbarProps {
  osReduced: boolean;
  forceFull: boolean;
  onToggleMotion: () => void;
  onNavigate: (selector: string) => void;
}

const NAV_ITEMS = [
  { label: 'Expediente', target: '#inicio' },
  { label: 'Vídeos', target: '#estreno' },
  { label: 'Método', target: '#metodo' },
  { label: 'Contacto', target: '#contacto' }
] as const;

export function Navbar({ osReduced, forceFull, onToggleMotion, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const handleNav = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 right-0 left-0 z-40 bg-[#efece6]/96 pt-[env(safe-area-inset-top)] backdrop-blur-xs"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <button
          type="button"
          onClick={() => handleNav('#prologo')}
          className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-left text-[#1c1d1f]"
        >
          <img
            src={CANAL.avatarUrl}
            alt="Bajo Sello"
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="text-sm font-semibold tracking-[-0.01em]">{CANAL.nombre}</span>
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-xs font-medium text-[#5e5b54] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleNav(item.target)}
              className="cursor-pointer transition-colors hover:text-[#1c1d1f]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {osReduced && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={forceFull}
              className="hidden cursor-pointer rounded-full border border-[#c9c4b8] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5e5b54] transition-colors hover:border-[#1c1d1f] hover:text-[#1c1d1f] sm:inline-flex"
            >
              {forceFull ? 'Animaciones: ON' : 'Activar animaciones'}
            </button>
          )}

          <SlidingButton
            label="Suscribirse"
            href={CANAL.youtubeSubscribeUrl}
            external
            variant="pill-dark"
            className="px-3.5 py-1.5 text-xs sm:px-4"
          />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9c4b8] text-[#1c1d1f] transition-colors hover:border-[#1c1d1f] md:hidden"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="4" y1="4" x2="14" y2="14" />
                  <line x1="14" y1="4" x2="4" y2="14" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="15" y2="6" />
                  <line x1="3" y1="12" x2="15" y2="12" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegación móvil"
          className="border-b border-[#c9c4b8] bg-[#efece6] px-4 pt-2 pb-4 shadow-[0_12px_28px_rgba(28,29,31,0.08)] md:hidden"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNav(item.target)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between px-2 text-left text-sm font-medium text-[#1c1d1f] hover:text-[#a62626]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5b54]">
                  ↓
                </span>
              </button>
            ))}

            {osReduced && (
              <button
                type="button"
                onClick={() => {
                  onToggleMotion();
                  setMenuOpen(false);
                }}
                aria-pressed={forceFull}
                className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-[#c9c4b8] px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5e5b54]"
              >
                {forceFull ? 'Animaciones: ON' : 'Activar animaciones'}
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
