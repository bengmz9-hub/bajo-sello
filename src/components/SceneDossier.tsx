import { useEffect, useRef, useState } from 'react';
import type { Expediente } from '../data/tipos';

interface SceneDossierProps {
  expediente: Expediente;
  reducedMotion: boolean;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function SceneDossier({ expediente, reducedMotion }: SceneDossierProps) {
  const carpeta = expediente.carpeta;
  const periodico = expediente.periodico;

  const trackRef = useRef<HTMLElement | null>(null);
  const folderRef = useRef<HTMLDivElement | null>(null);
  const paperRef = useRef<HTMLElement | null>(null);

  const [manualOpen, setManualOpen] = useState(false);
  const [folderCleared, setFolderCleared] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const folder = folderRef.current;
    const paper = paperRef.current;
    if (!track || !folder || !paper) return;

    let topOffset = 0;
    let maxScroll = 1;
    let rafId = 0;

    const measure = () => {
      const rect = track.getBoundingClientRect();
      topOffset = rect.top + window.scrollY;
      maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    };

    const sync = () => {
      rafId = 0;
      if (reducedMotion) {
        folder.style.transform = manualOpen ? 'translate3d(18%, -106%, 0) rotate(4deg)' : 'none';
        folder.style.opacity = manualOpen ? '0.2' : '1';
        folder.style.pointerEvents = manualOpen ? 'none' : 'auto';
        paper.style.transform = 'none';
        setFolderCleared(manualOpen);
        return;
      }

      const raw = Math.max(0, Math.min(1, (window.scrollY - topOffset) / maxScroll));
      const slideWindow = manualOpen ? 1 : Math.max(0, Math.min(1, (raw - 0.14) / 0.66));
      const eased = easeInOutCubic(slideWindow);
      const isMobile = window.innerWidth < 860;

      const tx = isMobile ? eased * 8 : eased * 32;
      const ty = isMobile ? -eased * 116 : -eased * 114;
      const rot = isMobile ? eased * 2 : eased * 6.5;

      folder.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) rotate(${rot.toFixed(2)}deg)`;
      folder.style.opacity = eased > 0.92 ? String(Math.max(0.12, 1 - (eased - 0.92) * 11)) : '1';
      folder.style.pointerEvents = eased > 0.55 ? 'none' : 'auto';

      if (!isMobile) {
        const paperScale = 0.96 + eased * 0.04;
        const paperTilt = -8.5 + eased * 6.5;
        paper.style.transform = `rotate(${paperTilt.toFixed(2)}deg) scale(${paperScale.toFixed(3)})`;
      } else {
        paper.style.transform = 'none';
      }

      setFolderCleared(eased > 0.65);
    };

    const requestSync = () => {
      if (!rafId) rafId = requestAnimationFrame(sync);
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        requestSync();
      }, 80);
    };

    measure();
    sync();
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion, manualOpen]);

  if (!carpeta || !periodico) return null;

  return (
    <section
      id="escena-expediente"
      ref={trackRef}
      aria-label="Escena II: Apertura de carpeta hacia la portada del expediente"
      className="scroll-track-tall desk-wood-surface relative h-[185vh] md:h-[215vh]"
    >
      <div className="scroll-sticky-stage sticky top-0 flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden px-3 pt-[68px] pb-12 sm:px-6">
        {/* Luz diagonal de ventana y viñeta sobre la mesa */}
        <div className="desk-window-shadow pointer-events-none absolute inset-0 z-20" aria-hidden="true" />

        {/* Foto de archivo asomando en la esquina inferior izquierda (como en el vídeo de referencia) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-2 z-[2] hidden w-40 bg-[#dfd7c6] p-2 pb-5 shadow-2xl md:block lg:w-48"
          style={{ transform: 'rotate(-16deg)' }}
        >
          <img
            src={periodico.fotoUrl}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full object-cover sepia-[.28] contrast-105 brightness-90"
          />
          <div className="mt-1.5 font-mono text-[9px] tracking-wider text-neutral-700">
            PK 318,681 · ARCHIVO
          </div>
        </div>

        {/* Pila central: Periódico HTML real debajo + Carpeta manila arriba */}
        <div className="relative z-10 w-full max-w-[780px]">
          <article
            ref={paperRef}
            aria-label={`Portada impresa de ${expediente.codigo}`}
            className="newspaper-sheet relative select-text p-4 will-change-transform sm:p-6 md:p-7"
          >
            {/* Franja superior azul marino institucional del banner de Bajo Sello */}
            <div className="mb-2 h-1.5 w-full bg-bs-navy" aria-hidden="true" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/70 pb-1 font-mono text-[10px] tracking-widest text-neutral-700 uppercase">
              <span>{periodico.edicion}</span>
              <span className="hidden sm:inline">ACTAS, DATOS Y HEMEROTECA SIN RUIDO</span>
              <span>{periodico.fechaPortada}</span>
            </div>

            <div className="border-b-4 border-double border-black py-2 text-center">
              <p className="m-0 font-serif text-2xl font-bold tracking-tight text-[#141210] sm:text-4xl">
                {periodico.cabecera}
              </p>
              <p className="mt-0.5 mb-0 font-mono text-[10px] tracking-[0.18em] text-neutral-700 uppercase">
                {periodico.subcabecera}
              </p>
            </div>

            <div className="border-b border-black/45 py-2.5 text-center">
              <h1 className="m-0 font-sans text-xl leading-[1.05] font-black tracking-tight text-[#12100e] uppercase sm:text-3xl">
                {periodico.titularLinea1}
                <br />
                {periodico.titularLinea2}
              </h1>
              <p className="mt-1.5 mb-0 font-serif text-xs italic text-neutral-800 sm:text-sm">
                {periodico.entradilla}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 pt-3 text-[12px] leading-relaxed text-neutral-900 sm:grid-cols-12">
              <div className="space-y-2 sm:col-span-4 sm:border-r sm:border-black/20 sm:pr-3">
                <p className="m-0 font-sans text-[11px] font-bold tracking-wide text-bs-navy uppercase">
                  {periodico.columnaIzquierdaTitulo}
                </p>
                {periodico.columnaIzquierdaParrafos.map((p, i) => (
                  <p key={i} className="m-0 font-serif text-[12px] leading-[1.45]">
                    {p}
                  </p>
                ))}
              </div>

              <figure className="m-0 sm:col-span-4">
                <img
                  src={periodico.fotoUrl}
                  width={1080}
                  height={720}
                  alt={periodico.fotoAlt}
                  loading="lazy"
                  className="aspect-[3/2] w-full border border-black/40 object-cover sepia-[.24] contrast-105"
                />
                <figcaption className="mt-1.5 font-serif text-[11px] leading-snug italic text-neutral-700">
                  {periodico.pieFoto}
                </figcaption>
              </figure>

              <div className="space-y-2 sm:col-span-4 sm:border-l sm:border-black/20 sm:pl-3">
                <p className="m-0 font-sans text-[11px] font-bold tracking-wide text-bs-seal uppercase">
                  {periodico.columnaDerechaTitulo}
                </p>
                {periodico.columnaDerechaParrafos.map((p, i) => (
                  <p key={i} className="m-0 font-serif text-[12px] leading-[1.45]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-3 hidden grid-cols-3 gap-3 border-t border-black/30 pt-2.5 md:grid">
              {periodico.resumenInferior.map((col) => (
                <div key={col.titulo}>
                  <p className="m-0 font-sans text-[10.5px] font-bold text-[#181613] uppercase">{col.titulo}</p>
                  <p className="mt-0.5 mb-0 font-serif text-[11px] leading-snug text-neutral-800">{col.texto}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t-2 border-bs-seal pt-2 font-mono text-[10.5px] text-neutral-800">
              <span>BLINDAJE LEGAL: SIN NEXO CAUSAL JUDICIAL NO PROBADO</span>
              <a href="#escena-archivo" className="font-bold text-bs-seal underline">
                Abrir vídeo, pruebas y pizarra ↓
              </a>
            </div>
          </article>

          {/* Carpeta de cartón manila deslizante (capa superior GPU) */}
          <div
            ref={folderRef}
            id="manila-folder"
            aria-hidden={folderCleared}
            className={`manila-cover rounded-sm p-5 will-change-transform sm:p-8 ${
              reducedMotion
                ? 'relative mt-4'
                : 'absolute -inset-2 z-10 md:-inset-3.5'
            }`}
            style={{ transform: 'translate3d(0, 0, 0) rotate(0deg)' }}
          >
            {/* Pestaña lateral derecha en escritorio */}
            <div
              aria-hidden="true"
              className="absolute top-12 -right-6 hidden rounded-r-md bg-gradient-to-b from-[#d5be91] to-[#b79c6d] px-1.5 py-4 font-mono text-[10px] font-bold tracking-widest text-[#463621] shadow-lg md:block"
              style={{ writingMode: 'vertical-rl' }}
            >
              {expediente.codigo}
            </div>

            <div className="flex h-full flex-col border border-[#3a2a16]/55 p-5 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <dl className="m-0 space-y-1 font-mono text-xs tracking-wide text-[#2a2015] sm:text-sm">
                  <div className="text-[11px] text-[#55422a]">{carpeta.serie}</div>
                  <div>
                    <dt className="inline text-[#5c472d]">ASUNTO: </dt>
                    <dd className="m-0 inline font-bold">{carpeta.asunto}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#5c472d]">ÁMBITO: </dt>
                    <dd className="m-0 inline font-bold">{carpeta.ambito}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#5c472d]">BALANCE: </dt>
                    <dd className="m-0 inline font-bold">{carpeta.balance}</dd>
                  </div>
                </dl>

                <span
                  aria-hidden="true"
                  className="hidden border-2 border-bs-seal px-2 py-1 font-mono text-xs font-black text-bs-seal sm:inline-block"
                  style={{ transform: 'rotate(-3deg)' }}
                >
                  BS
                </span>
              </div>

              <hr className="my-5 border-t border-[#3a2a16]/50 sm:my-7" />

              <div className="my-auto flex justify-center py-4">
                <div
                  className="manila-stamp px-6 py-2.5 font-sans text-2xl font-black tracking-[0.1em] uppercase sm:px-10 sm:py-3.5 sm:text-4xl"
                  style={{ transform: 'rotate(-2deg)' }}
                >
                  {carpeta.sello}
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#3a2a16]/35 pt-3 font-mono text-[10.5px] tracking-wider text-[#3d2e1c] uppercase">
                <span>{carpeta.pieIzquierdo}</span>
                <span>DESLIZA PARA ABRIR ↓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie discreto y control accesible para abrir/cubrir carpeta sin scroll */}
        <span className="absolute bottom-3.5 left-4 z-30 font-mono text-[11px] tracking-[0.22em] text-amber-100/75 uppercase sm:left-6">
          II · EL EXPEDIENTE
        </span>
        <div className="absolute right-4 bottom-3 z-30 sm:right-6">
          <button
            type="button"
            onClick={() => setManualOpen((v) => !v)}
            className="cursor-pointer border border-amber-100/30 bg-[#120d09]/85 px-3 py-1.5 font-mono text-[11px] text-amber-50 hover:border-amber-100/60"
          >
            {folderCleared || manualOpen ? 'Cubrir con carpeta' : 'Deslizar carpeta'}
          </button>
        </div>
      </div>
    </section>
  );
}
