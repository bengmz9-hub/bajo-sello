import { useState } from 'react';
import type { CapituloVideo } from '../data/tipos';

interface VideoPlayerProps {
  youtubeId: string;
  expedienteCodigo: string;
  duracion?: string;
  capitulos: CapituloVideo[];
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export function VideoPlayer({
  youtubeId,
  expedienteCodigo,
  duracion,
  capitulos,
  activeChapterId,
  onSelectChapter
}: VideoPlayerProps) {
  const [playerLoaded, setPlayerLoaded] = useState(false);

  const activeChapter = capitulos.find((c) => c.id === activeChapterId) ?? capitulos[0];
  const hasPrologue = capitulos.some((c) => c.codigo === 'PRÓLOGO');
  const chapterCount = hasPrologue ? capitulos.length - 1 : capitulos.length;
  const chaptersHeading = hasPrologue
    ? `PRÓLOGO + ${chapterCount} CAPÍTULOS`
    : `${chapterCount} CAPÍTULOS SINCRONIZADOS`;
  const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?start=${activeChapter.startSeconds}&autoplay=1&rel=0`;
  const directWatchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}&t=${activeChapter.startSeconds}s`;

  return (
    <div className="border border-bs-border bg-bs-surface">
      <div className="flex items-center justify-between gap-2 border-b border-bs-border px-4 py-2.5 font-mono text-xs text-slate-400">
        <span>REPRODUCTOR · {expedienteCodigo}</span>
        <span className="tabular-nums text-slate-100">
          {activeChapter.timecode}
          {duracion ? ` / ${duracion}` : ''}
        </span>
      </div>

      {/* Fachada click-to-load youtube-nocookie.com (cero cookies hasta clic) */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-bs-border bg-[#06090e]">
        {playerLoaded ? (
          <iframe
            key={`${youtubeId}-${activeChapter.startSeconds}`}
            src={embedSrc}
            title={`Bajo Sello ${expedienteCodigo} — ${activeChapter.titulo}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <img
              src="./brand/banner-bajo-sello.webp"
              alt=""
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06090e]/95 via-[#06090e]/65 to-[#06090e]/80" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="border border-bs-seal-bright/50 bg-bs-seal/20 px-2 py-0.5 text-red-200">
                YOUTUBE-NOCOOKIE
              </span>
              <span className="tabular-nums text-slate-300">{activeChapter.coordenada}</span>
            </div>

            <div className="relative z-10 my-auto space-y-2 text-center">
              <div className="font-mono text-[11px] tracking-wider text-slate-300">
                {activeChapter.codigo} · {activeChapter.timecode}
              </div>
              <p className="mx-auto max-w-md font-serif text-base font-semibold text-white sm:text-lg">
                {activeChapter.titulo}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setPlayerLoaded(true)}
                  className="cursor-pointer border border-bs-paper bg-bs-paper px-3.5 py-2 font-mono text-xs font-bold text-bs-ink hover:bg-white"
                >
                  ▶ Reproducir desde {activeChapter.timecode}
                </button>
                <a
                  href={directWatchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/20 bg-black/45 px-3 py-2 font-mono text-xs text-slate-200 hover:border-white/50 hover:text-white"
                >
                  Abrir en YouTube ↗
                </a>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>Sin scripts ni cookies hasta tu clic</span>
              <span>ID: {youtubeId}</span>
            </div>
          </div>
        )}
      </div>

      {/* Lista de capítulos sincronizados */}
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400">
          <span>{chaptersHeading}</span>
          {playerLoaded && (
            <a
              href={directWatchUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 underline hover:text-white"
            >
              Ver en YouTube ↗
            </a>
          )}
        </div>
        <div className="space-y-1.5" role="list">
          {capitulos.map((cap) => {
            const isActive = cap.id === activeChapter.id;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => onSelectChapter(cap.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`flex w-full cursor-pointer items-start justify-between gap-2 border px-3 py-2 text-left transition-colors ${
                  isActive
                    ? 'border-bs-seal-bright bg-bs-surface-2 text-white'
                    : 'border-bs-border bg-[#0c111a] text-slate-400 hover:border-slate-500 hover:text-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'font-bold text-bs-seal-bright' : 'text-slate-400'
                    }`}
                  >
                    {cap.codigo}
                  </span>
                  <div className="mt-0.5 text-xs leading-snug font-medium text-slate-100">
                    {cap.titulo}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-slate-300">
                  {cap.timecode}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
