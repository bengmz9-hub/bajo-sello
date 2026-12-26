import { useState } from 'react';
import { CANAL_META, EXPEDIENTES } from '../data/expedientes';
import type { Expediente } from '../data/tipos';
import { EvidenceInspector } from './EvidenceInspector';
import { VideoPlayer } from './VideoPlayer';

interface SceneArchiveProps {
  activeCase: Expediente;
  onSelectCase: (caseId: string) => void;
}

export function SceneArchive({ activeCase, onSelectCase }: SceneArchiveProps) {
  const capitulos = activeCase.capitulos ?? [];
  const [activeChapterId, setActiveChapterId] = useState<string>(capitulos[0]?.id ?? 'cap-0');

  const activeChapter = capitulos.find((c) => c.id === activeChapterId) ?? capitulos[0];
  const desclasificados = EXPEDIENTES.filter((e) => e.estado === 'desclasificado').length;
  const sellados = EXPEDIENTES.length - desclasificados;

  return (
    <section
      id="escena-archivo"
      aria-label="Escena III: Archivo de expedientes, vídeo documental y pizarra"
      className="archive-grid-bg relative border-t border-bs-border bg-bs-archive px-4 py-14"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Índice compacto de expedientes (escalable desde 1 vídeo sin huecos vacíos) */}
        <div className="border border-bs-border bg-bs-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bs-border px-4 py-2.5 font-mono text-xs text-slate-400">
            <span>III · ARCHIVO DE EXPEDIENTES · {CANAL_META.nombre}</span>
            <span>
              {desclasificados} DESCLASIFICADO · {sellados} BAJO SELLO
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-bs-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {EXPEDIENTES.map((exp) => {
              const isOpen = exp.estado === 'desclasificado';
              const isSelected = exp.id === activeCase.id;

              if (isOpen) {
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onSelectCase(exp.id)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-l-4 border-l-bs-seal-bright bg-bs-surface-2'
                        : 'bg-bs-surface hover:bg-bs-surface-2'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-bold text-bs-seal-bright">{exp.codigo}</span>
                      <span className="border border-red-500/60 bg-red-500/10 px-1.5 py-0.5 text-red-300">
                        DESCLASIFICADO
                      </span>
                    </div>
                    <div className="mt-1.5 font-serif text-sm font-semibold text-white">
                      {exp.titulo}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">
                      {exp.resumenListado}
                    </div>
                  </button>
                );
              }

              return (
                <div
                  key={exp.id}
                  aria-disabled="true"
                  className="seal-stripe p-4 opacity-70"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold text-slate-400">{exp.codigo}</span>
                    <span className="border border-white/15 bg-bs-surface px-1.5 py-0.5 text-slate-400 uppercase">
                      {exp.estado === 'bajo-sello' ? 'BAJO SELLO' : 'CLASIFICADO'}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-slate-300">{exp.titulo}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">
                    {exp.resumenListado}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Vista principal en pantalla dividida */}
        {activeChapter && activeCase.youtubeId && (
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <VideoPlayer
                youtubeId={activeCase.youtubeId}
                expedienteCodigo={activeCase.codigo}
                duracion={activeCase.duracion}
                capitulos={capitulos}
                activeChapterId={activeChapter.id}
                onSelectChapter={setActiveChapterId}
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <EvidenceInspector
                expediente={activeCase}
                activeChapter={activeChapter}
                onJumpToChapter={setActiveChapterId}
              />
            </div>
          </div>
        )}

        {/* Pie editorial con identidad oficial del canal */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-bs-border pt-6 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <img
              src="./brand/avatar-bajo-sello.webp"
              width={40}
              height={40}
              alt="Avatar oficial del canal Bajo Sello"
              loading="lazy"
              className="h-10 w-10 border border-bs-border object-cover"
            />
            <div>
              <div className="font-bold tracking-widest text-slate-200">{CANAL_META.nombre}</div>
              <div className="text-[11px] text-slate-400">{CANAL_META.lemaInferior}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <a
              href={CANAL_META.canalYoutubeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 underline hover:text-white"
            >
              Canal en YouTube ↗
            </a>
            <span>Blindaje documental: sin nexos causales no probados</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
