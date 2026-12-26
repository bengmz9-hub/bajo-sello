import { useState } from 'react';
import { CANAL_META, NIVEL_ETIQUETA } from '../data/expedientes';
import type { CapituloVideo, Expediente, NivelProbatorio } from '../data/tipos';
import { EvidenceBoard } from './EvidenceBoard';

type PanelTab = 'pruebas' | 'pizarra' | 'cronologia' | 'blindaje';

interface EvidenceInspectorProps {
  expediente: Expediente;
  activeChapter: CapituloVideo;
  onJumpToChapter: (chapterId: string) => void;
}

export function EvidenceInspector({
  expediente,
  activeChapter,
  onJumpToChapter
}: EvidenceInspectorProps) {
  const [tab, setTab] = useState<PanelTab>('pruebas');
  const [tierFilter, setTierFilter] = useState<NivelProbatorio | 'todos'>('todos');

  const filteredEvidence = activeChapter.pruebas.filter(
    (item) => tierFilter === 'todos' || item.nivel === tierFilter
  );

  const tabs: { id: PanelTab; label: string }[] = [
    { id: 'pruebas', label: 'Pruebas' },
    { id: 'pizarra', label: 'La Pizarra' },
    { id: 'cronologia', label: 'Cronología' },
    { id: 'blindaje', label: 'Blindaje y Buzón' }
  ];

  return (
    <div className="border border-bs-border bg-bs-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bs-border px-4 py-3">
        <div>
          <div className="font-mono text-[11px] text-slate-400">
            INSPECTOR DEL EXPEDIENTE · {expediente.codigo}
          </div>
          <h2 className="mt-0.5 mb-0 font-serif text-base font-semibold text-white">
            {tab === 'pruebas'
              ? `${activeChapter.codigo} · ${activeChapter.titulo}`
              : tab === 'pizarra'
                ? 'La Pizarra Completa (1991–2026)'
                : tab === 'cronologia'
                  ? 'Cronología documental verificada'
                  : 'Blindaje probatorio, fuentes y buzón'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 font-mono text-[11px]" role="tablist" aria-label="Vistas del inspector">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`cursor-pointer border px-2.5 py-1.5 transition-colors ${
                  active
                    ? 'border-bs-seal-bright bg-bs-seal text-white'
                    : 'border-bs-border bg-[#0c111a] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pestaña 1: Pruebas sincronizadas con el capítulo activo */}
      {tab === 'pruebas' && (
        <div>
          <div
            className="flex flex-wrap items-center gap-1.5 border-b border-bs-border bg-[#0c111a] px-4 py-2 font-mono text-[11px]"
            role="group"
            aria-label="Filtrar por nivel probatorio"
          >
            <span className="mr-1 text-slate-400">FILTRO:</span>
            {(['todos', 'hecho', 'diligencia', 'hipotesis'] as const).map((tier) => {
              const active = tierFilter === tier;
              const label = tier === 'todos' ? 'Todos' : NIVEL_ETIQUETA[tier].label;
              return (
                <button
                  key={tier}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTierFilter(tier)}
                  className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                    active
                      ? 'border-slate-100 bg-slate-100 font-bold text-bs-ink'
                      : 'border-bs-border text-slate-400 hover:border-slate-500 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3 p-4">
            {filteredEvidence.length === 0 ? (
              <div className="border border-dashed border-bs-border bg-[#0c111a] p-4 font-mono text-xs text-slate-400">
                No hay fichas de este nivel probatorio en {activeChapter.codigo}. Cambia el filtro a «Todos» o selecciona otro capítulo a la izquierda.
              </div>
            ) : (
              filteredEvidence.map((item) => (
                <article
                  key={item.id}
                  className="space-y-2 border border-bs-border bg-[#0d131d] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[11px] ${NIVEL_ETIQUETA[item.nivel].badgeClass}`}
                    >
                      {NIVEL_ETIQUETA[item.nivel].label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      {item.fecha}
                    </span>
                  </div>
                  <h3 className="m-0 font-serif text-[15px] leading-snug font-semibold text-white">
                    {item.titulo}
                  </h3>
                  <p className="m-0 text-xs leading-relaxed text-slate-300">{item.detalle}</p>
                  {item.matiz && (
                    <p className="m-0 border-l-2 border-amber-400/70 bg-amber-500/5 py-1.5 pr-2 pl-2.5 text-xs text-amber-100/90">
                      {item.matiz}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bs-border/80 pt-2.5 font-mono text-[11px] text-slate-400">
                    <span>FUENTE: {item.fuente}</span>
                    {item.fuenteUrl && (
                      <a
                        href={item.fuenteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-300 underline hover:text-sky-200"
                      >
                        Abrir portal oficial ↗
                      </a>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* Pestaña 2: La Pizarra Completa */}
      {tab === 'pizarra' && expediente.nodosPizarra && expediente.aristasPizarra && (
        <div className="p-4">
          <EvidenceBoard
            nodos={expediente.nodosPizarra}
            aristas={expediente.aristasPizarra}
            onJumpToChapter={(chapterId) => {
              onJumpToChapter(chapterId);
              setTab('pruebas');
            }}
          />
        </div>
      )}

      {/* Pestaña 3: Cronología */}
      {tab === 'cronologia' && expediente.cronologia && (
        <div className="space-y-2.5 p-4">
          {expediente.cronologia.map((hito, i) => (
            <div
              key={i}
              className="flex flex-col justify-between gap-2 border-l-2 border-bs-border bg-[#0d131d] py-2.5 pr-3.5 pl-3.5 sm:flex-row sm:items-baseline"
            >
              <div className="space-y-1">
                <div className="font-mono text-xs font-bold tabular-nums text-white">
                  {hito.fecha}
                </div>
                <p className="m-0 text-xs leading-relaxed text-slate-300">{hito.evento}</p>
              </div>
              <span
                className={`shrink-0 self-start border px-2 py-0.5 font-mono text-[10.5px] ${NIVEL_ETIQUETA[hito.nivel].badgeClass}`}
              >
                {NIVEL_ETIQUETA[hito.nivel].label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Pestaña 4: Blindaje legal, fuentes públicas y buzón sobrio */}
      {tab === 'blindaje' && (
        <div className="space-y-4 p-4 text-xs">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(['hecho', 'diligencia', 'hipotesis'] as const).map((k) => (
              <div key={k} className="space-y-1.5 border border-bs-border bg-[#0d131d] p-3">
                <span className={`inline-block border px-2 py-0.5 font-mono text-[10.5px] ${NIVEL_ETIQUETA[k].badgeClass}`}>
                  {NIVEL_ETIQUETA[k].label}
                </span>
                <p className="m-0 leading-relaxed text-slate-300">{NIVEL_ETIQUETA[k].descripcion}</p>
              </div>
            ))}
          </div>

          {expediente.fuentesPublicasVerificadas && (
            <div className="space-y-2 border border-bs-border bg-[#0d131d] p-4">
              <h3 className="m-0 font-mono text-xs font-bold text-white uppercase">
                Fuentes institucionales y abiertas verificadas
              </h3>
              <ul className="m-0 space-y-1.5 pl-4 text-slate-300">
                {expediente.fuentesPublicasVerificadas.map((f) => (
                  <li key={f.nombre}>
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-300 underline hover:text-sky-200"
                    >
                      {f.nombre} ↗
                    </a>{' '}
                    <span className="font-mono text-[11px] text-slate-400">({f.licencia})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2 border border-bs-border border-l-2 border-l-bs-seal-bright bg-[#0d131d] p-4">
            <h3 className="m-0 font-mono text-xs font-bold text-white uppercase">
              Buzón de documentación y correcciones (sin formulario de terceros)
            </h3>
            <p className="m-0 leading-relaxed text-slate-300">
              Para aportar enlaces a boletines oficiales, resoluciones públicas o señalar una corrección documentada,
              escribe al canal editorial directo. Un formulario web estático de terceros no garantiza anonimato ni evita
              metadatos; por rigor y cumplimiento RGPD se evita recoger datos personales o adjuntos protegidos por derechos de autor.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bs-border pt-2.5 font-mono text-[11px]">
              <a
                href={`mailto:${CANAL_META.correoEditorial}?subject=${encodeURIComponent(`Documentación ${expediente.codigo} — Bajo Sello`)}`}
                className="font-bold text-bs-paper underline"
              >
                {CANAL_META.correoEditorial}
              </a>
              <span className="text-slate-400">{CANAL_META.avisoCorreo}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
