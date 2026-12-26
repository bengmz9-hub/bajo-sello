import { useCallback, useState } from 'react';
import { getYoutubeThumbnail, getYoutubeWatchUrl, type VideoCanal } from '../data/videos';

interface ChannelVideoFacadeProps {
  video: VideoCanal;
  theme?: 'studio' | 'apple';
}

let preconnected = false;

export function ChannelVideoFacade({ video, theme = 'studio' }: ChannelVideoFacadeProps) {
  const [loaded, setLoaded] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(() => getYoutubeThumbnail(video));

  const warmConnections = useCallback(() => {
    if (preconnected || typeof document === 'undefined') return;
    preconnected = true;
    ['https://www.youtube-nocookie.com', 'https://www.google.com'].forEach((href) => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = href;
      document.head.appendChild(link);
    });
  }, []);

  const fallbackThumb = useCallback(() => {
    setThumbSrc((prev) =>
      prev.includes('hqdefault.jpg')
        ? prev
        : `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    );
  }, [video.youtubeId]);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  const frameClass =
    theme === 'apple'
      ? 'overflow-hidden rounded-[2px] border border-[#c9c4b8] bg-[#1c1d1f]'
      : 'overflow-hidden rounded-[2px] border border-[#c9c4b8] bg-[#1c1d1f]';

  return (
    <div
      className={`relative aspect-video w-full ${frameClass}`}
      onPointerOver={warmConnections}
      onFocus={warmConnections}
    >
      {loaded ? (
        <iframe
          className="relative z-10 h-full w-full border-0"
          src={embedUrl}
          title={video.titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label={`Reproducir en la página: ${video.titulo}`}
          className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          <img
            src={thumbSrc}
            alt={`Miniatura del episodio: ${video.titulo}`}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              // YouTube devuelve a veces un placeholder gris 120x90 con HTTP 200 si no existe maxresdefault
              if (e.currentTarget.naturalWidth <= 120) fallbackThumb();
            }}
            onError={fallbackThumb}
            className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
          />

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35"
            aria-hidden="true"
          />

          {/* Meta superior */}
          <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2 sm:top-6 sm:right-6 sm:left-6">
            <span className="inline-flex items-center gap-1.5 bg-black/75 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90 sm:gap-2 sm:px-2.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: video.accentColor }}
              />
              {video.numero} / {video.categoria}
            </span>
            <span className="bg-black/75 px-2 py-1 font-mono text-[10px] tracking-wider text-white/85 sm:px-2.5 sm:text-[11px]">
              {video.duracion}
            </span>
          </div>

          {/* Botón central de reproducción */}
          <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-black/75 text-white transition-transform duration-300 ease-out group-hover:scale-110 sm:h-20 sm:w-20">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="translate-x-0.5 sm:h-[22px] sm:w-[22px]"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>

          {/* Pie inferior */}
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex items-end justify-between gap-4 sm:right-6 sm:bottom-6 sm:left-6">
            <p className="max-w-xl text-xs font-medium text-white/90 sm:text-base">
              Reproducir aquí
              <span className="hidden sm:inline"> (fachada ligera sin rastreadores previos)</span>
            </p>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 sm:inline">
              {video.fechaPublicacion}
            </span>
          </div>
        </button>
      )}

      {loaded && (
        <a
          href={getYoutubeWatchUrl(video.youtubeId)}
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
        >
          Abrir en YouTube
        </a>
      )}
    </div>
  );
}
