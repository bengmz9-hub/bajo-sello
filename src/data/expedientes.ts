import type { Expediente, NivelProbatorio } from './tipos';

export const CANAL_META = {
  nombre: 'BAJO SELLO',
  lemaSuperior: 'HISTORIA RECIENTE · PASO A PASO',
  lemaInferior: 'ACTAS, DATOS Y HEMEROTECA SIN RUIDO',
  canalYoutubeUrl: 'https://www.youtube.com/watch?v=LO6p0pZWKGc',
  correoEditorial: 'archivo@bajosello.org',
  avisoCorreo: 'Sustituye esta dirección por el correo editorial definitivo o canal PGP antes de publicar.'
};

export const NIVEL_ETIQUETA: Record<
  NivelProbatorio,
  { label: string; badgeClass: string; dotColor: string; descripcion: string }
> = {
  hecho: {
    label: 'HECHO ACREDITADO',
    badgeClass: 'border-emerald-500/55 bg-emerald-500/10 text-emerald-300',
    dotColor: '#34d399',
    descripcion: 'Acreditado en cajas negras JRU, registros públicos de contratación, actas oficiales o audios verificados.'
  },
  diligencia: {
    label: 'DILIGENCIA EN CURSO',
    badgeClass: 'border-amber-500/55 bg-amber-500/10 text-amber-300',
    dotColor: '#f59e0b',
    descripcion: 'Procedimientos judiciales, sumarios o requerimientos técnicos abiertos sin sentencia firme.'
  },
  hipotesis: {
    label: 'HIPÓTESIS PERICIAL',
    badgeClass: 'border-red-500/60 bg-red-500/10 text-red-300',
    dotColor: '#ef4444',
    descripcion: 'Conclusiones técnicas preliminares (CIAF / AITAT / peritajes provisionales) sujetas a informe definitivo.'
  }
};

export const EXPEDIENTES: Expediente[] = [
  {
    id: 'exp-001',
    codigo: 'EXP-001',
    estado: 'desclasificado',
    titulo: '116 víctimas en Alta Velocidad: 8 años de avisos ignorados',
    subtituloCorto: 'LAV MADRID–SEVILLA · ADAMUZ · GELIDA · URDA',
    periodo: '2018–2026',
    resumenListado: 'Prólogo + 6 capítulos · 35:58 · Publicado 15 dic 2026',
    metricasListado: '3 coordenadas · 116 víctimas · 10 nodos',
    youtubeId: 'LO6p0pZWKGc',
    duracion: '35:58',
    fechaPublicacion: '15 dic 2026',
    vitrina: {
      etiquetaSuperior: 'EVIDENCIA FÍSICA · PK 318,681 (ADAMUZ, CÓRDOBA)',
      imagenAvif: './media/rail-vitrine-hero.avif',
      imagenWebp: './media/rail-vitrine-hero.webp',
      imagenAlt:
        'Render de estudio en vitrina oscura del fragmento metálico de carril ferroviario fracturado ENSIDESA 89/23',
      notaMotor: 'Render estático AVIF (37 KB) · preparado para secuencia AVIF desde Blender',
      callouts: [
        {
          id: 'c-ensidesa',
          titulo: 'ENSIDESA 89 / 23',
          subtitulo: 'Carril 1989 + lote 2023 · PK 318,681',
          acento: 'claro',
          anchorX: 632,
          anchorY: 248,
          polylinePoints: '345,176 470,176 632,248',
          textX: 64,
          textY: 170,
          textAnchor: 'start',
          triggerProgress: 0.1
        },
        {
          id: 'c-fractura',
          titulo: 'Fractura de 32 cm',
          subtitulo: 'Soldadura aluminotérmica · balasto',
          acento: 'rojo',
          anchorX: 438,
          anchorY: 415,
          polylinePoints: '326,406 390,406 438,415',
          textX: 64,
          textY: 400,
          textAnchor: 'start',
          triggerProgress: 0.36
        },
        {
          id: 'c-sam',
          titulo: 'Tensión SAM: 1,5 V',
          subtitulo: 'Caída 22 h antes · sin alerta al CRC',
          acento: 'claro',
          anchorX: 796,
          anchorY: 422,
          polylinePoints: '922,416 868,416 796,422',
          textX: 938,
          textY: 410,
          textAnchor: 'start',
          triggerProgress: 0.62
        }
      ]
    },
    carpeta: {
      serie: 'ARCHIVO DOCUMENTAL // SERIE 01',
      asunto: 'ALTA VELOCIDAD (LAV MADRID–SEVILLA)',
      ambito: 'ADAMUZ · GELIDA · URDA',
      balance: '116 VÍCTIMAS (DESCLASIFICADO)',
      sello: 'EXPEDIENTE 01',
      pieIzquierdo: 'BAJO SELLO · ACTAS, DATOS Y HEMEROTECA SIN RUIDO'
    },
    periodico: {
      edicion: 'EDICIÓN ESPECIAL · EXP-001',
      fechaPortada: '15 DIC 2026',
      cabecera: 'El Archivo · Bajo Sello',
      subcabecera: 'DOSSIER DOCUMENTAL · HECHOS ACREDITADOS, DILIGENCIAS E HIPÓTESIS PERICIALES',
      titularLinea1: '116 víctimas en Alta Velocidad:',
      titularLinea2: '8 años de avisos ignorados',
      entradilla:
        'Cajas negras JRU, registros públicos, audios del puesto de mando y peritajes reconstruyen los fallos en Adamuz, Gelida y Urda sin establecer nexos causales judiciales no probados.',
      columnaIzquierdaTitulo: 'Adamuz · 18 ene 2026 (46 víctimas)',
      columnaIzquierdaParrafos: [
        'A las 19:43 h, el descarrilamiento del Iryo 6189 en el PK 318,681 invadió la vía contigua y provocó la colisión con el Alvia 2384 a 203,99 km/h. Las cajas negras JRU descartaron fallos de trenes o maquinistas.',
        'Desde 22 horas antes (17 ene, 21:46 h), la tensión del circuito cayó de 2–2,2 V a 1,5 V en el sistema SAM de Hornachuelos sin emitir alarma al centro de control.'
      ],
      fotoUrl: './media/rail-bench-archive.webp',
      fotoAlt: 'Fotografía editorial de estudio de un fragmento de carril fracturado junto a compás metálico y plano de sección',
      pieFoto:
        'Fig. 1 — Reconstrucción editorial de la pieza de estudio (PK 318,681). Tres coordenadas documentadas: Adamuz (46), Gelida (1) y Urda (69).',
      columnaDerechaTitulo: 'Urda · 28 oct 2026 (69 víctimas)',
      columnaDerechaParrafos: [
        'A las 08:31 h cayó el sistema alemán LZB (1992) en 63 km de línea. Pese a confirmar tramo ocupado («punto de parada y meta cero»), el CRC de Atocha dictó el telefonema LZB4 con marcha normal al AVE 2080.',
        'A las 08:54 h el AVE embistió por alcance al Iryo 6076 detenido en el PK 118. Causa penal en Orgaz bajo secreto de sumario prorrogado hasta el 28 dic 2026.'
      ],
      resumenInferior: [
        {
          titulo: 'Gelida · 20 ene 2026 (1 víctima)',
          texto:
            'Rodalies 77456 chocó a 60 km/h (PK 64,200 vía 2) contra un muro prefabricado inclinado de pérgola de la AP-7, según el informe PDF de la CIAF.'
        },
        {
          titulo: 'Diligencias EPPO–UCO y CSIC',
          texto:
            'Actuaciones abiertas en nov–dic 2026 sobre contratos NextGenerationEU (136,4 M€ / 261,6 M€) y ensayos pendientes del CSIC sin sentencia firme.'
        },
        {
          titulo: 'Rigor y texto verificable',
          texto:
            'Esta portada es HTML real y seleccionable. Cada ficha inferior separa estrictamente hechos acreditados, diligencias en curso e hipótesis periciales.'
        }
      ]
    },
    capitulos: [
      {
        id: 'cap-0',
        codigo: 'PRÓLOGO',
        timecode: '00:00',
        startSeconds: 0,
        titulo: 'Tres coordenadas y 116 vidas (2026)',
        coordenada: 'PK 318,681 · PK 64,200 · PK 118',
        pruebas: [
          {
            id: 'p-0-1',
            nivel: 'hecho',
            fecha: 'Ene – Oct 2026',
            titulo: 'Balance consolidado de tres siniestros ferroviarios en 2026',
            detalle:
              'Adamuz (18 ene, 46 fallecidos y >150 heridos), Gelida (20 ene, 1 maquinista en prácticas fallecido, 5 graves y 36 leves) y Urda / Los Yébenes (28 oct, 69 fallecidos y >200 heridos según CID). Total: 116 víctimas mortales.',
            fuente: 'Balances oficiales CID / Informe PDF oficial CIAF (Gelida)'
          },
          {
            id: 'p-0-2',
            nivel: 'hecho',
            fecha: 'Regla editorial',
            titulo: 'Separación probatoria estricta del expediente',
            detalle:
              'Toda la investigación distingue hechos acreditados (cajas negras JRU, actas, audios, contratación pública), diligencias abiertas sin sentencia firme e hipótesis técnicas provisionales. No se afirma ningún nexo causal judicial no probado.',
            fuente: 'Protocolo de blindaje documental · Bajo Sello'
          }
        ]
      },
      {
        id: 'cap-1',
        codigo: 'CAP. I',
        timecode: '03:06',
        startSeconds: 186,
        titulo: 'El núcleo de Transportes (2018–2021)',
        coordenada: 'ADIF AV · CONTRATOS NEXTGEN',
        pruebas: [
          {
            id: 'p-1-1',
            nivel: 'hecho',
            fecha: 'Sept – Oct 2021',
            titulo: 'Macrocontratos NextGenerationEU de señalización (136.422.294 €)',
            detalle:
              'Adif Alta Velocidad adjudica tres contratos para renovar la LAV Madrid–Sevilla, incluido el bloque principal de 93,8 M€ (plazo 52 meses, Thales España / Hitachi Rail) para migrar el LZB alemán de 1992 a ERTMS y otro para circuitos de vía y sistema SAM.',
            fuente: 'Registros públicos de contratación Adif AV / Tribunal de Cuentas (261,6 M€ NextGen en la línea)'
          },
          {
            id: 'p-1-2',
            nivel: 'diligencia',
            fecha: 'Nov 2026',
            titulo: 'Petición de juicio de Anticorrupción y diligencias europeas',
            detalle:
              'La Fiscalía Anticorrupción pidió juicio el 6 nov 2026 en la Audiencia Nacional (pieza Ineco/Tragsatec, 43.950 €) y la EPPO/UCO investiga contratos europeos de la LAV. Son procedimientos abiertos sin sentencia firme ni nexo causal judicial probado con los accidentes.',
            fuente: 'Diligencias Audiencia Nacional / Fiscalía Europea (EPPO)'
          }
        ]
      },
      {
        id: 'cap-2',
        codigo: 'CAP. II',
        timecode: '09:55',
        startSeconds: 595,
        titulo: 'Las alarmas silenciosas y la obra de los 700 M€',
        coordenada: 'GUADALMEZ–CÓRDOBA · PK 318,681',
        pruebas: [
          {
            id: 'p-2-1',
            nivel: 'hecho',
            fecha: '2023 – Jun 2025',
            titulo: 'Renovación >700 M€ con soldadura de ENSIDESA 23 a ENSIDESA 89',
            detalle:
              'Tramo Guadalmez–Córdoba adjudicado a la UTE (Ferrovial, FCC, OHLA, Azvi), soldaduras subcontratadas a Maquisaba e inspección a Ayesa y Redalsa. Entre mayo y junio de 2025 se soldó carril nuevo ENSIDESA 23 (lote 312592Y101) a carril original ENSIDESA 89 (instalado en 1992).',
            fuente: 'Acta definitiva de Inspección Técnica Ocular (3 sep 2026)'
          },
          {
            id: 'p-2-2',
            nivel: 'hecho',
            fecha: '8 ago 2025',
            titulo: 'Carta formal de SEMAF pidiendo rebaja preventiva a 250 km/h',
            detalle:
              'El sindicato de maquinistas alertó a Adif y AESF del desgaste acelerado y vibraciones anómalas tras la liberalización ferroviaria.',
            matiz:
              'Matiz de rigor: tras el accidente de Adamuz, el propio SEMAF pidió cautela y desvinculó esta carta de una predicción de rotura directa del carril.',
            fuente: 'Escrito formal SEMAF a Adif y AESF (8 ago 2025)'
          },
          {
            id: 'p-2-3',
            nivel: 'hecho',
            fecha: 'Oct – Nov 2025',
            titulo: 'Defecto geométrico -6,4 mm (grado AL) y 4 traviesas sin balasto',
            detalle:
              'En octubre de 2025 se midió un bache de nivelación longitudinal de -6,4 mm (grado AL en PK 318,682) sin constancia de seguimiento por Adif. Una grabación en cabina del 31 oct 2025 reveló ausencia de balasto en al menos cuatro traviesas en el PK 318,681; el 21 nov se registró defecto de aceleración vertical.',
            fuente: 'Informe policial (19 nov 2026) e Informe pericial provisional de 81 págs. (25 nov 2026)'
          }
        ]
      },
      {
        id: 'cap-3',
        codigo: 'CAP. III',
        timecode: '14:26',
        startSeconds: 866,
        titulo: 'Adamuz, Gelida y la batalla por las pruebas',
        coordenada: 'PK 318,681 (ADAMUZ) · PK 64,200 (GELIDA)',
        pruebas: [
          {
            id: 'p-3-1',
            nivel: 'hecho',
            fecha: '17 ene 2026 · 21:46 h',
            titulo: 'Caída de tensión SAM a 1,5 V casi 22 horas antes sin alerta',
            detalle:
              'La tensión normal del circuito de vía (2–2,2 V) cayó a 1,5 V sin recuperarse hasta el choque. El sistema SAM de Hornachuelos lo registró de forma pasiva sin emitir alarma al centro de control.',
            fuente: 'Informe Guardia Civil (8 abr 2026)'
          },
          {
            id: 'p-3-2',
            nivel: 'hecho',
            fecha: '18 ene 2026 · 19:43:38 h',
            titulo: 'Cajas negras JRU: fallo descartado en trenes y maquinistas',
            detalle:
              'Al cerrarse la señal S613 por el descarrilamiento del Iryo 6189, el LZB del Alvia 2384 activó freno de urgencia a 251 m (4,30 s antes del impacto a 203,99 km/h). Frenada físicamente imposible (se requieren hasta 2.700 m desde >250 km/h). Ni Iryo ni Alvia cometieron fallos.',
            fuente: 'Descarga oficial de cajas negras JRU (dic 2026)'
          },
          {
            id: 'p-3-3',
            nivel: 'hipotesis',
            fecha: 'Nov 2026 (sin sentencia)',
            titulo: 'Rotura transversal previa en soldadura aluminotérmica (32 cm)',
            detalle:
              'El informe pericial provisional de 81 páginas señala como causas probables mala ejecución de la soldadura entre ENSIDESA 89 y 23 y/o cesión del terreno con fragmento suelto de 32 cm sobre el balasto.',
            fuente: 'Informe pericial provisional (Juzgado nº 2 de Montoro, nov 2026)'
          },
          {
            id: 'p-3-4',
            nivel: 'hecho',
            fecha: '22 ene – 24 feb 2026',
            titulo: 'Retirada nocturna de cupones en Hornachuelos y partes Ayesa',
            detalle:
              'Personal de Adif retiró cupones de vía la madrugada del 22–23 ene sin permiso judicial (autorizado solo desde el 28 ene); la jueza Pastor emitió apercibimiento penal (23 feb). Además, la CIAF (carta 20/02/2026, Exp. 008/2026) documentó alteraciones posteriores en el Informe Final de Soldaduras de Ayesa.',
            fuente: 'Oficios UOPJ Guardia Civil / Carta presidente CIAF (20 feb 2026)'
          },
          {
            id: 'p-3-5',
            nivel: 'hecho',
            fecha: '20 ene 2026 · 21:23 h',
            titulo: 'Accidente de Gelida (Rodalies 77456, PK 64,200)',
            detalle:
              'Impacto a 60 km/h contra muro prefabricado en «L» inclinado (~45°) de pérgola de la AP-7 (Carreteras del Estado): 1 maquinista en prácticas fallecido, 5 heridos graves y 36 leves (~5 s / ~50 m de reacción).',
            fuente: 'Informe PDF oficial CIAF · Ortofoto IGN/PNOA',
            fuenteUrl: 'https://pnoa.ign.es/'
          }
        ]
      },
      {
        id: 'cap-4',
        codigo: 'CAP. IV',
        timecode: '23:29',
        startSeconds: 1409,
        titulo: 'Urda / Los Yébenes: «Nos estamos liando... Es el 4»',
        coordenada: 'PK 118 · ESTACIÓN DE URDA (TOLEDO)',
        pruebas: [
          {
            id: 'p-4-1',
            nivel: 'hecho',
            fecha: '28 oct 2026 · 08:31 h',
            titulo: 'Caída informática del LZB (1992) en 63 km de línea',
            detalle:
              'Una avería en la central de Urda dejó sin cobertura LZB a 6–8 trenes. El Iryo 6076 (152 personas) quedó detenido ante la señal de entrada; detrás circulaba el AVE 2080 (397 personas).',
            fuente: 'Informe preliminar AITAT (29 oct 2026)'
          },
          {
            id: 'p-4-2',
            nivel: 'hecho',
            fecha: '28 oct 2026 · ~08:33–08:36 h',
            titulo: 'Confirmación de «meta cero» y orden de telefonema LZB4',
            detalle:
              'Tras confirmar el CRC de Atocha «punto de parada y meta cero» (tramo ocupado por el Iryo), se registran dudas en sala («nos estamos liando... Es el 4») y se ordena al AVE 2080 reanudar bajo BSL «con marcha normal», pese a que el reglamento exige marcha a la vista ante vía ocupada.',
            fuente: 'Audios publicados por El País (30 oct 2026) y Europa Press (28 oct 2026)'
          },
          {
            id: 'p-4-3',
            nivel: 'hipotesis',
            fecha: '29 oct 2026',
            titulo: 'Cadena de averías e instrucciones sin barreras mitigadoras',
            detalle:
              'La AITAT apunta de forma preliminar a la concatenación del fallo del LZB (1992), el retraso del ERTMS y las instrucciones posteriores bajo BSL. El impacto se produjo a las 08:54 h a >160 km/h: 69 fallecidos.',
            fuente: 'Conclusión preliminar AITAT · Causa bajo secreto en Orgaz hasta 28 dic 2026'
          }
        ]
      },
      {
        id: 'cap-5',
        codigo: 'CAP. V',
        timecode: '29:01',
        startSeconds: 1741,
        titulo: 'Caída de la cúpula, operación EPPO–UCO y bloqueo del CSIC',
        coordenada: 'CONGRESO · ADIF · CSIC · EPPO–UCO',
        pruebas: [
          {
            id: 'p-5-1',
            nivel: 'hecho',
            fecha: '3 – 4 nov 2026',
            titulo: 'Dimisión de Óscar Puente y relevo en la presidencia de Adif',
            detalle:
              'Tras cuatro horas en la Diputación Permanente del Congreso el 3 nov 2026, Óscar Puente anuncia su dimisión (Carlos Cuerpo asume Transportes). Al día siguiente (4 nov) dimite el presidente de Adif, Luis Pedro Marco de la Peña.',
            fuente: 'Diario de Sesiones / Diputación Permanente del Congreso (3 nov 2026)',
            fuenteUrl: 'https://www.congreso.es/'
          },
          {
            id: 'p-5-2',
            nivel: 'diligencia',
            fecha: '6 – 7 nov 2026',
            titulo: 'Macrooperación EPPO + UCO en Adif, AESF y Tribunal de Cuentas',
            detalle:
              'La Fiscalía Europea y la UCO rastrean los contratos NextGenerationEU de 2021 (136,4 M€ / 261,6 M€ totales), incluidos ERTMS (Thales/Hitachi) y circuitos de vía/SAM. Causa en fase de diligencias sin resolución firme.',
            fuente: 'Requerimientos judiciales EPPO–UCO (nov 2026)'
          },
          {
            id: 'p-5-3',
            nivel: 'hecho',
            fecha: 'Abr – 12 dic 2026',
            titulo: 'Falta de datos brutos de Redalsa, módulos DEUTA y aviso del CSIC',
            detalle:
              'Redalsa comunicó no disponer del registro digital bruto de auscultación ultrasónica de 2025; la Guardia Civil halló vacíos en Dos Hermanas los armarios de dos módulos secundarios DEUTA del Alvia (23 oct); y el 12 dic el Instituto Eduardo Torroja (CSIC) avisó a la jueza de falta de datos y pliegos de Adif para ensayar balasto y traviesas de 1991.',
            fuente: 'Oficios judiciales en Montoro y comunicado CSIC (12 dic 2026)'
          }
        ]
      },
      {
        id: 'cap-6',
        codigo: 'CAP. VI',
        timecode: '34:10',
        startSeconds: 2050,
        titulo: 'Epílogo: La pizarra completa y las respuestas bajo llave',
        coordenada: 'SÍNTESIS FINAL · EXP-001',
        pruebas: [
          {
            id: 'p-6-1',
            nivel: 'diligencia',
            fecha: 'Corte 15 dic 2026',
            titulo: 'Incógnitas abiertas bajo instrucción judicial y pericial',
            detalle:
              'Pendientes a cierre del expediente: metalografía definitiva de la soldadura PK 318,681, ensayos del CSIC sobre balasto y traviesas (norma ET 03.360.562.7 de 1991), aclaración del seguimiento de la alerta AL (-6,4 mm), levantamiento del secreto de sumario de Urda (prorrogado al 28 dic 2026) y resolución de las diligencias EPPO–UCO.',
            fuente: 'Síntesis documental · Bajo Sello (ver pestaña «La Pizarra»)'
          }
        ]
      }
    ],
    cronologia: [
      {
        fecha: 'May 1991 / 1992',
        evento: 'Puesta en servicio de la LAV Madrid–Sevilla con carril ENSIDESA 89, traviesas norma ET 03.360.562.7 y sistema alemán LZB.',
        nivel: 'hecho'
      },
      {
        fecha: 'Sept – Oct 2021',
        evento: 'Adjudicación de 136,4 M€ NextGenerationEU (93,8 M€ a 52 meses para migrar LZB a ERTMS y contrato de circuitos de vía/SAM).',
        nivel: 'hecho'
      },
      {
        fecha: 'May – Jun 2025',
        evento: 'Soldadura aluminotérmica entre carril nuevo ENSIDESA 23 (lote 312592Y101) y carril ENSIDESA 89 en PK 318,681 (obra >700 M€).',
        nivel: 'hecho'
      },
      {
        fecha: '8 ago 2025',
        evento: 'Carta de SEMAF a Adif y AESF solicitando rebaja preventiva a 250 km/h por vibraciones (desvinculada luego por SEMAF de la rotura directa).',
        nivel: 'hecho'
      },
      {
        fecha: 'Oct – Nov 2025',
        evento: 'Medición de defecto -6,4 mm (grado AL) sin constancia de seguimiento, 4 traviesas sin balasto (vídeo 31 oct) y defecto de aceleración vertical (21 nov).',
        nivel: 'hecho'
      },
      {
        fecha: '17 ene 2026 · 21:46',
        evento: 'Caída de tensión del circuito de vía a 1,5 V registrada pasivamente por SAM en Hornachuelos (-22 h) sin alarma al control.',
        nivel: 'hecho'
      },
      {
        fecha: '18 ene 2026 · 19:43',
        evento: 'Descarrilamiento Iryo 6189 y colisión con Alvia 2384 a 203,99 km/h en Adamuz (PK 318,681): 46 fallecidos. Rescate inicial vecinal.',
        nivel: 'hecho'
      },
      {
        fecha: '20 ene 2026 · 21:23',
        evento: 'Choque del Rodalies 77456 en Gelida (PK 64,200) contra muro inclinado de la AP-7: 1 maquinista en prácticas fallecido.',
        nivel: 'hecho'
      },
      {
        fecha: '22 ene – 24 feb 2026',
        evento: 'Retirada nocturna de cupones a Hornachuelos sin permiso judicial, carta CIAF sobre partes Ayesa y apercibimiento penal del Juzgado de Montoro.',
        nivel: 'hecho'
      },
      {
        fecha: '28 oct 2026 · 08:31–08:54',
        evento: 'Caída del LZB en 63 km, telefonema LZB4 con marcha normal pese a «meta cero» y alcance del AVE 2080 al Iryo 6076 en Urda (PK 118): 69 fallecidos.',
        nivel: 'hecho'
      },
      {
        fecha: '3 – 7 nov 2026',
        evento: 'Dimisión de Óscar Puente (3 nov) y del presidente de Adif (4 nov); macrooperación EPPO–UCO (6–7 nov) y petición de juicio Anticorrupción.',
        nivel: 'diligencia'
      },
      {
        fecha: 'Nov – 12 dic 2026',
        evento: 'Informe pericial provisional Adamuz (81 págs.), exculpación JRU de trenes/maquinistas, aviso de falta de pliegos del CSIC y prórroga del secreto en Urda.',
        nivel: 'diligencia'
      }
    ],
    nodosPizarra: [
      {
        id: 'N-01',
        etiqueta: 'ENSIDESA 89 + 23',
        subtitulo: 'Soldadura May–Jun 2025',
        nivel: 'hecho',
        capituloId: 'cap-2',
        capituloLabel: 'CAP. II · 09:55',
        resumen:
          'Unión aluminotérmica entre carril original de 1989 (instalado en 1992) y lote 2023 (312592Y101) en el PK 318,681 dentro de la renovación >700 M€.',
        fuente: 'Acta Inspección Técnica Ocular (3 sep 2026)',
        x: 24,
        y: 30,
        conexiones: ['N-02', 'N-04']
      },
      {
        id: 'N-02',
        etiqueta: 'Defecto -6,4 mm (AL)',
        subtitulo: 'Oct 2025 · Sin balasto',
        nivel: 'hecho',
        capituloId: 'cap-2',
        capituloLabel: 'CAP. II · 09:55',
        resumen:
          'Bache de nivelación longitudinal en PK 318,682 sin constancia de seguimiento por Adif, más vídeo de cabina del 31 oct mostrando 4 traviesas sin balasto.',
        fuente: 'Informe policial (19 nov) + Pericial provisional (81 págs.)',
        x: 286,
        y: 30,
        conexiones: ['N-01', 'N-03', 'N-05']
      },
      {
        id: 'N-03',
        etiqueta: 'Carta SEMAF 250 km/h',
        subtitulo: '8 ago 2025 (con matiz)',
        nivel: 'hecho',
        capituloId: 'cap-2',
        capituloLabel: 'CAP. II · 09:55',
        resumen:
          'Alerta por vibraciones tras la liberalización. Matiz obligado: tras Adamuz, SEMAF desvinculó la carta de la rotura directa del carril.',
        fuente: 'Carta formal SEMAF a Adif y AESF',
        x: 548,
        y: 30,
        conexiones: ['N-02']
      },
      {
        id: 'N-04',
        etiqueta: 'SAM cae a 1,5 V',
        subtitulo: '17 ene · -22 horas',
        nivel: 'hecho',
        capituloId: 'cap-3',
        capituloLabel: 'CAP. III · 14:26',
        resumen:
          'Desde las 21:46 h del 17 ene, la tensión del circuito bajó de 2–2,2 V a 1,5 V registrada pasivamente en Hornachuelos sin alerta al CRC.',
        fuente: 'Informe Guardia Civil (8 abr 2026)',
        x: 24,
        y: 146,
        conexiones: ['N-01', 'N-05']
      },
      {
        id: 'N-05',
        etiqueta: 'Fractura PK 318,681',
        subtitulo: 'Fragmento de 32 cm',
        nivel: 'hipotesis',
        capituloId: 'cap-3',
        capituloLabel: 'CAP. III · 14:26',
        resumen:
          'Hipótesis pericial provisional (sin sentencia): rotura previa del carril por mala ejecución de soldadura y/o cesión de asiento. Trenes y maquinistas exculpados por JRU.',
        fuente: 'Cajas negras JRU + Informe pericial (nov 2026)',
        x: 286,
        y: 146,
        conexiones: ['N-02', 'N-04', 'N-06']
      },
      {
        id: 'N-06',
        etiqueta: 'ADAMUZ · 46 víctimas',
        subtitulo: '18 ene 2026 · 19:43 h',
        nivel: 'hecho',
        capituloId: 'cap-3',
        capituloLabel: 'CAP. III · 14:26',
        resumen:
          'Descarrilamiento de Iryo 6189 e impacto con Alvia 2384 a 203,99 km/h tras freno de urgencia a 251 m (4,30 s). Gelida (20 ene, PK 64,200): 1 víctima.',
        fuente: 'Cajas negras JRU / Informe CIAF',
        x: 548,
        y: 146,
        conexiones: ['N-05', 'N-10']
      },
      {
        id: 'N-07',
        etiqueta: 'LZB 1992 · ERTMS',
        subtitulo: 'Contratos 136,4 M€',
        nivel: 'hecho',
        capituloId: 'cap-1',
        capituloLabel: 'CAP. I · 03:06',
        resumen:
          'En octubre de 2026 seguía operando el sistema alemán LZB de 1992 mientras la migración a ERTMS adjudicada en 2021 (93,8 M€) acumulaba retrasos.',
        fuente: 'Contratación pública Adif AV / Informe preliminar AITAT',
        x: 24,
        y: 266,
        conexiones: ['N-08']
      },
      {
        id: 'N-08',
        etiqueta: 'CRC: «Es el 4» (LZB4)',
        subtitulo: '28 oct · 08:33–08:36 h',
        nivel: 'hecho',
        capituloId: 'cap-4',
        capituloLabel: 'CAP. IV · 23:29',
        resumen:
          'Tras caída del LZB en 63 km (08:31 h) y confirmar «meta cero» (vía ocupada por Iryo 6076), Atocha ordena al AVE 2080 circular bajo BSL con marcha normal.',
        fuente: 'Audios publicados por El País (30 oct) y Europa Press (28 oct)',
        x: 286,
        y: 266,
        conexiones: ['N-07', 'N-09']
      },
      {
        id: 'N-09',
        etiqueta: 'URDA · 69 víctimas',
        subtitulo: '28 oct 2026 · 08:54 h',
        nivel: 'hipotesis',
        capituloId: 'cap-4',
        capituloLabel: 'CAP. IV · 23:29',
        resumen:
          'Alcance a >160 km/h en PK 118 (Los Yébenes). AITAT señala preliminarmente cadena de averías e instrucciones sin barreras mitigadoras.',
        fuente: 'CID / Informe preliminar AITAT (secreto hasta 28 dic 2026)',
        x: 548,
        y: 266,
        conexiones: ['N-08', 'N-10']
      },
      {
        id: 'N-10',
        etiqueta: 'EPPO–UCO · CSIC · Sumarios',
        subtitulo: 'Sin sentencia firme',
        nivel: 'diligencia',
        capituloId: 'cap-5',
        capituloLabel: 'CAP. V · 29:01',
        resumen:
          'Diligencias EPPO–UCO sobre contratos NextGen, ensayos del CSIC bloqueados por falta de pliegos y sumarios abiertos en Montoro y Orgaz.',
        fuente: 'Causas abiertas · Corte 15 dic 2026',
        x: 548,
        y: 364,
        conexiones: ['N-06', 'N-09']
      }
    ],
    aristasPizarra: [
      { desde: 'N-01', hasta: 'N-02', tipo: 'hecho' },
      { desde: 'N-02', hasta: 'N-03', tipo: 'hecho', discontinua: true },
      { desde: 'N-01', hasta: 'N-04', tipo: 'hecho', discontinua: true },
      { desde: 'N-02', hasta: 'N-05', tipo: 'hecho', discontinua: true },
      { desde: 'N-04', hasta: 'N-05', tipo: 'hipotesis' },
      { desde: 'N-05', hasta: 'N-06', tipo: 'hipotesis' },
      { desde: 'N-07', hasta: 'N-08', tipo: 'hecho' },
      { desde: 'N-08', hasta: 'N-09', tipo: 'hipotesis' },
      { desde: 'N-06', hasta: 'N-10', tipo: 'diligencia', discontinua: true },
      { desde: 'N-09', hasta: 'N-10', tipo: 'diligencia', discontinua: true }
    ],
    fuentesPublicasVerificadas: [
      {
        nombre: 'Senado de España — Pleno extraordinario (Sesión 68, Exp. 710/000034)',
        licencia: 'Señal institucional parlamentaria',
        url: 'https://www.senado.es/'
      },
      {
        nombre: 'Congreso de los Diputados — Diputación Permanente (3 nov 2026)',
        licencia: 'Señal institucional parlamentaria',
        url: 'https://www.congreso.es/'
      },
      {
        nombre: 'IGN / PNOA — Ortofotos aéreas PK 318,681, PK 64,200 y PK 118',
        licencia: 'CC BY 4.0',
        url: 'https://pnoa.ign.es/'
      },
      {
        nombre: 'Wikimedia Commons — Category: 2026 Adamuz train derailments (26 archivos)',
        licencia: 'CC BY / CC BY-SA / CC0',
        url: 'https://commons.wikimedia.org/wiki/Category:2026_Adamuz_train_derailments'
      },
      {
        nombre: 'Wikimedia Commons — Category: 2026 Toledo train collision (30 archivos)',
        licencia: 'CC BY / CC BY-SA / CC0',
        url: 'https://commons.wikimedia.org/wiki/Category:2026_Toledo_train_collision'
      }
    ]
  },
  {
    id: 'exp-002',
    codigo: 'EXP-002',
    estado: 'bajo-sello',
    titulo: 'Próxima investigación en curso',
    subtituloCorto: 'DOCUMENTACIÓN BAJO CONTRASTE',
    periodo: 'SERIE 01',
    resumenListado: 'En contraste documental y verificación de fuentes oficiales.',
    metricasListado: 'PUBLICACIÓN PENDIENTE'
  },
  {
    id: 'exp-003',
    codigo: 'EXP-003',
    estado: 'clasificado',
    titulo: 'Expediente reservado · Serie 01',
    subtituloCorto: 'PENDIENTE DE APERTURA',
    periodo: 'SERIE 01',
    resumenListado: 'Sin fecha pública de desclasificación.',
    metricasListado: 'BAJO SELLO'
  }
];
