import { useState } from 'react';
import { NIVEL_ETIQUETA } from '../data/expedientes';
import type { AristaPizarra, NodoPizarra } from '../data/tipos';

interface EvidenceBoardProps {
  nodos: NodoPizarra[];
  aristas: AristaPizarra[];
  onJumpToChapter: (chapterId: string) => void;
}

const NODE_W = 204;
const NODE_H = 74;

export function EvidenceBoard({ nodos, aristas, onJumpToChapter }: EvidenceBoardProps) {
  const [selectedId, setSelectedId] = useState<string>(nodos[4]?.id ?? nodos[0]?.id ?? '');

  const nodeMap = new Map(nodos.map((n) => [n.id, n]));
  const selected = nodeMap.get(selectedId) ?? nodos[0];
  if (!selected) return null;

  const isConnected = (id: string) =>
    id === selected.id || selected.conexiones.includes(id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border border-bs-border bg-[#0c111a] px-3.5 py-2.5 text-xs">
        <span className="font-mono text-[11px] text-slate-300">
          MAPA DE RELACIONES DOCUMENTALES · {nodos.length} NODOS (NO IMPLICA NEXO CAUSAL JUDICIAL NO PROBADO)
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
          {(['hecho', 'diligencia', 'hipotesis'] as const).map((k) => (
            <span key={k} className="inline-flex items-center gap-1.5 text-slate-300">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: NIVEL_ETIQUETA[k].dotColor }}
                aria-hidden="true"
              />
              {NIVEL_ETIQUETA[k].label}
            </span>
          ))}
        </div>
      </div>

      {/* Escritorio: Grafo conectado con aristas SVG calculadas dinámicamente desde coordenadas de datos */}
      <div className="archive-grid-bg hidden overflow-x-auto border border-bs-border bg-[#0a0f17] p-3 lg:block">
        <div className="relative mx-auto" style={{ width: 780, height: 454 }}>
          <svg
            width={780}
            height={454}
            viewBox="0 0 780 454"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {aristas.map((edge, idx) => {
              const from = nodeMap.get(edge.desde);
              const to = nodeMap.get(edge.hasta);
              if (!from || !to) return null;
              const x1 = from.x + NODE_W / 2;
              const y1 = from.y + NODE_H / 2;
              const x2 = to.x + NODE_W / 2;
              const y2 = to.y + NODE_H / 2;
              const highlight = edge.desde === selected.id || edge.hasta === selected.id;
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={highlight ? NIVEL_ETIQUETA[edge.tipo].dotColor : 'rgba(148, 163, 184, 0.25)'}
                  strokeWidth={highlight ? 2.4 : 1.3}
                  strokeDasharray={edge.discontinua ? '5 4' : undefined}
                />
              );
            })}
          </svg>

          {nodos.map((node) => {
            const isSel = node.id === selected.id;
            const isLinked = selected.conexiones.includes(node.id);
            const dimmed = !isSel && !isLinked;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSel}
                style={{ left: node.x, top: node.y, width: NODE_W, minHeight: NODE_H }}
                className={`absolute cursor-pointer border px-3 py-2 text-left transition-all ${
                  isSel
                    ? 'z-10 border-bs-seal-bright bg-bs-surface-2 shadow-lg'
                    : isLinked
                      ? 'border-amber-300/60 bg-bs-surface'
                      : 'border-bs-border bg-[#0e141f] hover:border-slate-400'
                } ${dimmed ? 'opacity-55 hover:opacity-100' : 'opacity-100'}`}
              >
                <div className="flex items-center justify-between gap-1 font-mono text-[10.5px]">
                  <span className="font-bold text-slate-200">{node.id}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: NIVEL_ETIQUETA[node.nivel].dotColor }}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-0.5 truncate text-xs font-semibold text-white">{node.etiqueta}</div>
                <div className="truncate font-mono text-[10.5px] text-slate-400">{node.subtitulo}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Móvil y tablet: rejilla táctil limpia sin scroll horizontal forzado */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
        {nodos.map((node) => {
          const isSel = node.id === selected.id;
          const related = isConnected(node.id);
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isSel}
              className={`cursor-pointer border px-3 py-2.5 text-left transition-colors ${
                isSel
                  ? 'border-bs-seal-bright bg-bs-surface-2'
                  : related
                    ? 'border-amber-300/50 bg-bs-surface'
                    : 'border-bs-border bg-[#0c111a] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="font-bold text-slate-200">{node.id}</span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: NIVEL_ETIQUETA[node.nivel].dotColor }}
                />
              </div>
              <div className="mt-0.5 text-xs font-semibold text-white">{node.etiqueta}</div>
              <div className="font-mono text-[11px] text-slate-400">{node.subtitulo}</div>
            </button>
          );
        })}
      </div>

      {/* Ficha detallada del nodo seleccionado */}
      <aside
        aria-live="polite"
        className="space-y-2.5 border border-bs-border bg-[#0d131d] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-white">{selected.id}</span>
            <span
              className={`border px-2 py-0.5 font-mono text-[11px] ${NIVEL_ETIQUETA[selected.nivel].badgeClass}`}
            >
              {NIVEL_ETIQUETA[selected.nivel].label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onJumpToChapter(selected.capituloId)}
            className="cursor-pointer border border-white/20 bg-bs-surface px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-bs-seal-bright hover:text-white"
          >
            Ir a {selected.capituloLabel} →
          </button>
        </div>

        <h3 className="m-0 font-serif text-base font-semibold text-white">
          {selected.etiqueta} · <span className="text-slate-300">{selected.subtitulo}</span>
        </h3>
        <p className="m-0 text-xs leading-relaxed text-slate-300">{selected.resumen}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bs-border pt-2.5 font-mono text-[11px] text-slate-400">
          <span>FUENTE: {selected.fuente}</span>
          <span>CONEXIONES: {selected.conexiones.join(' · ')}</span>
        </div>
      </aside>
    </div>
  );
}
