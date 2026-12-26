import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANAL } from '../data/canal';
import { VIDEOS, getYoutubeWatchUrl, type VideoCanal } from '../data/videos';
import { ChannelVideoFacade } from './ChannelVideoFacade';
import { SlidingButton } from './SlidingButton';

gsap.registerPlugin(ScrollTrigger);

interface VariantStudioProps {
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onNavigate: (selector: string) => void;
}

const STORY_STEPS = [
  {
    step: '01',
    tag: 'DETECCIÓN DEL CASO',
    title: 'Buscamos lo que desapareció de la portada.',
    body: 'Elegimos hechos de historia reciente con impacto público real que generaron ruido durante una semana y después nadie volvió a seguir.',
    metric: 'AGENDA PROPIA · CERO PRISAS DE ALGORITMO'
  },
  {
    step: '02',
    tag: 'FUENTES PRIMARIAS',
    title: 'Todo empieza en el documento original.',
    body: 'Recopilamos boletines oficiales, pliegos de contratación, actas parlamentarias, registros mercantiles e informes técnicos públicos.',
    metric: 'BOE · LICITACIONES · ACTAS OFICIALES'
  },
  {
    step: '03',
    tag: 'HEMEROTECA CRUZADA',
    title: 'Contrastamos lo dicho con lo firmado.',
    body: 'Comparamos declaraciones públicas de cada momento con los documentos posteriores, auditorías y datos abiertos disponibles.',
    metric: 'HEMEROTECA · REGISTROS · AUDITORÍAS'
  },
  {
    step: '04',
    tag: 'FILTRO PROBATORIO',
    title: 'Separamos lo probado de la conjetura.',
    body: 'Clasificamos cada dato indicando siempre qué está acreditado documentalmente, qué sigue en diligencias abiertas y qué es hipótesis técnica.',
    metric: 'HECHO ACREDITADO · DILIGENCIA · HIPÓTESIS'
  },
  {
    step: '05',
    tag: 'CRONOLOGÍA EXACTA',
    title: 'Ordenamos la secuencia paso a paso.',
    body: 'Reconstruimos la línea temporal de avisos, decisiones y consecuencias para ver la cadena completa sin saltos ni omisiones.',
    metric: 'FECHAS · HITOS · TRAZABILIDAD'
  },
  {
    step: '06',
    tag: 'GUION SIN RUIDO',
    title: 'Claridad editorial antes que espectáculo.',
    body: 'Escribimos guiones directos y rigurosos donde cada afirmación importante se apoya en su documento fuente, sin tertulia ni sensacionalismo.',
    metric: 'PRECISIÓN · CONTEXTO · FUENTES CITADAS'
  },
  {
    step: '07',
    tag: 'NARRATIVA VISUAL',
    title: 'Convertimos actas densas en imagen clara.',
    body: 'Diseñamos mapas, esquemas y reconstrucciones limpias para que cualquier persona entienda casos técnicos complejos en minutos.',
    metric: 'ESQUEMAS · MAPAS · RITMO DOCUMENTAL'
  },
  {
    step: '08',
    tag: 'ARCHIVO VIVO',
    title: 'Vídeos largos que envejecen bien.',
    body: 'Publicamos en YouTube piezas pensadas para seguir siendo útiles años después, incorporando nuevos capítulos al archivo del canal.',
    metric: 'YOUTUBE · ARCHIVO PERMANENTE EN CRECIMIENTO'
  }
] as const;

export function VariantStudio({
  reducedMotion,
  onToggleMotion,
  onNavigate
}: VariantStudioProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const heroTrackRef = useRef<HTMLElement | null>(null);
  const storyTrackRef = useRef<HTMLElement | null>(null);
  const storyProgressRef = useRef<HTMLDivElement | null>(null);
  const videoStageRef = useRef<HTMLDivElement | null>(null);

  const [selectedVideo, setSelectedVideo] = useState<VideoCanal>(
    () => VIDEOS.find((v) => v.destacado) ?? VIDEOS[0]
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const catalogVideos = VIDEOS.filter((v) => v.id !== selectedVideo.id);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        const setGlobalBar = gsap.quickSetter(progressRef.current, 'scaleX');
        ScrollTrigger.create({
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => setGlobalBar(self.progress)
        });
      }

      if (reducedMotion) return;

      const mm = gsap.matchMedia();

      // Entrada inicial del Hero por líneas con máscara
      gsap.from('.studio-line-inner', {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      mm.add(
        {
          isDesktop: '(min-width: 1024px)'
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);

          // ================================================================
          // ACTO I: HERO SCROLLYTELLING STICKY NATIVO (2 PANTALLAS -> 1 SECUENCIA)
          // Parallax tipográfico opuesto + watermark + relevo hacia la Tesis
          // ================================================================
          if (heroTrackRef.current && isDesktop) {
            gsap.set('.studio-thesis-block', { y: 36, scale: 0.97, opacity: 0 });
            gsap.set('.studio-thesis-sub', { y: 28, opacity: 0 });
            gsap.set('.studio-thesis-kicker', { y: 18, opacity: 0 });

            const heroTl = gsap.timeline({
              scrollTrigger: {
                trigger: heroTrackRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true
              }
            });

            heroTl
              // Watermark tonal desplazándose en parallax horizontal continuo
              .to('.studio-hero-watermark', { xPercent: -14, ease: 'none', duration: 1 }, 0)
              // Salida coreografiada del Hero (líneas en sentidos opuestos)
              .to(
                '.studio-hero-kicker',
                { y: -22, opacity: 0, duration: 0.24, ease: 'none' },
                0.04
              )
              .to(
                '.studio-hero-line-1',
                { xPercent: -5, yPercent: -35, opacity: 0, duration: 0.36, ease: 'none' },
                0.06
              )
              .to(
                '.studio-hero-line-2',
                { xPercent: 5, yPercent: -22, opacity: 0, duration: 0.36, ease: 'none' },
                0.08
              )
              .to(
                '.studio-hero-bottom',
                { y: 26, opacity: 0, duration: 0.28, ease: 'none' },
                0.08
              )
              // Entrada escalonada de la Tesis en el mismo escenario
              .to(
                '.studio-thesis-kicker',
                { y: 0, opacity: 1, duration: 0.18, ease: 'none' },
                0.46
              )
              .to(
                '.studio-thesis-block',
                { y: 0, scale: 1, opacity: 1, duration: 0.26, ease: 'none' },
                0.52
              )
              .to(
                '.studio-thesis-sub',
                { y: 0, opacity: 1, duration: 0.24, ease: 'none' },
                0.66
              );
          }

          // ================================================================
          // ACTO II: STICKY NATIVO CSS + SCROLLTRIGGER 1:1 (CERO PIN JUMP)
          // ================================================================
          if (storyTrackRef.current && isDesktop) {
            const setStoryBar = storyProgressRef.current
              ? gsap.quickSetter(storyProgressRef.current, 'scaleX')
              : null;

            const panels = gsap.utils.toArray<HTMLElement>('.story-text-panel');
            const indicators = gsap.utils.toArray<HTMLElement>('.story-step-indicator');

            gsap.set(panels.slice(1), { yPercent: 26, opacity: 0 });
            gsap.set(indicators[0], { opacity: 1 });
            gsap.set(indicators.slice(1), { opacity: 0.3 });

            const storyTl = gsap.timeline({
              scrollTrigger: {
                trigger: storyTrackRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (setStoryBar) setStoryBar(self.progress);
                }
              }
            });

            // 8 fases repartidas uniformemente sin solapes de texto
            const total = panels.length;
            const slot = 1 / total;
            for (let i = 0; i < total - 1; i++) {
              const outAt = (i + 0.62) * slot;
              const inAt = (i + 0.84) * slot;
              const fadeDur = 0.2 * slot;

              storyTl
                .to(panels[i], { yPercent: -18, opacity: 0, duration: fadeDur, ease: 'none' }, outAt)
                .to(indicators[i], { opacity: 0.28, duration: fadeDur, ease: 'none' }, outAt)
                .to(panels[i + 1], { yPercent: 0, opacity: 1, duration: fadeDur, ease: 'none' }, inAt)
                .to(indicators[i + 1], { opacity: 1, duration: fadeDur, ease: 'none' }, inAt);
            }
          }

          // ================================================================
          // ACTO III: VÍDEO EN COMPOSITOR GPU PURO (scale + y + opacity)
          // Sin clip-path en nodos grandes para evitar repintado por frame
          // ================================================================
          if (videoStageRef.current) {
            gsap.fromTo(
              videoStageRef.current,
              { scale: 0.92, y: 36, opacity: 0.7 },
              {
                scale: 1,
                y: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: '#studio-estreno',
                  start: 'top 85%',
                  end: 'top 25%',
                  scrub: true
                }
              }
            );
          }
        }
      );

      gsap.from('.studio-topic-row', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#studio-lineas',
          start: 'top 82%',
          once: true
        }
      });

      return () => mm.revert();
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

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
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#f3ede2] text-[#171614] selection:bg-[#b81d24] selection:text-white"
    >
      {/* Menú superior limpio estilo Apple Keynote (sin backdrop-blur a ancho completo para máxima fluidez) */}
      <header className="fixed top-0 right-0 left-0 z-40 bg-[#f3ede2]/96">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('#studio-inicio')}
            className="flex cursor-pointer items-center gap-2.5 text-left text-[#171614]"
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
            className="hidden items-center gap-7 text-xs font-medium text-[#5c564d] md:flex"
          >
            <button
              type="button"
              onClick={() => onNavigate('#studio-metodo')}
              className="cursor-pointer transition-colors hover:text-[#171614]"
            >
              Método
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#studio-estreno')}
              className="cursor-pointer transition-colors hover:text-[#171614]"
            >
              Vídeos
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#studio-lineas')}
              className="cursor-pointer transition-colors hover:text-[#171614]"
            >
              Temáticas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#studio-contacto')}
              className="cursor-pointer transition-colors hover:text-[#171614]"
            >
              Contacto
            </button>
          </nav>

          <SlidingButton
            label="Suscribirse"
            href={CANAL.youtubeSubscribeUrl}
            external
            variant="pill-dark"
            className="px-4 py-1.5 text-xs"
          />
        </div>
      </header>

      {/* Indicador de progreso discreto abajo a la izquierda (composite-only scaleX) */}
      <div
        className="fixed bottom-6 left-6 z-30 hidden items-center gap-3 xl:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7a7368]">
          SCROLL
        </span>
        <div className="h-[2px] w-24 overflow-hidden bg-[#171614]/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#b81d24]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* ====================================================================
          ACTO I: HERO SCROLLYTELLING STICKY NATIVO (PORTADA -> TESIS ANIMADA)
         ==================================================================== */}
      <section
        id="studio-inicio"
        ref={heroTrackRef}
        className={reducedMotion ? 'pt-24 pb-20' : 'relative lg:h-[220vh]'}
      >
        <div
          className={
            reducedMotion
              ? 'mx-auto w-full max-w-6xl px-5 sm:px-8'
              : 'relative flex min-h-[94svh] items-center overflow-hidden pt-20 pb-16 lg:sticky lg:top-0 lg:h-screen lg:py-0'
          }
        >
          {/* Marca tonal gigante en parallax horizontal sutil (cero ruido) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden items-center overflow-hidden select-none lg:flex"
          >
            <span className="studio-hero-watermark whitespace-nowrap text-[18vw] leading-none font-semibold tracking-[-0.05em] text-[#e7dfd0]/75">
              BAJO SELLO · ARCHIVO
            </span>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
            {reducedMotion && (
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#e7dfd0] px-5 py-3 text-xs text-[#2b2620]">
                <span>
                  Tu sistema tiene <strong>Reducir animaciones</strong> activado, por eso el scrollytelling está pausado.
                </span>
                <button
                  type="button"
                  onClick={onToggleMotion}
                  className="cursor-pointer rounded-full bg-[#b81d24] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#99171d]"
                >
                  Activar scrollytelling ahora
                </button>
              </div>
            )}

            {/* Capa 1: Portada principal del canal (100 % interactiva) */}
            <div className="relative z-20">
              <div className="studio-hero-kicker mb-6 overflow-hidden">
                <p className="studio-line-inner font-mono text-xs uppercase tracking-[0.24em] text-[#b81d24]">
                  {CANAL.nombre} · YouTube — {CANAL.lema}
                </p>
              </div>

              <h1 className="max-w-5xl text-[clamp(3.1rem,8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.042em] text-[#171614]">
                <span className="studio-hero-line-1 block overflow-hidden">
                  <span className="studio-line-inner block">Historia reciente.</span>
                </span>
                <span className="studio-hero-line-2 block overflow-hidden">
                  <span className="studio-line-inner block text-[#6a6358]">
                    Investigada sin ruido.
                  </span>
                </span>
              </h1>

              <div className="studio-hero-bottom mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="overflow-hidden lg:col-span-6">
                  <p className="studio-line-inner text-base leading-relaxed text-[#4f4940] sm:text-xl">
                    {CANAL.descripcionHero}
                  </p>
                </div>

                <div className="flex flex-col gap-4 lg:col-span-6 lg:items-end">
                  <div className="flex flex-wrap items-center gap-3">
                    <SlidingButton
                      label="Suscribirse en YouTube"
                      href={CANAL.youtubeSubscribeUrl}
                      external
                      variant="pill-dark"
                    />
                    <SlidingButton
                      label="Ver último estreno"
                      onClick={() => onNavigate('#studio-estreno')}
                      variant="pill-outline"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7a7368]">
                    Haz scroll para entrar en el archivo ↓
                  </p>
                </div>
              </div>
            </div>

            {/* Capa 2: Tesis editorial animada en el mismo escenario (pointer-events-none para nunca tapar botones) */}
            <div
              className={
                reducedMotion
                  ? 'mt-20 max-w-4xl space-y-5'
                  : 'pointer-events-none mt-20 max-w-4xl space-y-5 lg:absolute lg:inset-x-8 lg:top-1/2 lg:z-10 lg:mt-0 lg:-translate-y-1/2'
              }
            >
              <p className="studio-thesis-kicker font-mono text-xs uppercase tracking-[0.24em] text-[#b81d24]">
                El punto de partida
              </p>
              <p className="studio-thesis-block text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.12] font-semibold tracking-[-0.032em] text-[#171614]">
                Detrás de cada titular apresurado hay actas, contratos y hemeroteca que casi nadie vuelve a leer.
              </p>
              <p className="studio-thesis-sub text-[clamp(1.5rem,3.1vw,2.5rem)] leading-[1.16] font-medium tracking-[-0.025em] text-[#6a6358]">
                Bajo Sello reconstruye la historia reciente con ritmo documental y fuentes abiertas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACTO II: STICKY NATIVO CSS EN TEXTO PURO (8 FASES, CERO TARJETAS)
         ==================================================================== */}
      <section
        id="studio-metodo"
        ref={storyTrackRef}
        className={reducedMotion ? 'py-24' : 'relative lg:h-[480vh]'}
      >
        <div
          className={
            reducedMotion
              ? 'mx-auto w-full max-w-6xl px-5 sm:px-8'
              : 'flex items-center py-20 lg:sticky lg:top-0 lg:h-screen lg:py-0'
          }
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
              {/* Columna izquierda: índice de lectura */}
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#b81d24]">
                  Cómo trabajamos
                </p>
                <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#171614]">
                  Ocho pasos detrás de cada investigación.
                </h2>

                <div className="mt-6 h-[2px] w-full overflow-hidden bg-[#171614]/12">
                  <div
                    ref={storyProgressRef}
                    className="h-full w-full origin-left bg-[#b81d24]"
                    style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </div>

                <ol className="mt-6 space-y-2.5">
                  {STORY_STEPS.map((item) => (
                    <li key={item.step} className="story-step-indicator flex items-baseline gap-3.5">
                      <span className="font-mono text-[11px] font-bold text-[#b81d24]">
                        {item.step}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171614]">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Columna derecha: texto editorial puro que va apareciendo (cero tarjetas) */}
              <div className="relative lg:col-span-8 lg:min-h-[340px]">
                <div className="space-y-12 lg:space-y-0">
                  {STORY_STEPS.map((item) => (
                    <article
                      key={item.step}
                      className={`story-text-panel ${
                        reducedMotion
                          ? ''
                          : 'lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2'
                      }`}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#b81d24]">
                        {item.step} · {item.tag}
                      </p>
                      <h3 className="mt-4 text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#171614]">
                        {item.title}
                      </h3>
                      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4a443c]">
                        {item.body}
                      </p>
                      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7a7368]">
                        {item.metric}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACTO III: ESTRENO EN COMPOSITOR GPU + ARCHIVO ESCALABLE
         ==================================================================== */}
      <section id="studio-estreno" className="py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b81d24]">
                Último estreno publicado
              </p>
              <h2 className="max-w-3xl text-[clamp(1.8rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#171614]">
                {selectedVideo.titulo}
              </h2>
            </div>

            <SlidingButton
              label="Abrir en YouTube"
              href={getYoutubeWatchUrl(selectedVideo.youtubeId)}
              external
              variant="pill-outline"
            />
          </div>

          <div ref={videoStageRef}>
            <ChannelVideoFacade video={selectedVideo} theme="apple" />
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <p className="text-base leading-relaxed text-[#4a443c] lg:col-span-8">
              {selectedVideo.resumen}
            </p>
            <dl className="grid grid-cols-2 gap-4 font-mono text-[11px] lg:col-span-4">
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#7a7368]">Categoría</dt>
                <dd className="mt-1 text-[#171614]">{selectedVideo.categoria}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#7a7368]">Duración</dt>
                <dd className="mt-1 text-[#171614]">{selectedVideo.duracion}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#7a7368]">Publicación</dt>
                <dd className="mt-1 text-[#171614]">{selectedVideo.fechaPublicacion}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#7a7368]">Episodio</dt>
                <dd className="mt-1 text-[#171614]">{selectedVideo.numero}</dd>
              </div>
            </dl>
          </div>

          {catalogVideos.length > 0 ? (
            <div className="mt-16">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7a7368]">
                Archivo del canal
              </p>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {catalogVideos.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedVideo(vid)}
                    className="group cursor-pointer text-left"
                  >
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a7368]">
                      <span>{vid.numero}</span>
                      <span>{vid.duracion}</span>
                    </div>
                    <h3 className="text-lg font-medium text-[#171614] transition-colors group-hover:text-[#b81d24]">
                      {vid.titulo}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5c564d]">
                      {vid.resumen}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#eae2d3] px-7 py-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171614]">
                  Nuevas investigaciones en producción
                </p>
                <p className="mt-1 text-sm text-[#554f46]">
                  Este archivo crece automáticamente con cada estreno del canal. Suscríbete en YouTube para recibir el próximo episodio.
                </p>
              </div>
              <SlidingButton
                label="Activar avisos en YouTube"
                href={CANAL.youtubeSubscribeUrl}
                external
                variant="pill-outline"
              />
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          LÍNEAS TEMÁTICAS (sin líneas horizontales)
         ==================================================================== */}
      <section id="studio-lineas" className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b81d24]">
            Líneas editoriales del canal
          </p>

          <div className="space-y-12">
            {CANAL.lineasTematicas.map((linea) => (
              <div
                key={linea.id}
                className="studio-topic-row grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7a7368] lg:col-span-3">
                  {linea.etiqueta}
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.025em] text-[#171614] lg:col-span-4">
                  {linea.titulo}
                </h3>
                <p className="text-sm leading-relaxed text-[#554f46] lg:col-span-5">
                  {linea.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CIERRE Y CONTACTO (sin líneas horizontales)
         ==================================================================== */}
      <footer id="studio-contacto" className="pt-20 pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7a7368]">
                Comunidad y buzón editorial
              </p>
              <h2 className="text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[#171614]">
                Sigue cada investigación desde el primer día.
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-start">
              <div className="flex flex-wrap gap-3">
                <SlidingButton
                  label="Suscribirse en YouTube"
                  href={CANAL.youtubeSubscribeUrl}
                  external
                  variant="pill-dark"
                />
                <SlidingButton
                  label={copiedEmail ? 'Correo copiado' : CANAL.correoEditorial}
                  onClick={handleCopyEmail}
                  variant="pill-outline"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#6d665c]">
                Propuestas de temas, documentación pública o colaboraciones editoriales.
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a7368]">
            <span>{CANAL.nombre} · YOUTUBE</span>
            <span>HISTORIA RECIENTE · PASO A PASO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
