import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VIDEOS } from '../data/videos';

gsap.registerPlugin(ScrollTrigger);

interface Act0SurveillanceProps {
  reducedMotion: boolean;
}

interface BgNode {
  id: string;
  image?: string;
  code: string;
  lines?: string[];
  tag?: string;
  tagVariant?: 'red' | 'dark';
  sizeClass: string;
  offsetClass?: string;
}

export interface DossierSubject {
  id: string;
  code: string;
  reg: string;
  name: string;
  coords: string;
  statusTag: string;
  role: string;
  sources: string;
  cornerClass: string;
  dirX: -1 | 1;
  dirY: -1 | 1;
  /** Descomenta/define cuando añadas fotos reales en public/media/expedientes/ */
  image?: string;
}

// Columnas intercaladas fieles a Samaritan (sheet_1 y sheet_2):
// primero entran los flujos centrales con mucho texto técnico y fotos de tamaños variados,
// después se suman los flujos exteriores con hilos 1px entrelazados.
const CENTER_COLUMNS: BgNode[][] = [
  [
    { id: 'mc1-1', code: 'ANALYZING.AUDIO', tag: 'ANALYZING AUDIO', tagVariant: 'dark', lines: ['STREAM_03 // 48kHz', 'DIARIO_SESIONES_068', 'COINCIDENCIA: 94.2%'], sizeClass: 'w-4/5', offsetClass: 'ml-auto' },
    { id: 'mc1-2', image: './media/samaritan/ave-train.webp', code: 'AVE-318', sizeClass: 'h-40 w-full', offsetClass: 'mt-4' },
    { id: 'mc1-3', image: './media/samaritan/rail-junction.webp', code: 'PK-318.6', tag: 'LOADING DATA', tagVariant: 'red', sizeClass: 'h-14 w-3/5', offsetClass: 'mt-5' },
    { id: 'mc1-4', code: 'JRU_REG_04', lines: ['TELEMETRIA_SAM: OK', 'ENCLAVAMIENTO_04', 'VEL_REG: VERIFICADA', 'EXP. 710/000034'], sizeClass: 'w-11/12', offsetClass: 'ml-auto mt-6' },
    { id: 'mc1-5', image: './media/samaritan/parliament.webp', code: 'CONG-04', sizeClass: 'h-24 w-4/5', offsetClass: 'mt-2' },
    { id: 'mc1-6', image: './media/rail-bench-archive.webp', code: 'DOC-044', sizeClass: 'h-12 w-2/3', offsetClass: 'ml-auto mt-6' },
    { id: 'mc1-7', code: 'SEARCH_LOG', lines: ['SEARCHING_DATASTREAMS', 'HEMEROTECA_INDEX: 14', 'ACTA_COMISION // OK'], sizeClass: 'w-4/5', offsetClass: 'mt-3' },
    { id: 'mc1-8', image: './media/samaritan/station-platform.webp', code: 'EST-08', sizeClass: 'h-36 w-full', offsetClass: 'mt-5' },
    { id: 'mc1-9', image: './brand/banner-bajo-sello.webp', code: 'BS-001', sizeClass: 'h-16 w-3/4', offsetClass: 'ml-auto mt-4' }
  ],
  [
    { id: 'mc2-1', image: './media/samaritan/parliament.webp', code: 'SEN-068', sizeClass: 'h-18 w-3/5' },
    { id: 'mc2-2', code: 'SYS_TRACE', lines: ['40.4168° N / 3.7038° W', 'ACTIVE_TRACK_ID: 04', 'CONTRATO_BOE_112', 'FOLIO_014 // ANEXO B'], sizeClass: 'w-full', offsetClass: 'mt-6' },
    { id: 'mc2-3', image: './media/samaritan/station-platform.webp', code: 'AND-03', tag: 'TARGET ASSIGNED', tagVariant: 'red', sizeClass: 'h-40 w-[94%]', offsetClass: 'ml-auto mt-3' },
    { id: 'mc2-4', image: './media/rail-vitrine-hero.webp', code: 'VIT-018', sizeClass: 'h-12 w-3/5', offsetClass: 'mt-6' },
    { id: 'mc2-5', code: 'DB_QUERY', tag: 'LOADING DATA', tagVariant: 'dark', lines: ['CONSULTA: REG_PUBLICO', 'CRUCE_FECHAS: 100%', 'SIN_CONJETURAS'], sizeClass: 'w-5/6', offsetClass: 'ml-auto mt-4' },
    { id: 'mc2-6', image: './media/samaritan/ave-train.webp', code: 'TRN-088', sizeClass: 'h-32 w-full', offsetClass: 'mt-5' },
    { id: 'mc2-7', image: './media/samaritan/rail-junction.webp', code: 'VIA-319', sizeClass: 'h-14 w-3/4', offsetClass: 'mt-6' },
    { id: 'mc2-8', code: 'NODE_MAD', lines: ['REG_HORARIO 00:08:14', 'VERIF_DOC: COMPLETA'], sizeClass: 'w-3/4', offsetClass: 'ml-auto mt-3' },
    { id: 'mc2-9', image: './media/samaritan/parliament.webp', code: 'INST-07', sizeClass: 'h-36 w-full', offsetClass: 'mt-5' }
  ]
];

const OUTER_COLUMNS: BgNode[][] = [
  // Extremo izquierdo
  [
    { id: 'o1-1', image: './media/samaritan/ave-train.webp', code: 'TRN-104', sizeClass: 'h-28 w-full' },
    { id: 'o1-2', code: 'HEX_01', lines: ['0x4F2A // ARCHIVO', 'SENADO_ES: SES.68', 'INDICE_PRUEBAS'], sizeClass: 'w-4/5', offsetClass: 'ml-auto' },
    { id: 'o1-3', image: './media/samaritan/rail-junction.webp', code: 'PK-318', sizeClass: 'h-14 w-3/4' },
    { id: 'o1-4', image: './media/samaritan/station-platform.webp', code: 'AND-09', sizeClass: 'h-36 w-[90%]', offsetClass: 'ml-auto' },
    { id: 'o1-5', code: 'FEED_02', tag: 'ANALYZING', tagVariant: 'red', lines: ['HEMEROTECA_NAC', 'COTEJO_DIRECTO'], sizeClass: 'w-5/6' },
    { id: 'o1-6', image: './media/rail-bench-archive.webp', code: 'ARC-014', sizeClass: 'h-20 w-full' },
    { id: 'o1-7', image: './media/samaritan/parliament.webp', code: 'CONG-11', sizeClass: 'h-32 w-4/5', offsetClass: 'ml-auto' },
    { id: 'o1-8', code: 'LOG_88', lines: ['JRU_CAJA_NEGRA', 'TRAZA_PK_318.681'], sizeClass: 'w-3/4' },
    { id: 'o1-9', image: './media/samaritan/ave-train.webp', code: 'TRN-310', sizeClass: 'h-24 w-full' }
  ],
  // Izquierda interior
  [
    { id: 'o2-1', code: 'INDEX_A', lines: ['MINUTA_TRANSCRITA', 'VERS_OFICIAL vs ACTA', 'DELTA_DETECTADO'], sizeClass: 'w-5/6' },
    { id: 'o2-2', image: './media/rail-vitrine-hero.webp', code: 'VIT-003', sizeClass: 'h-18 w-3/4', offsetClass: 'ml-auto' },
    { id: 'o2-3', image: './media/samaritan/parliament.webp', code: 'CONG-01', sizeClass: 'h-34 w-full' },
    { id: 'o2-4', code: 'DATA_09', lines: ['SAM_PK 318,681', 'EXP_710/000034', 'DOC_VERIFICADO'], sizeClass: 'w-4/5', offsetClass: 'ml-auto' },
    { id: 'o2-5', image: './media/samaritan/ave-train.webp', code: 'AVE-204', sizeClass: 'h-16 w-2/3' },
    { id: 'o2-6', image: './brand/banner-bajo-sello.webp', code: 'BS-ARCH', sizeClass: 'h-24 w-[90%]', offsetClass: 'mx-auto' },
    { id: 'o2-7', image: './media/samaritan/rail-junction.webp', code: 'VIA-318', sizeClass: 'h-30 w-full' },
    { id: 'o2-8', code: 'SYNC_04', lines: ['RED_ARCHIVO: OK', 'CANAL_BAJO_SELLO'], sizeClass: 'w-3/4' },
    { id: 'o2-9', image: './media/rail-bench-archive.webp', code: 'ARC-022', sizeClass: 'h-22 w-5/6', offsetClass: 'ml-auto' }
  ],
  // Derecha interior
  [
    { id: 'o3-1', image: './media/samaritan/parliament.webp', code: 'MIN-02', tag: 'LOADING DATA', tagVariant: 'red', sizeClass: 'h-24 w-full' },
    { id: 'o3-2', code: 'BOE_112', lines: ['LICITACION_PUBLICA', 'ADJUDICACION_REG', 'ANEXO_TECNICO'], sizeClass: 'w-4/5', offsetClass: 'ml-auto' },
    { id: 'o3-3', image: './media/samaritan/ave-train.webp', code: 'AVE-318', sizeClass: 'h-16 w-3/4' },
    { id: 'o3-4', image: './media/rail-bench-archive.webp', code: 'DOC-077', sizeClass: 'h-36 w-[92%]', offsetClass: 'ml-auto' },
    { id: 'o3-5', code: 'TEL_08', lines: ['ENCLAVAMIENTO_04', 'SEÑAL_VERIFICADA', 'REF_EP01 // ACTIVO'], sizeClass: 'w-5/6' },
    { id: 'o3-6', image: './media/samaritan/station-platform.webp', code: 'EST-06', sizeClass: 'h-20 w-4/5', offsetClass: 'ml-auto' },
    { id: 'o3-7', image: './media/samaritan/rail-junction.webp', code: 'VIA-114', sizeClass: 'h-28 w-full' },
    { id: 'o3-8', code: 'CHK_99', lines: ['FUENTES_PRIMARIAS', 'VERIFICACION: 100%'], sizeClass: 'w-3/4', offsetClass: 'ml-auto' },
    { id: 'o3-9', image: './media/rail-vitrine-hero.webp', code: 'VIT-088', sizeClass: 'h-22 w-full' }
  ],
  // Extremo derecho
  [
    { id: 'o4-1', code: 'NODE_07', lines: ['40.4437° N / 3.7356° W', 'STREAM_CONGRESO', 'DATOS_ABIERTOS'], sizeClass: 'w-4/5', offsetClass: 'ml-auto' },
    { id: 'o4-2', image: './media/samaritan/parliament.webp', code: 'INST-04', sizeClass: 'h-34 w-full' },
    { id: 'o4-3', image: './media/samaritan/rail-junction.webp', code: 'VIA-318', sizeClass: 'h-14 w-3/4' },
    { id: 'o4-4', code: 'REG_24', tag: 'ANALYZING', tagVariant: 'dark', lines: ['SUMARIO_PUBLICO', 'ACTA_COMPLETA'], sizeClass: 'w-5/6', offsetClass: 'ml-auto' },
    { id: 'o4-5', image: './media/samaritan/station-platform.webp', code: 'EST-12', sizeClass: 'h-28 w-[90%]' },
    { id: 'o4-6', image: './media/samaritan/ave-train.webp', code: 'AVE-07', sizeClass: 'h-20 w-4/5', offsetClass: 'ml-auto' },
    { id: 'o4-7', image: './media/rail-bench-archive.webp', code: 'ARC-099', sizeClass: 'h-32 w-full' },
    { id: 'o4-8', code: 'END_04', lines: ['EXPEDIENTE_LISTO', 'APERTURA_HERO'], sizeClass: 'w-3/4' },
    { id: 'o4-9', image: './media/samaritan/parliament.webp', code: 'CONG-18', sizeClass: 'h-24 w-full' }
  ]
];

// Las 4 tarjetas están ANCLADAS AL CENTRO (top-1/2 left-1/2), grandes,
// con EXACTAMENTE la misma separación horizontal y vertical entre ellas (calculada sobre tamaño real)
// y convergen fundiéndose en fade-out simultáneo hacia el centro exacto (x:0, y:0).
const DOSSIER_SUBJECTS: DossierSubject[] = [
  {
    id: 'abalos',
    code: 'EXP. 01',
    reg: 'REG. 01 / AB-24',
    name: 'ÁBALOS',
    coords: '40.4168° N / 3.7038° W',
    statusTag: 'EXPEDIENTE ACTIVO',
    role: 'EXMINISTRO · CONGRESO',
    sources: 'SENADO · HEMEROTECA',
    cornerClass: 'dossier-tl',
    dirX: -1,
    dirY: -1
  },
  {
    id: 'koldo',
    code: 'EXP. 02',
    reg: 'REG. 02 / KG-24',
    name: 'KOLDO GARCÍA',
    coords: '40.4212° N / 3.6919° W',
    statusTag: 'CRUCE EN ARCHIVO',
    role: 'EXASESOR MINISTERIAL',
    sources: 'COMISIÓN · REG. PÚBLICO',
    cornerClass: 'dossier-bl',
    dirX: -1,
    dirY: 1
  },
  {
    id: 'aldama',
    code: 'EXP. 03',
    reg: 'REG. 03 / VA-24',
    name: 'V. DE ALDAMA',
    coords: '40.4344° N / 3.6881° W',
    statusTag: 'NUEVOS DATOS',
    role: 'EMPRESARIO · DECLAR.',
    sources: 'SUMARIO PÚBLICO · PRENSA',
    cornerClass: 'dossier-tr',
    dirX: 1,
    dirY: -1
  },
  {
    id: 'sanchez',
    code: 'EXP. 04',
    reg: 'REG. 04 / PS-24',
    name: 'PEDRO SÁNCHEZ',
    coords: '40.4437° N / 3.7356° W',
    statusTag: 'COTEJO OFICIAL',
    role: 'PRES. DEL GOBIERNO',
    sources: 'CONGRESO · COMP. OFICIAL',
    cornerClass: 'dossier-br',
    dirX: 1,
    dirY: 1
  }
];

const WAVEFORM_BARS = [38, 72, 50, 92, 44, 80, 62, 100, 48, 76, 34, 88, 56, 68, 42, 95, 52, 74];

export function Act0Surveillance({ reducedMotion }: Act0SurveillanceProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const circuitSvgRef = useRef<SVGSVGElement | null>(null);
  const dossierLinksRef = useRef<SVGGElement | null>(null);

  const featured = VIDEOS.find((v) => v.destacado) ?? VIDEOS[0];
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktopViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!trackRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add({ isDesktop: '(min-width: 1024px)' }, (context) => {
        if (!context.conditions?.isDesktop || !trackRef.current) return;

        const circuitPaths = circuitSvgRef.current
          ? Array.from(circuitSvgRef.current.querySelectorAll<SVGPathElement>('.sam-circuit-path'))
          : [];
        circuitPaths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        const dossierLinkPaths = dossierLinksRef.current
          ? Array.from(dossierLinksRef.current.querySelectorAll<SVGPathElement>('.dossier-link-path'))
          : [];
        dossierLinkPaths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        // Estados iniciales: la consola de arranque entra con fade-in al hacer scroll
        // y la barra de carga empieza completamente vacía (scaleX: 0).
        gsap.set('.sam-console-frame', { autoAlpha: 0, scale: 0.97 });
        gsap.set('.sam-boot-bar', { scaleX: 0 });
        gsap.set('.sam-layer-center', { opacity: 0 });
        gsap.set('.sam-layer-outer', { opacity: 0 });
        gsap.set('.sam-col-up', { yPercent: 0 });
        gsap.set('.sam-col-down', { yPercent: -34 });
        gsap.set('.sam-status-2', { opacity: 0 });
        gsap.set('.sam-status-3', { opacity: 0 });

        // Medir el tamaño real de tarjeta vertical para garantizar gapX === gapY (nunca se tocan)
        const sampleCard = trackRef.current.querySelector<HTMLElement>('.dossier-tl');
        const cardW = sampleCard?.offsetWidth || 340;
        const cardH = sampleCard?.offsetHeight || 428;
        const maxGapForHeight = Math.max(32, window.innerHeight - 86 - cardH * 2);
        const equalGap = Math.min(64, maxGapForHeight);
        const halfOffsetX = cardW / 2 + equalGap / 2;
        const halfOffsetY = cardH / 2 + equalGap / 2;
        const centerShiftY = 18; // compensar la navbar superior de 56px

        // 4 tarjetas verticales ancladas al centro exacto (xPercent: -50, yPercent: -50)
        DOSSIER_SUBJECTS.forEach((s) => {
          gsap.set(`.${s.cornerClass}`, {
            xPercent: -50,
            yPercent: -50,
            x: s.dirX * (halfOffsetX + 60),
            y: centerShiftY + s.dirY * (halfOffsetY + 48),
            scale: 0.92,
            autoAlpha: 0
          });
        });

        gsap.set('.dossier-hub-center', { autoAlpha: 0, scale: 0.9 });
        gsap.set('.sam-radar-layer', { opacity: 0 });
        gsap.set('.sam-radar-node', { opacity: 0, scale: 0.45, transformOrigin: 'center' });
        gsap.set('.sam-radar-pulse', { scale: 0.6, opacity: 0.9, transformOrigin: 'center' });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true
          }
        });

        // ------------------------------------------------------------------
        // TIEMPO 1 (0% -> 12%): Arranque minimalista limpio Samaritan (sheet_1 frame 1)
        // En scroll 0 la consola no está visible; entra en fade-in y luego arranca la barra desde 0
        // ------------------------------------------------------------------
        tl.to('.sam-console-frame', { autoAlpha: 1, scale: 1, duration: 0.045, ease: 'power1.out' }, 0.005)
          .to('.sam-boot-bar', { scaleX: 1, duration: 0.075, ease: 'none' }, 0.045)
          .to('.sam-scroll-cue', { opacity: 0, y: -8, duration: 0.05, ease: 'none' }, 0.02)

          // ------------------------------------------------------------------
          // TIEMPO 2 (12% -> 36%): Interfaz Samaritan progresiva:
          // primero aparecen las columnas del CENTRO con texto/fotos + hilos 1px,
          // luego se suman las columnas EXTERIORES intercaladas
          // ------------------------------------------------------------------
          .to('.sam-layer-center', { opacity: 1, duration: 0.06, ease: 'none' }, 0.12)
          .to('.sam-status-1', { opacity: 0, duration: 0.02, ease: 'none' }, 0.13)
          .to('.sam-status-2', { opacity: 1, duration: 0.02, ease: 'none' }, 0.14)
          .to('.sam-layer-outer', { opacity: 1, duration: 0.08, ease: 'none' }, 0.21)
          .to('.sam-col-up', { yPercent: -34, duration: 0.72, ease: 'none' }, 0.12)
          .to('.sam-col-down', { yPercent: 0, duration: 0.72, ease: 'none' }, 0.12);

        circuitPaths.forEach((path, idx) => {
          tl.to(
            path,
            { strokeDashoffset: 0, duration: 0.13, ease: 'none' },
            0.13 + idx * 0.012
          );
        });

        tl.to('.sam-status-2', { opacity: 0, duration: 0.02, ease: 'none' }, 0.27)
          .to('.sam-status-3', { opacity: 1, duration: 0.02, ease: 'none' }, 0.28)

          // ------------------------------------------------------------------
          // TIEMPO 3 (35% -> 72%): Entran las 4 TARJETAS GRANDES CENTRADAS (mosaico 2x2)
          // alrededor de la consola compacta con hilos rojos y anillos radar
          // ------------------------------------------------------------------
          .to('.sam-console-frame', { autoAlpha: 0, scale: 0.92, duration: 0.04, ease: 'none' }, 0.35)
          .to('.sam-corner-meta', { opacity: 0, duration: 0.05, ease: 'none' }, 0.35)
          .to('.sam-radar-layer', { opacity: 1, duration: 0.03, ease: 'none' }, 0.36);

        DOSSIER_SUBJECTS.forEach((s, idx) => {
          tl.to(
            `.${s.cornerClass}`,
            {
              autoAlpha: 1,
              x: s.dirX * halfOffsetX,
              y: centerShiftY + s.dirY * halfOffsetY,
              scale: 1,
              duration: 0.06,
              ease: 'none'
            },
            0.37 + idx * 0.055
          );
        });

        dossierLinkPaths.forEach((path, idx) => {
          tl.to(
            path,
            { strokeDashoffset: 0, duration: 0.07, ease: 'none' },
            0.40 + idx * 0.045
          );
        });

        tl.to('.dossier-hub-center', { autoAlpha: 1, scale: 1, duration: 0.06, ease: 'none' }, 0.56)
          .to(
            '.sam-radar-node',
            { opacity: 1, scale: 1, stagger: 0.02, duration: 0.05, ease: 'none' },
            0.57
          )
          .to(
            '.sam-radar-pulse',
            { scale: 1.32, opacity: 0.35, stagger: 0.02, duration: 0.14, ease: 'none' },
            0.59
          )

          // ------------------------------------------------------------------
          // TIEMPO 4 y 5 (65% -> 84%):
          // 1. Salen fondo, hilos y consola central (65% -> 74%)
          // 2. El FADE-OUT de las 4 tarjetas empieza ANTES de que se muevan (68% -> 83%)
          // 3. El desplazamiento hacia el centro arranca después (71% -> 84%) y
          //    se frena lejos de tocarse (margen sobrante > 40% del gap)
          // ------------------------------------------------------------------
          .to('.sam-col-left', { xPercent: -16, opacity: 0, duration: 0.09, ease: 'none' }, 0.65)
          .to('.sam-col-right', { xPercent: 16, opacity: 0, duration: 0.09, ease: 'none' }, 0.65)
          .to('.sam-circuit-layer', { opacity: 0, duration: 0.08, ease: 'none' }, 0.66)
          .to('.sam-grid-bg', { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.66)
          .to('.sam-radar-layer', { opacity: 0, scale: 1.06, duration: 0.08, ease: 'none' }, 0.66)
          .to('.dossier-hub-center', { scale: 1.12, autoAlpha: 0, duration: 0.07, ease: 'none' }, 0.66)

          // Fade-out arranca ANTES del desplazamiento (0.68 -> 0.83)
          .to(
            '.dossier-tl, .dossier-bl, .dossier-tr, .dossier-br',
            { autoAlpha: 0, duration: 0.15, ease: 'power1.inOut' },
            0.68
          );

        // Acercamiento suave hacia el centro SIN llegar nunca a tocarse (arranca en 0.71, después del fade)
        const driftIn = Math.max(10, equalGap * 0.26);
        DOSSIER_SUBJECTS.forEach((s) => {
          tl.to(
            `.${s.cornerClass}`,
            {
              x: s.dirX * (halfOffsetX - driftIn),
              y: centerShiftY + s.dirY * (halfOffsetY - driftIn),
              scale: 0.95,
              duration: 0.13,
              ease: 'power1.out'
            },
            0.71
          );
        });
      });

      return () => mm.revert();
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktopViewport]);

  if (reducedMotion) {
    return (
      <section
        id="prologo"
        aria-label="Prólogo del sistema de archivo Bajo Sello"
        className="mx-auto max-w-6xl px-6 pt-28 pb-10 sm:px-8"
      >
        <div className="border-2 border-[#0e0f11] bg-[#0e0f11] p-4">
          <div className="mb-4 flex items-center justify-between border-b border-[#2d3036] pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efece6]">
            <span className="text-[#c81e1e]">BUSCANDO: EXPEDIENTE {featured.numero}</span>
            <span>4 REGISTROS EN ARCHIVO</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DOSSIER_SUBJECTS.map((subject) => (
              <TacticalDossierCard key={subject.id} subject={subject} compact />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="prologo"
      ref={trackRef}
      aria-label="Intro interactiva estilo Samaritan de Person of Interest"
      className="relative lg:h-[420vh]"
    >
      {/* Escenario sticky 100vh sobre Papel Archivo (#EFECE6), sin bordes divisorios */}
      <div className="relative flex min-h-[54svh] w-full flex-col items-center justify-center overflow-hidden bg-[#efece6] pt-20 pb-12 lg:sticky lg:top-0 lg:h-screen lg:min-h-0 lg:flex-row lg:py-0">
        {/* Cuadrícula milimetrada sutil (solo en Samaritan; se funde a #EFECE6 al salir) */}
        <div
          aria-hidden="true"
          className="sam-grid-bg paper-grid-subtle pointer-events-none absolute inset-0 opacity-65"
        />
        {/* Fundido inferior de la cuadrícula a #EFECE6 en móvil/tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#efece6] lg:hidden"
        />

        {/* Reglas milimetradas verticales en bordes */}
        <div
          aria-hidden="true"
          className="sam-corner-meta pointer-events-none absolute inset-y-20 left-2 z-20 hidden w-2.5 opacity-45 lg:block"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #1c1d1f 0px, #1c1d1f 1px, transparent 1px, transparent 8px)'
          }}
        />
        <div
          aria-hidden="true"
          className="sam-corner-meta pointer-events-none absolute inset-y-20 right-2 z-20 hidden w-2.5 opacity-45 lg:block"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #1c1d1f 0px, #1c1d1f 1px, transparent 1px, transparent 8px)'
          }}
        />

        {/* Metadatos superiores bajo navbar */}
        <div className="sam-corner-meta pointer-events-none absolute top-17 right-6 left-6 z-20 hidden items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#1c1d1f] lg:flex">
          <span className="inline-flex items-center gap-2 border border-[#1c1d1f]/25 bg-[#efece6]/95 px-2.5 py-1">
            <span className="h-1.5 w-1.5 bg-[#c81e1e]" />
            SAMARITAN // FLUJO DE ARCHIVO
          </span>
          <span className="border border-[#1c1d1f]/25 bg-[#efece6]/95 px-2.5 py-1 text-[#5e5b54]">
            REF. {featured.numero} · DATASTREAMS ACTIVOS
          </span>
        </div>

        {/* ================================================================
            CAPA 1: MURO SAMARITAN PROGRESIVO, INTERCALADO Y COMPLETO DE ARRIBA A ABAJO
            (Se duplica cada tira para que NUNCA quede vacío abajo ni arriba en 1080p/4K;
             solo se monta en >= 1024px para no cargar ~60 nodos <img> en móvil)
           ================================================================ */}
        {isDesktopViewport && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden px-5 lg:grid lg:grid-cols-[1.05fr_0.9fr_1.18fr_1.12fr_0.9fr_1.05fr] lg:gap-3"
          >
          {/* Columna 1 exterior izq */}
          <div className="sam-layer-outer sam-col-left sam-col-up flex flex-col gap-3 py-2">
            {[...OUTER_COLUMNS[0], ...OUTER_COLUMNS[0]].map((item, i) => (
              <BgNodeCell key={`${item.id}-${i}`} item={item} />
            ))}
          </div>

          {/* Columna 2 interior izq */}
          <div className="sam-layer-outer sam-col-left sam-col-down flex flex-col gap-3 py-2">
            {[...OUTER_COLUMNS[1], ...OUTER_COLUMNS[1]].map((item, i) => (
              <BgNodeCell key={`${item.id}-${i}`} item={item} />
            ))}
          </div>

          {/* Columna 3 CENTRO izq (aparece PRIMERO, con huecos vacíos intercalados) */}
          <div className="sam-layer-center sam-col-left sam-col-up flex flex-col gap-4 py-2">
            {[...CENTER_COLUMNS[0], ...CENTER_COLUMNS[0]].map((item, i) => (
              <BgNodeCell key={`${item.id}-${i}`} item={item} />
            ))}
          </div>

          {/* Columna 4 CENTRO der (aparece PRIMERO, con huecos vacíos intercalados) */}
          <div className="sam-layer-center sam-col-right sam-col-down flex flex-col gap-4 py-2">
            {[...CENTER_COLUMNS[1], ...CENTER_COLUMNS[1]].map((item, i) => (
              <BgNodeCell key={`${item.id}-${i}`} item={item} />
            ))}
          </div>

          {/* Columna 5 interior der */}
          <div className="sam-layer-outer sam-col-right sam-col-up flex flex-col gap-3 py-2">
            {[...OUTER_COLUMNS[2], ...OUTER_COLUMNS[2]].map((item, i) => (
              <BgNodeCell key={`${item.id}-${i}`} item={item} />
            ))}
          </div>

            {/* Columna 6 exterior der */}
            <div className="sam-layer-outer sam-col-right sam-col-down flex flex-col gap-3 py-2">
              {[...OUTER_COLUMNS[3], ...OUTER_COLUMNS[3]].map((item, i) => (
                <BgNodeCell key={`${item.id}-${i}`} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            CAPA 2: RED DENSA DE HILOS ORTOGONALES 1PX ENTRE IMÁGENES Y TEXTOS
           ================================================================ */}
        <svg
          ref={circuitSvgRef}
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="sam-circuit-layer pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
        >
          <g fill="none" stroke="#1c1d1f" strokeWidth="1" strokeOpacity="0.68">
            <path className="sam-circuit-path" d="M 40 135 H 360 V 340 H 580" />
            <path className="sam-circuit-path" d="M 90 480 H 410 V 260 H 640" />
            <path className="sam-circuit-path" d="M 110 755 H 440 V 530 H 620" />
            <path className="sam-circuit-path" d="M 1400 155 H 1080 V 350 H 860" />
            <path className="sam-circuit-path" d="M 1350 470 H 1020 V 275 H 800" />
            <path className="sam-circuit-path" d="M 1320 735 H 990 V 525 H 820" />
            <path className="sam-circuit-path" d="M 235 60 V 840" />
            <path className="sam-circuit-path" d="M 495 60 V 840" />
            <path className="sam-circuit-path" d="M 945 60 V 840" />
            <path className="sam-circuit-path" d="M 1205 60 V 840" />
            <path className="sam-circuit-path" d="M 40 295 H 1400" strokeOpacity="0.32" />
            <path className="sam-circuit-path" d="M 40 615 H 1400" strokeOpacity="0.32" />
          </g>
          <g fill="#1c1d1f" fillOpacity="0.88">
            <rect x="357" y="132" width="6" height="6" />
            <rect x="407" y="477" width="6" height="6" />
            <rect x="492" y="292" width="6" height="6" />
            <rect x="942" y="292" width="6" height="6" />
            <rect x="1077" y="347" width="6" height="6" />
            <rect x="987" y="522" width="6" height="6" />
            <rect x="232" y="612" width="6" height="6" />
            <rect x="1202" y="612" width="6" height="6" />
          </g>
        </svg>

        {/* ================================================================
            CAPA 3: HILOS ROJOS CONVERGENTES + ANILLOS RADAR
           ================================================================ */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="sam-radar-layer pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
        >
          <g ref={dossierLinksRef} fill="none" stroke="#c81e1e" strokeWidth="1.6">
            <path className="dossier-link-path" d="M 475 265 H 640 V 450" />
            <path className="dossier-link-path" d="M 475 635 H 640 V 450" />
            <path className="dossier-link-path" d="M 965 265 H 800 V 450" />
            <path className="dossier-link-path" d="M 965 635 H 800 V 450" />
          </g>

          <g className="sam-radar-node" transform="translate(720, 450)">
            <circle className="sam-radar-pulse" r="145" fill="#c81e1e" fillOpacity="0.06" stroke="#c81e1e" strokeWidth="1" strokeOpacity="0.45" />
            <circle r="76" fill="#c81e1e" fillOpacity="0.09" stroke="#c81e1e" strokeWidth="1.2" strokeOpacity="0.55" />
          </g>
        </svg>

        {/* ================================================================
            CONSOLA INICIAL SAMARITAN (0% -> 35%)
           ================================================================ */}
        <div className="sam-console-frame pointer-events-none relative z-30 mx-6 w-full max-w-[420px] border-2 border-[#0e0f11] bg-[#efece6] shadow-[0_18px_48px_rgba(14,15,17,0.24)] lg:opacity-0">
          <div className="flex items-center justify-between bg-[#0e0f11] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
            <span className="text-[#c81e1e]">BUSCANDO: EXPEDIENTE {featured.numero}</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-[#efece6]/75">
              <span className="h-1.5 w-1.5 bg-[#c81e1e]" />
              LIVE
            </span>
          </div>

          <div className="relative min-h-[112px] px-5 py-4">
            <div className="sam-status-1">
              <span className="inline-block bg-[#c81e1e] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">
                TARGET ASSIGNED
              </span>
              <p className="mt-2.5 font-mono text-sm font-bold uppercase tracking-[0.16em] text-[#0e0f11]">
                INICIANDO BÚSQUEDA<span className="animate-pulse text-[#c81e1e]">_</span>
              </p>
              <div className="mt-3.5 h-[3px] w-full overflow-hidden bg-[#c9c4b8]">
                <div className="sam-boot-bar h-full w-full origin-left bg-[#c81e1e]" />
              </div>
            </div>

            <div className="sam-status-2 absolute inset-0 hidden px-5 py-4 lg:block">
              <span className="inline-block bg-[#c81e1e] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">
                SEARCHING DATASTREAMS
              </span>
              <p className="mt-2.5 font-mono text-sm font-bold uppercase tracking-[0.15em] text-[#0e0f11]">
                ACCEDIENDO A HEMEROTECA
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5e5b54]">
                ACTIVE_TRACK_ID // ACTAS · VÍAS · CONGRESO
              </p>
            </div>

            <div className="sam-status-3 absolute inset-0 hidden px-5 py-4 lg:block">
              <span className="inline-block bg-[#c81e1e] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">
                4 COINCIDENCIAS FIJADAS
              </span>
              <p className="mt-2.5 font-mono text-sm font-bold uppercase tracking-[0.15em] text-[#0e0f11]">
                CRUZANDO REGISTROS PÚBLICOS
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#c81e1e]">
                CONVERGENCIA CENTRAL ACTIVA...
              </p>
            </div>
          </div>
        </div>

        {/* ================================================================
            CAPA 4: LAS 4 TARJETAS RECTANGULARES A LO ALTO (MÁS ANCHAS, GAP X === GAP Y)
            Empiezan el fade-out antes de moverse y desaparecen sin llegar a tocarse
           ================================================================ */}
        <div className="pointer-events-none absolute inset-0 z-40 hidden lg:block">
          {DOSSIER_SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className={`${subject.cornerClass} pointer-events-auto absolute top-1/2 left-1/2 w-[312px] xl:w-[340px]`}
            >
              <TacticalDossierCard subject={subject} />
            </div>
          ))}
        </div>

        {/* ================================================================
            CAPA 5: CONSOLA CENTRAL COMPACTA EN EL PASILLO CENTRAL (z-50)
           ================================================================ */}
        <div className="dossier-hub-center pointer-events-auto absolute top-1/2 left-1/2 z-50 hidden w-[264px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 border-2 border-[#0e0f11] bg-[#efece6] shadow-[0_20px_54px_rgba(14,15,17,0.42)] transition-colors duration-200 hover:border-[#c81e1e] lg:block xl:w-[280px]">
          <div className="flex items-center justify-between bg-[#0e0f11] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-1.5 text-[#c81e1e]">
              <span
                aria-hidden="true"
                className="inline-block h-0 w-0 border-x-[3.5px] border-t-[6px] border-x-transparent border-t-[#c81e1e]"
              />
              BUSCANDO: {featured.numero}
            </span>
            <span className="text-[8px] text-[#efece6]/70">01–04</span>
          </div>

          <div className="flex items-center justify-between gap-2.5 px-3 py-2">
            <div className="min-w-0">
              <span className="inline-block bg-[#c81e1e] px-1.5 py-0.5 font-mono text-[7.5px] font-bold uppercase tracking-[0.16em] text-white">
                TARGET ASSIGNED
              </span>
              <h2 className="mt-0.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0e0f11]">
                EXPEDIENTE LOCALIZADO
              </h2>
            </div>

            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#c81e1e]/45 bg-[#c81e1e]/10"
              />
              <span
                aria-hidden="true"
                className="absolute inset-1 rounded-full border-2 border-[#c81e1e]"
              />
              <span
                aria-hidden="true"
                className="relative h-0 w-0 translate-y-0.5 border-x-[4px] border-t-[7px] border-x-transparent border-t-[#c81e1e]"
              />
            </div>
          </div>
        </div>

        {/* Invitación discreta al scroll (en flujo bajo la consola en móvil para no solaparse) */}
        <div className="sam-scroll-cue pointer-events-none relative z-30 mt-6 max-w-[calc(100%-2.5rem)] border border-[#0e0f11]/25 bg-[#efece6]/95 px-3 py-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#1c1d1f] lg:absolute lg:bottom-9 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:tracking-[0.24em]">
          DESPLAZA PARA INICIAR EL EXPEDIENTE ↓
        </div>
      </div>
    </section>
  );
}

function TacticalDossierCard({
  subject,
  compact = false
}: {
  subject: DossierSubject;
  compact?: boolean;
}) {
  return (
    <article className="group relative border border-[#0e0f11] bg-[#0e0f11] p-2.5 text-[#efece6] shadow-[0_22px_56px_rgba(14,15,17,0.42)] transition-all duration-200 hover:border-[#c81e1e] hover:shadow-[0_26px_64px_rgba(200,30,30,0.26)]">
      {/* Halo radar rojo en esquina superior izquierda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -left-5 -z-10 h-14 w-14 rounded-full border border-[#c81e1e]/45 bg-[#c81e1e]/15 shadow-[0_0_24px_rgba(200,30,30,0.3)]"
      />

      <span aria-hidden="true" className="pointer-events-none absolute top-0.5 left-1 font-mono text-[9px] text-[#efece6]/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute top-0.5 right-1 font-mono text-[9px] text-[#efece6]/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0.5 left-1 font-mono text-[9px] text-[#efece6]/40">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute right-1 bottom-0.5 font-mono text-[9px] text-[#efece6]/40">+</span>

      <div className="border border-[#2b2e34] p-2.5">
        <div className="flex items-start justify-between gap-2 pb-2">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#efece6]">
              <span
                aria-hidden="true"
                className="inline-block h-0 w-0 shrink-0 border-x-[5px] border-t-[9px] border-x-transparent border-t-[#c81e1e]"
              />
              <span className="truncate">
                <span className="text-[#c81e1e]">///</span> {subject.name}
              </span>
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9ca3af]">
              {subject.code} · {subject.coords}
            </p>
          </div>
        </div>

        {/* Visor fotográfico rectangular a lo alto adaptado al alto de pantalla (nunca choca con la navbar) */}
        <div
          className={`relative overflow-hidden border border-[#3a3d45] bg-[#16181c] ${
            compact ? 'h-32' : 'h-[clamp(150px,20.5vh,224px)]'
          }`}
        >
          {subject.image ? (
            <img
              src={subject.image}
              alt={`Archivo ${subject.name}`}
              loading="lazy"
              className="h-full w-full object-cover contrast-125 grayscale"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center px-3 text-center"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(239,236,230,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,236,230,0.05) 1px, transparent 1px)',
                backgroundSize: '14px 14px'
              }}
            >
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#efece6]/85">
                {subject.reg}
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#c81e1e]">
                BIO-SCAN // FOTO PENDIENTE
              </span>
            </div>
          )}

          <svg
            viewBox="0 0 220 120"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M 10 24 V 10 H 24 M 196 10 H 210 V 24 M 10 96 V 110 H 24 M 196 110 H 210 V 96"
              fill="none"
              stroke="#c81e1e"
              strokeWidth="1.4"
            />
            <path
              d="M 68 34 V 24 H 78 M 142 24 H 152 V 34 M 68 86 V 96 H 78 M 142 96 H 152 V 86"
              fill="none"
              stroke="#c81e1e"
              strokeWidth="1.6"
            />
            <line x1="56" y1="60" x2="78" y2="60" stroke="#c81e1e" strokeWidth="1" strokeOpacity="0.85" />
            <line x1="142" y1="60" x2="164" y2="60" stroke="#c81e1e" strokeWidth="1" strokeOpacity="0.85" />
            <line x1="110" y1="48" x2="110" y2="72" stroke="#c81e1e" strokeWidth="0.9" strokeOpacity="0.6" />
          </svg>
        </div>

        {/* Tabla de telemetría intensa */}
        <div className="mt-2 space-y-1 border-t border-[#2b2e34] pt-2 font-mono text-[9.5px] uppercase tracking-[0.11em]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#9ca3af]">ESTADO:</span>
            <span className="bg-[#c81e1e] px-2 py-0.5 text-[9px] font-bold tracking-[0.13em] text-white">
              [ {subject.statusTag} ]
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="shrink-0 text-[#9ca3af]">ROL:</span>
            <span className="truncate font-semibold text-[#efece6]">{subject.role}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="shrink-0 text-[#9ca3af]">FUENTES:</span>
            <span className="truncate text-[#d1d5db]">{subject.sources}</span>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-[#2b2e34] pt-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#c81e1e]">
          <span>NUEVOS DATOS ADQUIRIDOS</span>
          <div className="flex h-2.5 items-end gap-[1.5px]" aria-hidden="true">
            {WAVEFORM_BARS.slice(0, 8).map((h, i) => (
              <span
                key={i}
                className={i % 2 === 0 ? 'w-[1.5px] bg-[#c81e1e]' : 'w-[1.5px] bg-[#efece6]/45'}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function BgNodeCell({ item }: { item: BgNode }) {
  if (item.image) {
    return (
      <div
        className={`relative overflow-hidden border border-[#1c1d1f]/40 bg-[#111214] ${item.sizeClass} ${
          item.offsetClass ?? ''
        }`}
      >
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover contrast-125 grayscale"
        />
        <span className="absolute right-1 bottom-1 bg-[#0e0f11]/85 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#efece6]">
          {item.code}
        </span>
        {item.tag && (
          <span
            className={`absolute top-1 left-1 px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-white ${
              item.tagVariant === 'dark' ? 'bg-[#0e0f11]' : 'bg-[#c81e1e]'
            }`}
          >
            {item.tag}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`border border-[#1c1d1f]/30 bg-[#e5e1d8]/92 px-2.5 py-2 font-mono text-[8.5px] leading-relaxed uppercase tracking-[0.13em] text-[#1c1d1f] ${item.sizeClass} ${
        item.offsetClass ?? ''
      }`}
    >
      <div className="mb-1 flex items-center justify-between border-b border-[#1c1d1f]/20 pb-0.5 text-[8px] text-[#5e5b54]">
        <span className="font-bold text-[#0e0f11]">{item.code}</span>
        {item.tag ? (
          <span
            className={`px-1 py-0.5 text-[7.5px] font-bold text-white ${
              item.tagVariant === 'dark' ? 'bg-[#0e0f11]' : 'bg-[#c81e1e]'
            }`}
          >
            {item.tag}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 bg-[#c81e1e]" />
        )}
      </div>
      {item.lines?.map((line) => (
        <p key={line} className="truncate">
          {line}
        </p>
      ))}
    </div>
  );
}
