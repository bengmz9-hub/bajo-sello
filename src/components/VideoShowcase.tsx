import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANAL } from '../data/canal';
import { VIDEOS, getYoutubeWatchUrl, type VideoCanal } from '../data/videos';
import { ChannelVideoFacade } from './ChannelVideoFacade';
import { SlidingButton } from './SlidingButton';

gsap.registerPlugin(ScrollTrigger);

interface VideoShowcaseProps {
  reducedMotion: boolean;
}

export function VideoShowcase({ reducedMotion }: VideoShowcaseProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoCanal>(
    () => VIDEOS.find((v) => v.destacado) ?? VIDEOS[0]
  );

  const catalogVideos = VIDEOS.filter((v) => v.id !== selectedVideo.id);

  useEffect(() => {
    if (!stageRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.96, y: 24, opacity: 0.78 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#estreno',
            start: 'top 85%',
            end: 'top 30%',
            scrub: true
          }
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="estreno" className="py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-9">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a62626]">
              Última investigación publicada · {selectedVideo.numero}
            </p>
            <h2 className="max-w-3xl text-[clamp(1.65rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#1c1d1f]">
              {selectedVideo.titulo}
            </h2>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <SlidingButton
              label="Ver en YouTube"
              href={getYoutubeWatchUrl(selectedVideo.youtubeId)}
              external
              variant="pill-dark"
              className="min-h-[44px] w-full sm:w-auto"
            />
            <SlidingButton
              label="Suscribirse al canal"
              href={CANAL.youtubeSubscribeUrl}
              external
              variant="pill-outline"
              className="min-h-[44px] w-full sm:w-auto"
            />
          </div>
        </div>

        {/* Único bloque oscuro y fotográfico de la pantalla: foco visual inmediato */}
        <div ref={stageRef}>
          <ChannelVideoFacade video={selectedVideo} theme="studio" />
        </div>

        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <p className="text-base leading-relaxed text-[#5e5b54] lg:col-span-8">
            {selectedVideo.resumen}
          </p>
          <dl className="grid grid-cols-2 gap-4 font-mono text-[11px] lg:col-span-4">
            <div>
              <dt className="uppercase tracking-[0.18em] text-[#5e5b54]">Categoría</dt>
              <dd className="mt-1 font-medium text-[#1c1d1f]">{selectedVideo.categoria}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-[#5e5b54]">Duración</dt>
              <dd className="mt-1 font-medium text-[#1c1d1f]">{selectedVideo.duracion}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-[#5e5b54]">Publicación</dt>
              <dd className="mt-1 font-medium text-[#1c1d1f]">{selectedVideo.fechaPublicacion}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-[#5e5b54]">Episodio</dt>
              <dd className="mt-1 font-medium text-[#1c1d1f]">{selectedVideo.numero}</dd>
            </div>
          </dl>
        </div>

        {/* Archivo escalable: se despliega en cuadrícula en cuanto haya >= 2 vídeos */}
        {catalogVideos.length > 0 ? (
          <div className="mt-16">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5e5b54]">
              Archivo del canal ({VIDEOS.length} episodios)
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catalogVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setSelectedVideo(vid)}
                  className="group cursor-pointer rounded-[2px] border border-[#c9c4b8] bg-[#e5e1d8]/65 p-5 text-left transition-colors hover:border-[#1c1d1f]"
                >
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5b54]">
                    <span>{vid.numero}</span>
                    <span>{vid.duracion}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#1c1d1f] transition-colors group-hover:text-[#a62626]">
                    {vid.titulo}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5e5b54]">
                    {vid.resumen}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[2px] border border-[#c9c4b8] bg-[#e5e1d8] px-6 py-5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1c1d1f]">
                Archivo en crecimiento
              </p>
              <p className="mt-1 text-sm text-[#5e5b54]">
                Nuevas investigaciones documentales en contraste. Suscríbete en YouTube para recibir el próximo estreno.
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
  );
}
