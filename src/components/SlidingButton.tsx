import type { MouseEventHandler } from 'react';

interface SlidingButtonProps {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  external?: boolean;
  variant?:
    | 'studio-dashed'
    | 'studio-solid'
    | 'apple-primary'
    | 'apple-ghost'
    | 'apple-dark'
    | 'apple-light'
    | 'pill-seal'
    | 'pill-dark'
    | 'pill-outline';
  className?: string;
}

export function SlidingButton({
  label,
  href,
  onClick,
  external = false,
  variant = 'studio-dashed',
  className = ''
}: SlidingButtonProps) {
  const variantClasses: Record<NonNullable<SlidingButtonProps['variant']>, string> = {
    'studio-dashed':
      'relative inline-flex items-center justify-center px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#171614] hover:text-[#b81d24]',
    'studio-solid':
      'relative inline-flex items-center justify-center bg-[#b81d24] px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#99171d]',
    'apple-primary':
      'relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium tracking-[-0.01em] text-black hover:bg-neutral-200',
    'apple-ghost':
      'relative inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white hover:border-white/55',
    'apple-dark':
      'relative inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white hover:bg-neutral-800',
    'apple-light':
      'relative inline-flex items-center justify-center rounded-full bg-neutral-200 px-6 py-3 text-sm font-medium tracking-[-0.01em] text-[#111111] hover:bg-neutral-300',
    'pill-seal':
      'relative inline-flex items-center justify-center rounded-full bg-[#a62626] px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white hover:bg-[#8c1f1f]',
    'pill-dark':
      'relative inline-flex items-center justify-center rounded-full bg-[#1c1d1f] px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white hover:bg-[#323438]',
    'pill-outline':
      'relative inline-flex items-center justify-center rounded-full border border-[#c9c4b8] bg-transparent px-6 py-3 text-sm font-medium tracking-[-0.01em] text-[#1c1d1f] hover:border-[#1c1d1f]'
  };

  const inner = (
    <>
      {variant === 'studio-dashed' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="calc(100% - 1px)"
            height="calc(100% - 1px)"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        </svg>
      )}
      <span className="sliding-btn-clip">
        <span className="sliding-btn-text sliding-btn-text-static">{label}</span>
        <span className="sliding-btn-text sliding-btn-text-hover" aria-hidden="true">
          {label}
        </span>
      </span>
    </>
  );

  const combinedClass = `sliding-btn cursor-pointer select-none ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={combinedClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedClass}>
      {inner}
    </button>
  );
}
