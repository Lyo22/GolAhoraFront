export type UserRole = "ADMIN" | "EMPLEADO" | "CLIENTE" | "PROFESOR" | "ENTRENADOR";

export interface User {
  id?: string;
  nombre: string;
  email: string;
  rol: UserRole | number;
  estado?: "activo" | "inactivo";
  balance?: number;
  createdAt?: string;
  updatedAt?: string;
  clerkId?: string;
  telefono?: string;
  edad?: number;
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
