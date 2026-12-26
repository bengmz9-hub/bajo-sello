import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANAL } from '../data/canal';
import { VIDEOS, getYoutubeWatchUrl, type VideoCanal } from '../data/videos';
import { ChannelVideoFacade } from './ChannelVideoFacade';
import { SlidingButton } from './SlidingButton';

gsap.registerPlugin(ScrollTrigger);

interface VariantAppleProps {
  reducedMotion: boolean;
  onNavigate: (selector: string) => void;
}

export function VariantApple({ reducedMotion, onNavigate }: VariantAppleProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoCanal>(
    () => VIDEOS.find((v) => v.destacado) ?? VIDEOS[0]
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const catalogVideos = VIDEOS.filter((v) => v.id !== selectedVideo.id);

  useEffect(() => {
    if (!rootRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Entrada limpia del Hero
      gsap.from('.apple-hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // 2. Parallax tipográfico sutil al salir del Hero
      gsap.to('.apple-hero-title', {
        yPercent: -14,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '#apple-inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // 3. Manifiesto Keynote: líneas que pasan de gris tenue a negro puro con scroll
      gsap.fromTo(
        '.apple-manifesto-line',
        { opacity: 0.16, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#apple-metodo',
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: 0.5
          }
        }
      );

      // 4. Estreno: escala cinematográfica tipo lanzamiento de producto Apple
      gsap.fromTo(
        '.apple-video-stage',
        { scale: 0.9, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#apple-estreno',
            start: 'top 80%',
            end: 'top 22%',
            scrub: 0.6
          }
        }
      );

      // 5. Tarjetas bento con entrada escalonada
      gsap.from('.apple-bento-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#apple-lineas',
          start: 'top 76%',
          once: true
        }
      });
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
    <div ref={rootRef} className="min-h-screen bg-black text-white">
      {/* Navbar minimalista fija */}
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-white/10 bg-black/82">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('#apple-inicio')}
            className="flex cursor-pointer items-center gap-2.5 text-left text-white"
          >
            <img
              src={CANAL.avatarUrl}
              alt="Bajo Sello"
              className="h-6 w-6 rounded-full border border-white/20 object-cover"
            />
            <span className="text-sm font-semibold tracking-[-0.01em]">{CANAL.nombre}</span>
          </button>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 text-xs text-white/70 md:flex">
            <button
              type="button"
              onClick={() => onNavigate('#apple-metodo')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Método
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#apple-estreno')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Vídeos
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#apple-lineas')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Temáticas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#apple-contacto')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Contacto
            </button>
          </nav>

          <SlidingButton
            label="Suscribirse"
            href={CANAL.youtubeSubscribeUrl}
            external
            variant="apple-primary"
            className="px-4 py-1.5 text-xs"
          />
        </div>
      </header>

      {/* ====================================================================
          SECCIÓN 1: HERO KEYNOTE (Negro puro + tipografía gigante centrada)
         ==================================================================== */}
      <section
        id="apple-inicio"
        className="relative flex min-h-[96svh] flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-20 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 55% 42% at 50% 42%, rgba(200, 30, 37, 0.2), transparent 70%)'
          }}
        />

        <div className="apple-hero-title relative z-10 mx-auto max-w-5xl">
          <p className="apple-hero-reveal mb-5 font-mono text-xs uppercase tracking-[0.24em] text-[#e0484f]">
            {CANAL.nombre} · YouTube
          </p>

          <h1 className="apple-hero-reveal text-[clamp(2.9rem,8vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-white">
            Historia reciente.
            <br />
            <span className="text-white/55">Sin ruido.</span>
          </h1>

          <p className="apple-hero-reveal mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-xl">
            {CANAL.descripcionHero}
          </p>

          <div className="apple-hero-reveal mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <SlidingButton
              label="Suscribirse en YouTube"
              href={CANAL.youtubeSubscribeUrl}
              external
              variant="apple-primary"
            />
            <SlidingButton
              label="Ver último estreno"
              onClick={() => onNavigate('#apple-estreno')}
              variant="apple-ghost"
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 2: BANDA CLARA KEYNOTE (#F5F5F7 + tinta negra)
         ==================================================================== */}
      <section id="apple-metodo" className="bg-[#f5f5f7] py-28 text-[#111111] sm:py-36">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
            Por qué existe el canal
          </p>

          <div className="space-y-3 text-[clamp(1.85rem,4.4vw,3.8rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#111111]">
            {CANAL.manifiestoLineas.map((linea) => (
              <p key={linea} className="apple-manifesto-line">
                {linea}
              </p>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CANAL.pilares.map((pilar) => (
              <article
                key={pilar.id}
                className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5"
              >
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                  {pilar.titulo}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{pilar.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 3: ESTRENO EN PANTALLA DE CINE (Negro profundo + escala scroll)
         ==================================================================== */}
      <section id="apple-estreno" className="bg-[#07090d] py-28 text-white sm:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#e0484f]">
              Estreno destacado · {selectedVideo.numero}
            </p>
            <h2 className="text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
              {selectedVideo.titulo}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">{selectedVideo.resumen}</p>
          </div>

          <div className="apple-video-stage">
            <ChannelVideoFacade video={selectedVideo} theme="apple" />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-white/60">
            <span>
              {selectedVideo.categoria} · {selectedVideo.duracion} · {selectedVideo.fechaPublicacion}
            </span>
            <SlidingButton
              label="Ver en YouTube"
              href={getYoutubeWatchUrl(selectedVideo.youtubeId)}
              external
              variant="apple-ghost"
            />
          </div>

          {catalogVideos.length > 0 && (
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catalogVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setSelectedVideo(vid)}
                  className="cursor-pointer rounded-3xl border border-white/12 bg-white/[0.04] p-6 text-left transition-colors hover:border-white/30"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                    {vid.numero} · {vid.duracion}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-white">
                    {vid.titulo}
                  </h3>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 4: BENTO DE TEMÁTICAS (Claro)
         ==================================================================== */}
      <section id="apple-lineas" className="bg-[#f5f5f7] py-24 text-[#111111] sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
              Qué encontrarás en el canal
            </p>
            <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.08] font-semibold tracking-[-0.035em]">
              Un archivo vivo de investigaciones largas.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CANAL.lineasTematicas.map((linea, idx) => (
              <article
                key={linea.id}
                className={`apple-bento-card rounded-3xl p-8 ${
                  idx === 0
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-[#111111] ring-1 ring-black/6'
                }`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                    idx === 0 ? 'text-[#e0484f]' : 'text-neutral-400'
                  }`}
                >
                  {linea.etiqueta}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em]">{linea.titulo}</h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    idx === 0 ? 'text-white/70' : 'text-neutral-600'
                  }`}
                >
                  {linea.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECCIÓN 5: CIERRE Y CONTACTO
         ==================================================================== */}
      <footer id="apple-contacto" className="bg-white py-24 text-[#111111]">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.04] font-semibold tracking-[-0.04em]">
            Únete a Bajo Sello en YouTube.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-neutral-600">
            Nuevos documentales de investigación en preparación. Suscríbete para no perderte el próximo estreno o escribe al buzón editorial.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <SlidingButton
              label="Suscribirse al canal"
              href={CANAL.youtubeSubscribeUrl}
              external
              variant="apple-dark"
            />
            <SlidingButton
              label={copiedEmail ? 'Correo copiado' : CANAL.correoEditorial}
              onClick={handleCopyEmail}
              variant="apple-light"
            />
          </div>

          <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
            {CANAL.nombre} · {CANAL.lema}
          </p>
        </div>
      </footer>
    </div>
  );
}
