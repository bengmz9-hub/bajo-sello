export interface RecorteOficial {
  id: string;
  fuente: string;
  fecha: string;
  extracto: string;
  segmentos: SegmentoTachado[];
}

export interface SegmentoTachado {
  texto: string;
  tachado?: boolean;
}

export interface DesclasificacionHero {
  referencia: string;
  recortes: RecorteOficial[];
  citaOficial: string;
  fuenteCita: string;
}

export interface VideoCanal {
  id: string;
  numero: string;
  youtubeId: string;
  titulo: string;
  resumen: string;
  categoria: string;
  duracion: string;
  fechaPublicacion: string;
  accentColor: string;
  /** Marca el episodio que alimenta el Hero y ocupa el bloque de Estreno Destacado */
  destacado?: boolean;
  /** Ruta opcional a una miniatura personalizada en public/media/ */
  thumbnailCustom?: string;
  /** Material documental real para la secuencia de desclasificación del Hero */
  desclasificacion?: DesclasificacionHero;
}

/**
 * CÓMO AÑADIR UN NUEVO VÍDEO AL CANAL (30 SEGUNDOS):
 * 1. Añade un nuevo objeto al principio de este array.
 * 2. Pon `destacado: true` en el nuevo episodio (y quítalo del anterior).
 * 3. Rellena `desclasificacion` si quieres que el Hero desclasifique datos de este estreno.
 * 4. A partir de 2 vídeos, la parrilla de Archivo del Canal aparece automáticamente.
 */
export const VIDEOS: VideoCanal[] = [
  {
    id: 'alta-velocidad-avisos-ignorados',
    numero: 'EP. 01',
    youtubeId: 'LO6p0pZWKGc',
    titulo: '116 víctimas en Alta Velocidad: 8 años de avisos ignorados',
    resumen:
      'Investigación documental de 36 minutos basada en cajas negras JRU, registros públicos de contratación, actas parlamentarias y peritajes técnicos sobre la LAV Madrid–Sevilla.',
    categoria: 'Infraestructuras',
    duracion: '35:58',
    fechaPublicacion: '15 dic 2026',
    accentColor: '#a62626',
    destacado: true,
    desclasificacion: {
      referencia: 'DIARIO DE SESIONES · SENADO SESIÓN 68 · EXP. 710/000034',
      recortes: [
        {
          id: 'r1',
          fuente: 'ACTA PARLAMENTARIA · SENADO',
          fecha: 'SESIÓN 68 · EXP. 710/000034',
          extracto:
            'Comparecencia extraordinaria sobre la seguridad en el corredor de Alta Velocidad Madrid–Sevilla.',
          segmentos: [
            { texto: 'Comparecencia extraordinaria sobre la ' },
            { texto: 'seguridad en el corredor', tachado: true },
            { texto: ' de Alta Velocidad ' },
            { texto: 'Madrid–Sevilla', tachado: true },
            { texto: '.' }
          ]
        },
        {
          id: 'r2',
          fuente: 'REGISTRO JRU · CAJAS NEGRAS',
          fecha: '18 ENE 2026 · 19:43 H',
          extracto:
            'Los registradores jurídicos descartan fallo de material rodante o error de conducción en PK 318,681.',
          segmentos: [
            { texto: 'Las cajas negras JRU ' },
            { texto: 'descartan fallo de trenes', tachado: true },
            { texto: ' o error de conducción en ' },
            { texto: 'PK 318,681', tachado: true },
            { texto: '.' }
          ]
        },
        {
          id: 'r3',
          fuente: 'TELEMETRÍA SAM · HORNACHUELOS',
          fecha: '17 ENE 2026 · 21:46 H',
          extracto:
            'Caída registrada en circuito de vía de 2,2 V a 1,5 V veintidós horas antes del descarrilamiento.',
          segmentos: [
            { texto: 'Caída de tensión de ' },
            { texto: '2,2 V a 1,5 V', tachado: true },
            { texto: ' en el circuito de vía ' },
            { texto: '22 horas antes', tachado: true },
            { texto: ', sin alerta al centro de control.' }
          ]
        },
        {
          id: 'r4',
          fuente: 'PERITAJE FÍSICO · ENSIDESA 89/23',
          fecha: 'PK 318,681 · ADAMUZ',
          extracto:
            'Fractura de 32 cm en soldadura aluminotérmica entre carril de 1989 y lote de 2023.',
          segmentos: [
            { texto: 'Detectada ' },
            { texto: 'fractura de 32 cm', tachado: true },
            { texto: ' en soldadura entre carril ' },
            { texto: 'ENSIDESA 1989 y lote 2023', tachado: true },
            { texto: '.' }
          ]
        },
        {
          id: 'r5',
          fuente: 'DILIGENCIAS ABIERTAS',
          fecha: 'CORTE · 15 DIC 2026',
          extracto:
            'Sumarios en Montoro y Orgaz y diligencias EPPO–UCO en curso sin sentencia firme.',
          segmentos: [
            { texto: 'Sumarios en ' },
            { texto: 'Montoro y Orgaz', tachado: true },
            { texto: ' y ' },
            { texto: 'diligencias EPPO–UCO', tachado: true },
            { texto: ' en curso sin sentencia firme.' }
          ]
        }
      ],
      citaOficial:
        '«Los sistemas de auscultación y control operaban dentro de los protocolos habituales antes del incidente.»',
      fuenteCita: 'VERSIÓN INICIAL · HEMEROTECA OFICIAL'
    }
  }
];

export function getYoutubeThumbnail(video: VideoCanal): string {
  if (video.thumbnailCustom) return video.thumbnailCustom;
  return `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`;
}

export function getYoutubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}
