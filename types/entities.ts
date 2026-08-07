import { Rol, Estado, EstadoCancha, EstadoCompetencia, EstadoPartido, Categoria, TipoCompetencia, TipoReferencia } from './enums';

export interface Persona {
  id: string;
  nombre: string;
  email: string;
  edad: number;
  direccion: string;
  telefono: string;
}

export interface Usuario extends Persona {
  clerkId: string;
  fechaRegistro: string;
  rol: Rol;
  reservas: Reserva[];
  inscripciones: Inscripcion[];
  equipos: Equipo[];
  profesor?: Profesor;
  entrenador?: Entrenador;
}

export interface Equipo {
  id: string;
  nombre: string;
  fechaRegistro: string;
  logoUrl: string;
  usuarios: Usuario[];
}

export interface Entrenador {
  usuarioId: string;
  usuario: Usuario;
  certificado?: string;
}

export interface Profesor {
  usuarioId: string;
  usuario: Usuario;
  certificado?: string;
}

export interface Partido {
  id: string;
  fecha?: string;
  equipoLocal: string;
  equipoVisitante: string;
  golesLocal: number;
  golesVisitante: number;
  resultado: string;
  estado: EstadoPartido;
  canchaId?: string;
  cancha?: Cancha;
  competenciaId: string;
  competencia: Competencia;
}

export interface Competencia {
  id: string;
  nombre?: string;
  tipo: TipoCompetencia;
  creadoEn: string;
  categoria: Categoria;
  rondasTotales: number;
  rondasActual: number;
  reglamento?: string;
  cantidadEquipos: number;
  estado: EstadoCompetencia;
  duracionPartidos: number;
  inscripciones: InscripcionCompetencia[];
  partidos: Partido[];
}

export interface Descuento {
  id: string;
  codigo: string;
  porcentaje: number;
  descripcion: number;
  estadoActivo: boolean;
}

export interface Cancha {
  id: string;
  numero: number;
  estado: EstadoCancha;
  tipoCanchaId: string;
  tipoCancha: TipoCancha;
  actividades: Actividad[];
  mantenimientos: Mantenimiento[];
  reservas: Reserva[];
}

export interface TipoCancha {
  id: string;
  nombre: string;
  superficie: number;
  capacidad: number;
  duracionMax: number;
  precioBaseHora: number;
  canchas: Cancha[];
}

export interface Reserva {
  id: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: Estado;
  canchaId: string;
  usuarioId: string;
  usuario?: Usuario;
  cancha?: Cancha;
}

export interface Cobro {
  id: string;
  referenciaId: string;
  tipoReferencia: TipoReferencia;
  fecha: string;
  medioPago?: string;
  montoOriginal: number;
  montoFinal: number;
  estado: Estado;
  recibo?: Recibo;
}

export interface Recibo {
  id: string;
  numeroComprobante: number;
  fechaEmision: string;
  montoTotal: number;
  cobroId: string;
  cobro?: Cobro;
}

export interface Actividad {
  id: string;
  nombre?: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  cupoMaximo: number;
  canchaId: string;
  cancha?: Cancha;
  inscripciones: Inscripcion[];
}

export interface Inscripcion {
  id: string;
  usuarioId: string;
  usuario: Usuario;
  actividadId: string;
  actividad: Actividad;
  fecha: string;
}

export interface InscripcionCompetencia {
  id: string;
  equipoId: string;
  equipo: Equipo;
  competenciaId: string;
  competencia: Competencia;
  fechaInscripcion: string;
}

export interface Mantenimiento {
  id: string;
  canchaId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  motivo?: string;
  cancha: Cancha;
  estado?: string;
}

export interface Asistencia {
  id: string;
  fechaHorario: string;
  actividadId: string;
  estadoAsistencia: boolean;
  usuarioId: string;
  usuario: Usuario;
  actividad: Actividad;
}

export interface Clase extends Actividad {
  profesorId: string;
  profesor: Profesor;
}

export interface Entrenamiento extends Actividad {
  categoria: string;
  entrenadorId: string;
  entrenador: Entrenador;
}

export interface Liga extends Competencia {
}

export interface Torneo extends Competencia {
}

export interface Reembolso {
  id: number;
  monto: number;
  fecha: string;
  motivo: string;
  cobroId: string;
}
