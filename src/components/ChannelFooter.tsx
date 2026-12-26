import { useState } from 'react';
import { CANAL } from '../data/canal';
import { SlidingButton } from './SlidingButton';

export function ChannelFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANAL.correoEditorial);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CANAL.correoEditorial}`;
    }
  };

  return (
    <>
      {/* Líneas editoriales del canal (sin líneas horizontales) */}
      <section id="lineas" className="py-14 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-9 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a62626] sm:mb-12">
            Líneas editoriales del canal
          </p>

          <div className="space-y-9 sm:space-y-12">
            {CANAL.lineasTematicas.map((linea) => (
              <div
                key={linea.id}
                className="grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5e5b54] lg:col-span-3">
                  {linea.etiqueta}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.025em] text-[#1c1d1f] sm:text-2xl lg:col-span-4">
                  {linea.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-[#5e5b54] sm:text-base lg:col-span-5">
                  {linea.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre y contacto editorial (sin líneas horizontales) */}
      <footer id="contacto" className="pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5e5b54]">
                Comunidad y buzón editorial
              </p>
              <h2 className="text-[clamp(1.7rem,4.2vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#1c1d1f]">
                Sigue cada investigación desde el primer día.
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-start">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <SlidingButton
                  label="Suscribirse en YouTube"
                  href={CANAL.youtubeSubscribeUrl}
                  external
                  variant="pill-dark"
                  className="min-h-[44px] w-full sm:w-auto"
                />
                <SlidingButton
                  label={copiedEmail ? 'Correo copiado' : CANAL.correoEditorial}
                  onClick={handleCopyEmail}
                  variant="pill-outline"
                  className="min-h-[44px] w-full sm:w-auto"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#5e5b54]">
                Propuestas de temas, documentación pública o colaboraciones editoriales.
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5b54]">
            <span>{CANAL.nombre} · YOUTUBE</span>
            <span>HISTORIA RECIENTE · PASO A PASO</span>
          </div>
        </div>
      </footer>
    </>
  );
}
