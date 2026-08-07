import { Estado, EstadoCancha, EstadoPartido, EstadoCompetencia, Categoria, TipoCompetencia, TipoReferencia } from './enums';

export interface UsuarioResponse {
  id: string;
  nombre?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  edad: number;
}

export interface IntegranteResponse {
  usuarioId: string;
  nombre?: string;
  email?: string;
}

export interface EquipoResponse {
  id: string;
  nombre?: string;
  fechaRegistro: string;
  logoUrl?: string;
  integrantes: IntegranteResponse[];
}

export interface InstructorResponse {
  usuario: UsuarioResponse;
  certificado: string;
}

export interface PartidoResponse {
  id: string;
  fecha?: string;
  equipoLocal?: string;
  equipoVisitante?: string;
  golesLocal: number;
  golesVisitante: number;
  resultado?: string;
  estado: EstadoPartido;
  competenciaId: string;
  canchaId?: string;
}

export interface CompetenciaResponse {
  id: string;
  nombre?: string;
  tipo: TipoCompetencia;
  categoria: Categoria;
  cantidadEquipos: number;
  rondasTotales: number;
  rondasActual: number;
  estado: EstadoCompetencia;
  duracionPartidos: number;
  creadoEn: string;
  reglamento?: string;
}

export interface DescuentoResponse {
  id: string;
  codigo?: string;
  porcentaje: number;
  descripcion?: string;
  estado: boolean;
}

export interface TipoCanchaResponse {
  id: string;
  nombre?: string;
  superficie: number;
  capacidad: number;
  duracionMax: number;
  precioBaseHora: number;
}

export interface CanchaResponse {
  id: string;
  numero: number;
  estado: EstadoCancha;
  tipoCancha: TipoCanchaResponse;
}

export interface ReservaResponse {
  id: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: Estado;
  cancha?: CanchaResponse;
  usuarioId: string;
}

export interface CobroResponse {
  id: string;
  montoOriginal: number;
  montoFinal: number;
  fecha: string;
  estado?: string;
  medioPago?: string;
  referenciaId: string;
  tipoReferencia: TipoReferencia;
}

export interface ReciboResponse {
  id: string;
  numeroComprobante: number;
  fechaEmision: string;
  montoTotal: number;
  cobroId: string;
}

export interface ActividadResponse {
  id: string;
  nombre?: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  cupoMaximo: number;
  canchaId: string;
}

export interface InscripcionResponse {
  id: string;
  usuarioId: string;
  actividadId: string;
  fecha: string;
}

export interface MantenimientoResponse {
  id: string;
  motivo?: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado?: string;
  canchaId: string;
}

export interface BadRequest {
  message?: string;
}

export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
}
