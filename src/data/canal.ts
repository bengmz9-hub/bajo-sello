export interface PasoMetodo {
  step: string;
  tag: string;
  title: string;
  body: string;
  metric: string;
}

export interface LineaTematica {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
}

export const CANAL = {
  nombre: 'BAJO SELLO',
  handle: '@BajoSello',
  subtitulo: 'Historia reciente, paso a paso',
  lema: 'Actas, datos y hemeroteca sin ruido.',
  descripcionHero:
    'Documentales de investigación en YouTube sobre historia reciente, grandes fallos sistémicos y archivos públicos contrastados.',
  /**
   * IMPORTANTE: Sustituye estas URLs por el enlace definitivo de tu canal de YouTube
   * antes de publicar (por ejemplo: https://www.youtube.com/@TuHandle).
   */
  youtubeChannelUrl: 'https://www.youtube.com/@BajoSello',
  youtubeSubscribeUrl: 'https://www.youtube.com/@BajoSello?sub_confirmation=1',
  correoEditorial: 'archivo@bajosello.org',
  avatarUrl: './brand/avatar-bajo-sello.webp',
  bannerUrl: './brand/banner-bajo-sello.webp',
  manifiestoLineas: [
    'Detrás de cada titular apresurado',
    'hay actas, contratos y hemeroteca',
    'que casi nadie vuelve a leer.',
    'Bajo Sello reconstruye la historia reciente',
    'con ritmo documental y fuentes abiertas.'
  ],
  pilares: [
    {
      id: 'fuentes',
      titulo: 'Documentos antes que opinión',
      descripcion:
        'Cada episodio parte de registros públicos, actas oficiales, informes técnicos y hemeroteca verificable.'
    },
    {
      id: 'claridad',
      titulo: 'Narrativa paso a paso',
      descripcion:
        'Cronologías limpias y visualizaciones claras para entender casos complejos sin ruido ni sensacionalismo.'
    },
    {
      id: 'archivo',
      titulo: 'Archivo en crecimiento',
      descripcion:
        'Una biblioteca viva de investigaciones largas pensadas para seguir siendo útiles años después de publicarse.'
    }
  ],
  metodoPasos: [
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
  ] satisfies PasoMetodo[],
  lineasTematicas: [
    {
      id: 'infraestructuras',
      etiqueta: 'INFRAESTRUCTURAS',
      titulo: 'Grandes fallos técnicos y transporte',
      descripcion:
        'Cómo cadenas de avisos pequeños, contratos y decisiones de mantenimiento desembocan en crisis evitables.'
    },
    {
      id: 'instituciones',
      etiqueta: 'HEMEROTECA',
      titulo: 'Decisiones públicas bajo lupa',
      descripcion:
        'Seguimiento documental de comisiones, licitaciones y auditorías oficiales que desaparecen de la portada.'
    },
    {
      id: 'cronologias',
      etiqueta: 'RECONSTRUCCIÓN',
      titulo: 'Líneas temporales minuto a minuto',
      descripcion:
        'Reconstrucción rigurosa de hechos recientes separando siempre lo acreditado de las hipótesis en curso.'
    }
  ] satisfies LineaTematica[]
} as const;
