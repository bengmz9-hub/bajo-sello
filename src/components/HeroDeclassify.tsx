import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANAL } from '../data/canal';
import { VIDEOS } from '../data/videos';
import { SlidingButton } from './SlidingButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroDeclassifyProps {
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onNavigate: (selector: string) => void;
}

const ORBIT_SLOTS = [
  'lg:absolute lg:top-0 lg:left-0 lg:w-[31.5%]',
  'lg:absolute lg:top-0 lg:left-[34.25%] lg:w-[31.5%]',
  'lg:absolute lg:top-0 lg:right-0 lg:w-[31.5%]',
  'lg:absolute lg:bottom-0 lg:left-[5%] lg:w-[41%]',
  'lg:absolute lg:bottom-0 lg:right-[5%] lg:w-[41%]'
];

const ORBIT_PATHS = [
  'M 445 220 L 445 190 L 189 190 L 189 152',
  'M 600 220 L 600 152',
  'M 755 220 L 755 190 L 1011 190 L 1011 152',
  'M 465 380 L 465 412 L 306 412 L 306 448',
  'M 735 380 L 735 412 L 894 412 L 894 448'
];

export function HeroDeclassify({
  reducedMotion,
  onToggleMotion,
  onNavigate
}: HeroDeclassifyProps) {
  const trackRef = useRef<HTMLElement | null>(null);

  const featured = VIDEOS.find((v) => v.destacado) ?? VIDEOS[0];
  const doc = featured.desclasificacion;

  useEffect(() => {
    if (!trackRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)'
        },
        (context) => {
          if (!trackRef.current) return;

          const cards = gsap.utils.toArray<HTMLElement>('.orbit-card');
          const connectors = gsap.utils.toArray<SVGPathElement>('.orbit-connector');

          // ----------------------------------------------------------------
          // MÓVIL / TABLET (< 1024px): desclasificación real por tarjeta al
          // entrar en pantalla (evita que los tachones queden bloqueados)
          // ----------------------------------------------------------------
          if (context.conditions?.isMobile) {
            cards.forEach((card) => {
              const scan = card.querySelector<HTMLElement>('.card-scan-sweep');
              const bars = card.querySelectorAll<HTMLElement>('.redaction-bar');
              if (scan) gsap.set(scan, { yPercent: 0, opacity: 0 });
              gsap.set(bars, { scaleX: 1 });

              const cardTl = gsap.timeline({
                scrollTrigger: {
                  trigger: card,
                  start: 'top 84%',
                  once: true
                }
              });

              if (scan) {
                cardTl
                  .to(scan, { opacity: 1, duration: 0.06, ease: 'none' }, 0.05)
                  .to(scan, { yPercent: 100, duration: 0.68, ease: 'power1.inOut' }, 0.08)
                  .to(scan, { opacity: 0, duration: 0.12, ease: 'none' }, 0.76);
              }

              if (bars.length > 0) {
                cardTl.to(
                  bars,
                  { scaleX: 0, duration: 0.48, stagger: 0.18, ease: 'power2.inOut' },
                  0.18
                );
              }
            });
            return;
          }

          if (!context.conditions?.isDesktop) return;

        // Estados iniciales de la pantalla unificada (solo transform + opacity + strokeDashoffset)
        gsap.set('.phase-unified', { autoAlpha: 0, y: 0 });
        gsap.set('.poi-ref-tag', { opacity: 0, y: 8 });
        gsap.set('.poi-bbox', { scale: 0.96, opacity: 0 });
        gsap.set(cards, { opacity: 0, y: 12 });

        connectors.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        cards.forEach((card) => {
          const scan = card.querySelector<HTMLElement>('.card-scan-sweep');
          const bars = card.querySelectorAll<HTMLElement>('.redaction-bar');
          if (scan) gsap.set(scan, { yPercent: 0, opacity: 0 });
          gsap.set(bars, { scaleX: 1 });
        });

        // Cascada temporal rápida (01 -> 05 con ~110 ms de diferencia, sin exigir scroll continuo)
        const cascadeTl = gsap.timeline({ paused: true });

        cascadeTl
          .to('.poi-ref-tag', { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, 0)
          .to('.poi-bbox', { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0);

        cards.forEach((card, i) => {
          const t = 0.14 + i * 0.13;
          const path = connectors[i];
          const scan = card.querySelector<HTMLElement>('.card-scan-sweep');
          const bars = card.querySelectorAll<HTMLElement>('.redaction-bar');

          if (path) {
            cascadeTl.to(path, { strokeDashoffset: 0, duration: 0.22, ease: 'power2.out' }, t);
          }

          cascadeTl.to(card, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, t + 0.05);

          if (scan) {
            cascadeTl
              .to(scan, { opacity: 1, duration: 0.08, ease: 'none' }, t + 0.16)
              .to(scan, { yPercent: 100, duration: 0.78, ease: 'power1.inOut' }, t + 0.18)
              .to(scan, { opacity: 0, duration: 0.14, ease: 'none' }, t + 0.96);
          }

          if (bars.length > 0) {
            cascadeTl.to(
              bars,
              { scaleX: 0, duration: 0.55, stagger: 0.22, ease: 'power2.inOut' },
              t + 0.3
            );
          }
        });

        let cascadePlayed = false;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress >= 0.24 && !cascadePlayed) {
                cascadePlayed = true;
                cascadeTl.play(0);
              } else if (self.progress < 0.14 && cascadePlayed) {
                cascadePlayed = false;
                cascadeTl.pause(0);
              }
            }
          }
        });

        // ------------------------------------------------------------------
        // FASE 1 (0% -> 26%): Salida de portada BAJO SELLO
        // FASE 2 (22% -> 78%): Escena unificada (la cascada 01->05 corre sola en tiempo real)
        // FASE 3 (78% -> 96%): Fade-out completo hacia el vídeo destacado
        // ------------------------------------------------------------------
        tl.to('.phase-cover', { yPercent: -12, opacity: 0, duration: 0.14, ease: 'none' }, 0.1)
          .to('.phase-unified', { autoAlpha: 1, duration: 0.06, ease: 'none' }, 0.22)
          .to('.phase-unified', { y: -22, autoAlpha: 0, duration: 0.18, ease: 'power1.out' }, 0.78);
      });

      return () => mm.revert();
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="inicio"
      ref={trackRef}
      className={reducedMotion ? 'pt-24 pb-16' : 'relative z-20 lg:-mt-[88vh] lg:h-[225vh]'}
    >
      <div
        className={
          reducedMotion
            ? 'mx-auto w-full max-w-6xl px-5 sm:px-8'
            : 'relative block pt-10 pb-14 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden lg:py-0'
        }
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          {reducedMotion && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-[2px] border border-[#c9c4b8] bg-[#e5e1d8] px-5 py-3 text-xs text-[#1c1d1f]">
              <span>
                Tu sistema tiene <strong>Reducir animaciones</strong> activado; el scrollytelling de desclasificación está en modo estático.
              </span>
              <button
                type="button"
                onClick={onToggleMotion}
                className="cursor-pointer rounded-full bg-[#a62626] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#8c1f1f]"
              >
                Activar desclasificación animada
              </button>
            </div>
          )}

          {/* ================================================================
              FASE 1 (0%–22%): PORTADA BAJO SELLO SOBRE FONDO LLANO #EFECE6
             ================================================================ */}
          <div className="phase-cover relative z-20">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em]">
              <span className="inline-flex items-center gap-2.5 font-medium text-[#a62626]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a62626]" aria-hidden="true" />
                Canal de investigación documental · YouTube
              </span>
              <span className="text-[#5e5b54]">
                {CANAL.handle} · Archivo público
              </span>
            </div>

            <h1 className="text-[clamp(2.95rem,11.5vw,10rem)] leading-[0.88] font-bold tracking-[-0.05em] text-[#1c1d1f] uppercase select-none">
              {CANAL.nombre}
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="space-y-3 lg:col-span-6">
                <p className="text-[clamp(1.2rem,2.3vw,1.85rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-[#1c1d1f]">
                  {CANAL.subtitulo}. {CANAL.lema}
                </p>
                <p className="max-w-xl text-sm leading-relaxed text-[#5e5b54] sm:text-base">
                  {CANAL.descripcionHero}
                </p>
                <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5b54]">
                  Estreno activo · {featured.numero} · {featured.categoria} · {featured.duracion}
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8 lg:items-end">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <SlidingButton
                    label="Suscribirse en YouTube"
                    href={CANAL.youtubeSubscribeUrl}
                    external
                    variant="pill-dark"
                    className="min-h-[44px] w-full sm:w-auto"
                  />
                  <SlidingButton
                    label="Ver último estreno"
                    onClick={() => onNavigate('#estreno')}
                    variant="pill-outline"
                    className="min-h-[44px] w-full sm:w-auto"
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5e5b54]">
                  Desplaza para abrir el expediente ↓
                </p>
              </div>
            </div>
          </div>

          {/* ================================================================
              FASE 2 (22%–86%): PANTALLA UNIFICADA — CITA CENTRAL + 5 TARJETAS
              CONECTADAS CON LÍNEAS ROJAS Y DESCLASIFICACIÓN SECUENCIAL 01 -> 05
             ================================================================ */}
          {doc && (
            <div
              className={
                reducedMotion
                  ? 'mt-16'
                  : 'phase-unified mt-16 lg:pointer-events-none lg:absolute lg:inset-x-8 lg:top-1/2 lg:z-10 lg:mt-0 lg:-translate-y-1/2 lg:pt-8'
              }
            >
              <div className="poi-ref-tag mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5e5b54]">
                <span>
                  EXPEDIENTE DESTACADO · {featured.numero} — CRUCE DE HEMEROTECA Y ACTAS
                </span>
                <span className="inline-flex items-center gap-2 text-[#a62626]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a62626]" />
                  DESCLASIFICACIÓN EN CURSO · 0{doc.recortes.length} PIEZAS
                </span>
              </div>

              {/* Escenario orbital 5-alrededor-de-1 en desktop; apilado limpio en móvil */}
              <div className="orbit-stage relative flex flex-col gap-4 lg:block lg:h-[min(74vh,610px)]">
                {/* 5 líneas vectoriales rojas desde la cita central hacia cada tarjeta */}
                <svg
                  viewBox="0 0 1200 600"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
                >
                  {ORBIT_PATHS.slice(0, doc.recortes.length).map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      className="orbit-connector"
                      fill="none"
                      stroke="#a62626"
                      strokeWidth="1.35"
                    />
                  ))}
                </svg>

                {/* Tarjeta central: versión oficial con visor técnico */}
                <div className="poi-bbox relative z-20 rounded-[2px] border border-[#1c1d1f] bg-[#efece6] p-5 shadow-[0_12px_32px_rgba(28,29,31,0.06)] lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[37%] lg:-translate-x-1/2 lg:-translate-y-1/2 xl:p-6">
                  <span className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2 border-[#a62626]" />
                  <span className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2 border-[#a62626]" />
                  <span className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-[#a62626]" />
                  <span className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-[#a62626]" />

                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#5e5b54]">
                    {doc.fuenteCita}
                  </p>
                  <blockquote className="mt-2.5 text-[15px] leading-snug font-semibold tracking-[-0.015em] text-[#1c1d1f] xl:text-[17px]">
                    {doc.citaOficial}
                  </blockquote>
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#5e5b54]">
                    {doc.referencia}
                  </p>
                </div>

                {/* Conector vertical rojo en móvil/tablet desde la cita oficial hacia las 5 pruebas */}
                <div
                  aria-hidden="true"
                  className="mx-auto flex h-7 w-px items-end justify-center bg-[#a62626] lg:hidden"
                >
                  <span className="h-1.5 w-1.5 translate-y-0.5 rounded-full bg-[#a62626]" />
                </div>

                {/* 5 tarjetas documentales alrededor con escáner rojo y tachones negros */}
                {doc.recortes.slice(0, 5).map((recorte, index) => (
                  <article
                    key={recorte.id}
                    className={`orbit-card relative z-20 overflow-hidden rounded-[2px] border border-[#c9c4b8] border-l-2 border-l-[#1c1d1f] bg-[#e5e1d8]/90 p-4 xl:p-5 ${ORBIT_SLOTS[index] ?? ''}`}
                  >
                    {/* Línea de escáner horizontal #A62626 (barre 0% -> 100% en GPU) */}
                    {!reducedMotion && (
                      <div
                        aria-hidden="true"
                        className="card-scan-sweep pointer-events-none absolute inset-0 z-20 border-t-[1.5px] border-[#a62626]"
                      />
                    )}

                    <div className="flex items-baseline justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.15em]">
                      <span className="inline-flex items-baseline gap-2">
                        <span className="font-bold text-[#a62626]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[#5e5b54]">{recorte.fuente}</span>
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-[1.48] font-medium tracking-[-0.01em] text-[#1c1d1f] xl:text-[14.5px]">
                      {recorte.segmentos.map((seg, segIdx) =>
                        seg.tachado ? (
                          <span key={segIdx} className="redaction-wrap font-semibold text-[#1c1d1f]">
                            {seg.texto}
                            {!reducedMotion && (
                              <span className="redaction-bar" aria-hidden="true" />
                            )}
                          </span>
                        ) : (
                          <span key={segIdx}>{seg.texto}</span>
                        )
                      )}
                    </p>

                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.15em] text-[#5e5b54]">
                      {recorte.fecha}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
