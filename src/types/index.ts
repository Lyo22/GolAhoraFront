export type UserRole = "ADMIN" | "EMPLEADO" | "CLIENTE";

export interface User {
  id?: string;
  nombre: string;
  email: string;
  rol: UserRole;
  estado?: "activo" | "inactivo";
  createdAt?: string;
  updatedAt?: string;
  clerkId?: string;
  telefono?: string;
  direccion?: string;
}

export interface AuthUser extends User {
  token: string;
  refreshToken?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
  refreshToken?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  nombre: string;
  email: string;
  password: string;
  rol: UserRole;
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: "ADMIN" | "EMPLEADO" | "CLIENTE";
  clerkId: string;
}


export interface Cancha {
  id: string;
  numero: number;
  tipoCancha: TipoCancha;
  imagen?: string;
  estado: number;
}
export interface DisplayCancha {
  id: string
  numero: number
  estado: number
  tipoCancha: {
    nombre: string
    superficie: string
    capacidad: number
    precioBaseHora: number
   
  }
   image: string

}

export interface  TipoCancha {
    nombre: string
    superficie: string
    capacidad: number
    precioBaseHora: number
    image: string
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

export type ReservaStatus = "pendiente" | "confirmada" | "cancelada" | "finalizada";

export interface Reserva {
  id: string;
  usuarioId: string;
  canchaId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  precioTotal: number;
  estado: ReservaStatus;
  notas?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pago {
  id: string;
  reservaId: string;
  usuarioId: string;
  monto: number;
  metodo: "tarjeta" | "transferencia" | "efectivo";
  estado: "pendiente" | "completado" | "fallido" | "anulado";
  fecha?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardMetrics {
  reservasDelDia: number;
  reservasDelMes: number;
  ingresosMenuales: number;
  clientesActivos: number;
  tasaOcupacion: number;
}

export interface ApiResponse<T> {
  data: T;
}
export interface PaginatedResponse<T> {
  data: T[];

}


