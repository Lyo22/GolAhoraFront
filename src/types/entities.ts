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
  reservas?: Reserva[];
  inscripciones?: Inscripcion[];
  equipos?: Equipo[];
  profesor?: Profesor;
  entrenador?: Entrenador;
}

export interface Equipo {
  id: string;
  nombre: string;
  fechaRegistro: string;
  logoUrl?: string;
  categoria?: string;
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
  resultado?: string;
  estado: EstadoPartido;
  canchaId?: string;
  cancha?: Cancha;
  competenciaId: string;
  competencia?: Competencia;
  createdAt?: string;
  updatedAt?: string;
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
  inscripciones?: InscripcionCompetencia[];
  partidos?: Partido[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Descuento {
  id: string;
  codigo?: string;
  porcentaje: number;
  descripcion?: string;
  estadoActivo: boolean;
  vigente?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Cancha {
  id: string;
  numero: number;
  estado: EstadoCancha;
  tipoCanchaId: string;
  tipoCancha: TipoCancha;
  imagen?: string;
  actividades?: Actividad[];
  mantenimientos?: Mantenimiento[];
  reservas?: Reserva[];
}

export interface TipoCancha {
  id: string;
  nombre: string;
  superficie: number;
  capacidad: number;
  duracionMax: number;
  precioBaseHora: number;
  image?: string;
  canchas?: Cancha[];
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
  precioTotal?: number;
  notas?: string;
  createdAt?: string;
  updatedAt?: string;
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
  pagoId?: string;
  reservaId?: string;
  usuarioId?: string;
  comprobante?: string;
  concepto?: string;
  monto?: number;
  descuento?: number;
  metodo?: string;
  fecha?: string;
  createdAt?: string;
  updatedAt?: string;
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
  inscripciones?: Inscripcion[];
}

export interface Inscripcion {
  id: string;
  usuarioId: string;
  usuario?: Usuario;
  actividadId: string;
  actividad?: Actividad;
  fecha: string;
}

export interface InscripcionCompetencia {
  id: string;
  equipoId: string;
  equipo?: Equipo;
  competenciaId: string;
  competencia?: Competencia;
  fechaInscripcion: string;
}

export interface Mantenimiento {
  id: string;
  canchaId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  motivo?: string;
  cancha?: Cancha;
  estado?: string;
}

export interface Asistencia {
  id: string;
  fechaHorario: string;
  actividadId: string;
  estadoAsistencia: boolean;
  usuarioId: string;
  usuario?: Usuario;
  actividad?: Actividad;
  createdAt?: string;
  updatedAt?: string;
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

export interface Pago {
  id: string;
  reservaId: string;
  usuarioId: string;
  monto: number;
  metodo: "tarjeta" | "transferencia" | "efectivo" | "mercadopago";
  estado: "pendiente" | "completado" | "fallido" | "anulado";
  fecha?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Horario {
  id: string;
  chanchaId: string;
  dia: string;
  horaInicio: string;
  horaFin: string;
  disponible: boolean;
  estado: "activo" | "inactivo";
}

export interface DashboardMetrics {
  reservasDelDia: number;
  reservasDelMes: number;
  ingresosMenuales: number;
  clientesActivos: number;
  tasaOcupacion: number;
}

export interface DisplayCancha {
  id: string;
  numero: number;
  estado: number;
  tipoCancha: {
    nombre: string;
    superficie: number;
    capacidad: number;
    precioBaseHora: number;
  };
  image: string;
}

export interface EquipoCompetencia {
  id: string;
  competenciaId: string;
  equipoId: string;
  equipoNombre: string;
  createdAt: string;
}

export interface Tournament {
  id: string;
  name: string;
  category: string;
  teams: number;
  rounds: number;
  currentRound: number;
  status: "Activo" | "Inscripción" | "Finalizado";
  reglas?: string;
}

export interface Team {
  id: string;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

export interface Fixture {
  id: string;
  date: string;
  time: string;
  home: string;
  away: string;
  status: "Programado" | "Jugado" | "En vivo";
  score?: string;
}

export type CompetenciaTipo = "TORNEO" | "LIGA";
export type CompetenciaEstado = "PENDIENTE" | "EN_CURSO" | "FINALIZADO";
export type ReservaStatus = "pendiente" | "confirmada" | "cancelada" | "finalizada";
export type EstadoAsistencia = "presente" | "ausente" | "justificado";
