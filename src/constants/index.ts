export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001/api";

export const ROUTES = {
  // Public
  HOME: "/",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",

  // Client
  DASHBOARD: "/dashboard",
  EXPLORE: "/canchas",
  RESERVAS: "/mis-reservas",
  PERFIL: "/perfil",
  RESERVA_WIZARD: "/reservar",

  // Employee
  EMPLOYEE_DASHBOARD: "/employee/dashboard",
  MANAGE_USUARIOS: "/employee/usuarios",
  MANAGE_CANCHAS: "/employee/canchas",
  MANAGE_RESERVAS: "/employee/reservas",
  MANAGE_HORARIOS: "/employee/horarios",
  MANAGE_PAGOS: "/employee/pagos",

  // Admin
  ADMIN_DASHBOARD: "/admin/dashboard",
};

export const USER_ROLES = {
  ADMIN: "ADMIN",
  EMPLEADO: "EMPLEADO",
  CLIENTE: "CLIENTE",
};

export const RESERVA_STATUS = {
  PENDIENTE: "pendiente",
  CONFIRMADA: "confirmada",
  CANCELADA: "cancelada",
  FINALIZADA: "finalizada",
};

export const PAGO_STATUS = {
  PENDIENTE: "pendiente",
  COMPLETADO: "completado",
  FALLIDO: "fallido",
  ANULADO: "anulado",
};

export const PAGO_METODOS = {
  TARJETA: "tarjeta",
  TRANSFERENCIA: "transferencia",
  EFECTIVO: "efectivo",
};

export const TOKEN_KEY = "auth_token";
export const REFRESH_TOKEN_KEY = "refresh_token";
export const USER_KEY = "user";

export const ITEMS_PER_PAGE = 10;
export const GRID_COLUMNS = 3;

export const ERROR_MESSAGES = {
  UNAUTHORIZED: "No autorizado. Por favor inicia sesión.",
  FORBIDDEN: "No tienes permiso para acceder a este recurso.",
  NOT_FOUND: "Recurso no encontrado.",
  SERVER_ERROR: "Error del servidor. Intenta más tarde.",
  NETWORK_ERROR: "Error de conexión. Verifica tu internet.",
  INVALID_CREDENTIALS: "Email o contraseña incorrectos.",
  USER_EXISTS: "El usuario ya existe.",
  VALIDATION_ERROR: "Error en la validación de datos.",
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "¡Bienvenido!",
  LOGOUT_SUCCESS: "Sesión cerrada correctamente.",
  REGISTRO_SUCCESS: "¡Registro exitoso!",
  RESERVA_CREATED: "¡Reserva creada correctamente!",
  RESERVA_CANCELLED: "Reserva cancelada.",
  PAGO_PROCESSED: "Pago procesado correctamente.",
};
