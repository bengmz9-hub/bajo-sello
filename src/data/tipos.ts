export type NivelProbatorio = 'hecho' | 'diligencia' | 'hipotesis';

export type EstadoExpediente = 'desclasificado' | 'bajo-sello' | 'clasificado';

export interface VitrineCallout {
  id: string;
  titulo: string;
  subtitulo: string;
  acento?: 'rojo' | 'claro';
  /** Coordenadas en viewBox 1280x720 */
  anchorX: number;
  anchorY: number;
  polylinePoints: string;
  textX: number;
  textY: number;
  textAnchor: 'start' | 'end';
  triggerProgress: number;
}

export interface FichaPrueba {
  id: string;
  nivel: NivelProbatorio;
  fecha: string;
  titulo: string;
  detalle: string;
  fuente: string;
  fuenteUrl?: string;
  matiz?: string;
}

export interface CapituloVideo {
  id: string;
  codigo: string;
  timecode: string;
  startSeconds: number;
  titulo: string;
  coordenada: string;
  pruebas: FichaPrueba[];
}

export interface HitoCronologico {
  fecha: string;
  evento: string;
  nivel: NivelProbatorio;
}

export interface NodoPizarra {
  id: string;
  etiqueta: string;
  subtitulo: string;
  nivel: NivelProbatorio;
  capituloId: string;
  capituloLabel: string;
  resumen: string;
  fuente: string;
  /** Coordenadas lógicas en lienzo de escritorio 780x440 */
  x: number;
  y: number;
  conexiones: string[];
}

export interface AristaPizarra {
  desde: string;
  hasta: string;
  tipo: 'hecho' | 'diligencia' | 'hipotesis';
  discontinua?: boolean;
}

export interface PortadaPeriodico {
  edicion: string;
  fechaPortada: string;
  cabecera: string;
  subcabecera: string;
  titularLinea1: string;
  titularLinea2: string;
  entradilla: string;
  columnaIzquierdaTitulo: string;
  columnaIzquierdaParrafos: string[];
  fotoUrl: string;
  fotoAlt: string;
  pieFoto: string;
  columnaDerechaTitulo: string;
  columnaDerechaParrafos: string[];
  resumenInferior: { titulo: string; texto: string }[];
}

export interface CarpetaManila {
  serie: string;
  asunto: string;
  ambito: string;
  balance: string;
  sello: string;
  pieIzquierdo: string;
}

export interface Expediente {
  id: string;
  codigo: string;
  estado: EstadoExpediente;
  titulo: string;
  subtituloCorto: string;
  periodo: string;
  resumenListado: string;
  metricasListado: string;
  youtubeId?: string;
  duracion?: string;
  fechaPublicacion?: string;
  vitrina?: {
    etiquetaSuperior: string;
    imagenAvif: string;
    imagenWebp: string;
    imagenAlt: string;
    notaMotor: string;
    callouts: VitrineCallout[];
  };
  carpeta?: CarpetaManila;
  periodico?: PortadaPeriodico;
  capitulos?: CapituloVideo[];
  cronologia?: HitoCronologico[];
  nodosPizarra?: NodoPizarra[];
  aristasPizarra?: AristaPizarra[];
  fuentesPublicasVerificadas?: { nombre: string; licencia: string; url: string }[];
}
