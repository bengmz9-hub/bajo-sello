export type DesignVariant = 'studio' | 'apple';

interface VariantSwitcherProps {
  active: DesignVariant;
  onChange: (next: DesignVariant) => void;
  osReduced: boolean;
  forceFull: boolean;
  onToggleMotion: () => void;
  lenisEnabled: boolean;
  onToggleLenis: () => void;
}

export function VariantSwitcher({
  active,
  onChange,
  osReduced,
  forceFull,
  onToggleMotion,
  lenisEnabled,
  onToggleLenis
}: VariantSwitcherProps) {
  return (
    <aside
      aria-label="Selector temporal de propuesta visual"
      className="fixed right-4 bottom-4 z-50 flex flex-wrap items-center gap-1.5 rounded-full border border-white/20 bg-[#0b0d12]/92 p-1.5 text-white shadow-2xl"
    >
      <span className="hidden px-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 sm:inline">
        Vista previa A/B
      </span>

      <button
        type="button"
        onClick={() => onChange('studio')}
        aria-pressed={active === 'studio'}
        className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
          active === 'studio'
            ? 'bg-[#c81e25] text-white'
            : 'text-white/70 hover:bg-white/10 hover:text-white'
        }`}
      >
        A · Estudio
      </button>

      <button
        type="button"
        onClick={() => onChange('apple')}
        aria-pressed={active === 'apple'}
        className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
          active === 'apple'
            ? 'bg-white text-black'
            : 'text-white/70 hover:bg-white/10 hover:text-white'
        }`}
      >
        B · Apple Keynote
      </button>

      {osReduced && (
        <button
          type="button"
          onClick={onToggleMotion}
          aria-pressed={forceFull}
          className="cursor-pointer rounded-full border border-amber-300/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-200 hover:border-amber-200"
        >
          {forceFull ? 'Motion: ON' : 'Activar motion'}
        </button>
      )}

      <button
        type="button"
        onClick={onToggleLenis}
        aria-pressed={lenisEnabled}
        className="cursor-pointer rounded-full border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/80 hover:border-white/60"
      >
        {lenisEnabled ? 'Lenis: ON' : 'Lenis: OFF'}
      </button>
    </aside>
  );
}
