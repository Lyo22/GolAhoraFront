export type SlotStatus = "disponible" | "reservado" | "torneo" | "clase"

export type Slot = {
  time: string
  endTime?: string
  status: SlotStatus
  title?: string
  subtitle?: string
  tag?: string
  tagDetail?: string
  client?: string
  amount?: number
  paid?: boolean
}

export const slots: Slot[] = [
  { time: "08:00", status: "reservado", title: "Martín Gómez", subtitle: "Reserva confirmada", tag: "FÚTBOL 5", client: "Martín Gómez", amount: 12000, paid: true },
  { time: "09:00", status: "disponible" },
  { time: "10:00", status: "reservado", title: "Empresa TechSur", subtitle: "Evento corporativo", tag: "FÚTBOL 7", client: "TechSur S.A.", amount: 18000, paid: true },
  { time: "11:00", status: "disponible" },
  { time: "12:00", status: "clase", title: "Escuela de Arqueros", subtitle: "Entrenamiento juvenil", tag: "CLASE", tagDetail: "Categoría 2012" },
  { time: "13:00", status: "disponible" },
  { time: "14:00", status: "reservado", title: "Lucas Fernández", subtitle: "Reserva pendiente de pago", tag: "FÚTBOL 5", client: "Lucas Fernández", amount: 12000, paid: false },
  { time: "15:00", status: "disponible" },
  { time: "16:00", status: "disponible" },
  { time: "17:00", status: "disponible" },
  { time: "18:00", status: "disponible" },
  { time: "19:00", status: "disponible" },
  { time: "20:00", endTime: "22:00", status: "torneo", title: "Deportivo Varela vs El Cruce", tag: "TORNEO APERTURA", tagDetail: "Fecha 4" },
  { time: "22:00", status: "disponible" },
  { time: "23:00", status: "disponible" },
]

export type UserRow = {
  id: string
  name: string
  phone: string
  email: string
  type: "Socio" | "Ocasional" | "Equipo"
  reservations: number
  balance: number
  lastVisit: string
}

export const users: UserRow[] = [
  { id: "1", name: "Martín Gómez", phone: "+54 11 5512-8890", email: "martin.gomez@mail.com", type: "Socio", reservations: 42, balance: 0, lastVisit: "Hoy" },
  { id: "2", name: "Lucas Fernández", phone: "+54 11 4423-1190", email: "lucasf@mail.com", type: "Ocasional", reservations: 7, balance: -12000, lastVisit: "Hoy" },
  { id: "3", name: "Deportivo Varela", phone: "+54 11 6678-2231", email: "contacto@varela.com", type: "Equipo", reservations: 18, balance: 0, lastVisit: "Ayer" },
  { id: "4", name: "Carla Ruiz", phone: "+54 11 3398-0021", email: "carla.ruiz@mail.com", type: "Socio", reservations: 31, balance: 5000, lastVisit: "3 días" },
  { id: "5", name: "El Cruce FC", phone: "+54 11 2245-9087", email: "elcruce@mail.com", type: "Equipo", reservations: 14, balance: 0, lastVisit: "Ayer" },
  { id: "6", name: "Sofía Medina", phone: "+54 11 7781-4456", email: "sofi.medina@mail.com", type: "Ocasional", reservations: 3, balance: 0, lastVisit: "1 semana" },
  { id: "7", name: "TechSur S.A.", phone: "+54 11 5090-3321", email: "rrhh@techsur.com", type: "Equipo", reservations: 9, balance: 0, lastVisit: "Hoy" },
  { id: "8", name: "Diego Páez", phone: "+54 11 6612-7788", email: "diego.paez@mail.com", type: "Socio", reservations: 27, balance: 0, lastVisit: "2 días" },
]

export type Transaction = {
  id: string
  time: string
  concept: string
  client: string
  method: "Efectivo" | "Tarjeta" | "Transferencia" | "MercadoPago"
  amount: number
  type: "ingreso" | "egreso"
}

export const transactions: Transaction[] = [
  { id: "t1", time: "08:05", concept: "Reserva Fútbol 5 · 08:00", client: "Martín Gómez", method: "Tarjeta", amount: 12000, type: "ingreso" },
  { id: "t2", time: "09:40", concept: "Venta kiosco", client: "Mostrador", method: "Efectivo", amount: 3500, type: "ingreso" },
  { id: "t3", time: "10:10", concept: "Evento corporativo · 10:00", client: "TechSur S.A.", method: "Transferencia", amount: 18000, type: "ingreso" },
  { id: "t4", time: "11:20", concept: "Compra pelotas reposición", client: "Proveedor Deportes Sur", method: "Efectivo", amount: 8200, type: "egreso" },
  { id: "t5", time: "12:30", concept: "Clase escuela arqueros", client: "Escuela de Arqueros", method: "MercadoPago", amount: 9000, type: "ingreso" },
  { id: "t6", time: "13:15", concept: "Alquiler pecheras", client: "Sofía Medina", method: "Efectivo", amount: 1500, type: "ingreso" },
]

export type Team = {
  id: string
  name: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  points: number
}

export const standings: Team[] = [
  { id: "1", name: "Deportivo Varela", played: 4, won: 3, drawn: 1, lost: 0, goalsFor: 14, goalsAgainst: 5, points: 10 },
  { id: "2", name: "El Cruce FC", played: 4, won: 3, drawn: 0, lost: 1, goalsFor: 11, goalsAgainst: 7, points: 9 },
  { id: "3", name: "Los Pibes", played: 4, won: 2, drawn: 1, lost: 1, goalsFor: 9, goalsAgainst: 8, points: 7 },
  { id: "4", name: "Real Quilmes", played: 4, won: 1, drawn: 2, lost: 1, goalsFor: 8, goalsAgainst: 8, points: 5 },
  { id: "5", name: "Atlético Norte", played: 4, won: 1, drawn: 1, lost: 2, goalsFor: 6, goalsAgainst: 9, points: 4 },
  { id: "6", name: "San Lorenzo B", played: 4, won: 0, drawn: 1, lost: 3, goalsFor: 4, goalsAgainst: 15, points: 1 },
   { id: "7", name: "Atlético Norte", played: 4, won: 1, drawn: 1, lost: 2, goalsFor: 6, goalsAgainst: 9, points: 4 },
  { id: "8", name: "San Ldasdsaorenzo B", played: 4, won: 0, drawn: 1, lost: 3, goalsFor: 4, goalsAgainst: 15, points: 1 },
   { id: "9", name: "Atlédasdtico Norte", played: 4, won: 1, drawn: 1, lost: 2, goalsFor: 6, goalsAgainst: 9, points: 4 },
  { id: "10", name: "San dasdsadasd B", played: 4, won: 0, drawn: 1, lost: 3, goalsFor: 4, goalsAgainst: 15, points: 1 },
]

export type Fixture = {
  id: string
  date: string
  time: string
  home: string
  away: string
  status: "Programado" | "Jugado" | "En vivo"
  score?: string
}

export const fixtures: Fixture[] = [
  { id: "f1", date: "Hoy", time: "20:00", home: "Deportivo Varela", away: "El Cruce FC", status: "Programado" },
  { id: "f2", date: "Lun 8 Jun", time: "21:00", home: "Los Pibes", away: "Real Quilmes", status: "Programado" },
  { id: "f3", date: "Mar 9 Jun", time: "20:00", home: "Atlético Norte", away: "San Lorenzo B", status: "Programado" },
  { id: "f4", date: "Sáb 6 Jun", time: "19:00", home: "Deportivo Varela", away: "Los Pibes", status: "Jugado", score: "3 - 2" },
  { id: "f5", date: "Sáb 6 Jun", time: "21:00", home: "El Cruce FC", away: "Atlético Norte", status: "Jugado", score: "4 - 1" },
]

export type Tournament = {
  id: string
  name: string
  category: string
  teams: number
  rounds: number
  currentRound: number
  status: "Activo" | "Inscripción" | "Finalizado"
  reglas?: string
}

export const tournaments: Tournament[] = [
  { id: "to1", name: "Torneo Apertura", category: "Fútbol 7 · Masculino", teams: 6, rounds: 10, currentRound: 4, status: "Activo" },
  { id: "to2", name: "Liga Femenina", category: "Fútbol 5 · Femenino", teams: 8, rounds: 14, currentRound: 2, status: "Activo" },
  { id: "to3", name: "Copa Verano", category: "Fútbol 5 · Mixto", teams: 12, rounds: 4, currentRound: 0, status: "Inscripción" },
  { id: "to4", name: "Liga Fin de Semana", category: "Fútbol 7 · Mixto", teams: 10, rounds: 18, currentRound: 6, status: "Activo", reglas: "Partidos los sábados y domingos. Sistema de puntos: victoria 3 pts, empate 1 pt, derrota 0 pts." },
  { id: "to5", name: "Ligilla Juvenil", category: "Fútbol 5 · Sub-18", teams: 8, rounds: 14, currentRound: 0, status: "Inscripción", reglas: "Categorías 2008-2010. Partidos de 40 minutos divididos en dos tiempos de 20." },
]

export const ligaStandings: Record<string, Team[]> = {
  to2: [
    { id: "l1", name: "Las Leonas", played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 9, goalsAgainst: 3, points: 6 },
    { id: "l2", name: "Fénix FC", played: 2, won: 1, drawn: 1, lost: 0, goalsFor: 5, goalsAgainst: 4, points: 4 },
    { id: "l3", name: "América del Sur", played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 6, goalsAgainst: 5, points: 3 },
    { id: "l4", name: "Real Unidas", played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 4, goalsAgainst: 4, points: 3 },
    { id: "l5", name: "Atlético Femenino", played: 2, won: 0, drawn: 2, lost: 0, goalsFor: 3, goalsAgainst: 3, points: 2 },
    { id: "l6", name: "Deportivo Estrela", played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 4, points: 1 },
    { id: "l7", name: "Sportivo Sur", played: 2, won: 0, drawn: 0, lost: 2, goalsFor: 1, goalsAgainst: 6, points: 0 },
  ],
  to4: [
    { id: "lf1", name: "Los Pibes", played: 6, won: 4, drawn: 1, lost: 1, goalsFor: 18, goalsAgainst: 10, points: 13 },
    { id: "lf2", name: "El Cruce FC", played: 6, won: 4, drawn: 0, lost: 2, goalsFor: 15, goalsAgainst: 11, points: 12 },
    { id: "lf3", name: "Deportivo Varela", played: 6, won: 3, drawn: 2, lost: 1, goalsFor: 14, goalsAgainst: 9, points: 11 },
    { id: "lf4", name: "Real Quilmes", played: 6, won: 3, drawn: 1, lost: 2, goalsFor: 12, goalsAgainst: 10, points: 10 },
    { id: "lf5", name: "Atlético Norte", played: 6, won: 2, drawn: 2, lost: 2, goalsFor: 11, goalsAgainst: 12, points: 8 },
    { id: "lf6", name: "Los Amigos FC", played: 6, won: 2, drawn: 0, lost: 4, goalsFor: 9, goalsAgainst: 15, points: 6 },
    { id: "lf7", name: "San Lorenzo B", played: 6, won: 1, drawn: 1, lost: 4, goalsFor: 7, goalsAgainst: 14, points: 4 },
    { id: "lf8", name: "Dep. Rincón", played: 6, won: 1, drawn: 0, lost: 5, goalsFor: 6, goalsAgainst: 18, points: 3 },
  ],
}

export const ligaFixtures: Record<string, Fixture[]> = {
  to2: [
    { id: "lf1", date: "Sáb 13 Jun", time: "15:00", home: "Las Leonas", away: "Deportivo Estrela", status: "Jugado", score: "4 - 1" },
    { id: "lf2", date: "Sáb 13 Jun", time: "16:30", home: "Fénix FC", away: "América del Sur", status: "Jugado", score: "3 - 2" },
    { id: "lf3", date: "Sáb 20 Jun", time: "15:00", home: "Real Unidas", away: "Atlético Femenino", status: "En vivo" },
    { id: "lf4", date: "Sáb 20 Jun", time: "16:30", home: "Las Leonas", away: "Sportivo Sur", status: "Programado" },
    { id: "lf5", date: "Sáb 27 Jun", time: "15:00", home: "Fénix FC", away: "Real Unidas", status: "Programado" },
  ],
  to4: [
    { id: "lfs1", date: "Sáb 13 Jun", time: "09:00", home: "Los Pibes", away: "Dep. Rincón", status: "Jugado", score: "4 - 1" },
    { id: "lfs2", date: "Sáb 13 Jun", time: "10:30", home: "El Cruce FC", away: "San Lorenzo B", status: "Jugado", score: "3 - 0" },
    { id: "lfs3", date: "Dom 14 Jun", time: "09:00", home: "Deportivo Varela", away: "Atlético Norte", status: "Jugado", score: "2 - 2" },
    { id: "lfs4", date: "Dom 14 Jun", time: "10:30", home: "Real Quilmes", away: "Los Amigos FC", status: "Jugado", score: "3 - 1" },
    { id: "lfs5", date: "Sáb 20 Jun", time: "09:00", home: "Los Pibes", away: "Real Quilmes", status: "Programado" },
    { id: "lfs6", date: "Sáb 20 Jun", time: "10:30", home: "El Cruce FC", away: "Deportivo Varela", status: "Programado" },
    { id: "lfs7", date: "Dom 21 Jun", time: "09:00", home: "Atlético Norte", away: "Dep. Rincón", status: "Programado" },
    { id: "lfs8", date: "Dom 21 Jun", time: "10:30", home: "Los Amigos FC", away: "San Lorenzo B", status: "Programado" },
  ],
}

// ---- Canchas (RF-06 a RF-13) ----
export type FieldStatus = "disponible" | "ocupada" | "mantenimiento"

export type Field = {
  id: string
  name: string
  type: "Fútbol 5" | "Fútbol 7" | "Fútbol 11"
  surface: "Sintético" | "Césped natural"
  capacity: number
  maxDuration: string
  status: FieldStatus
  detail: string
  nextFree?: string
}

export const fields: Field[] = [
  { id: "c1", name: "Cancha 1", type: "Fútbol 5", surface: "Sintético", capacity: 10, maxDuration: "1 h", status: "ocupada", detail: "Martín Gómez · hasta 09:00", nextFree: "09:00" },
  { id: "c2", name: "Cancha 2", type: "Fútbol 5", surface: "Sintético", capacity: 10, maxDuration: "1 h", status: "disponible", detail: "Libre ahora" },
  { id: "c3", name: "Cancha 3", type: "Fútbol 7", surface: "Sintético", capacity: 14, maxDuration: "1.5 h", status: "ocupada", detail: "TechSur S.A. · hasta 11:30", nextFree: "11:30" },
  { id: "c4", name: "Cancha 4", type: "Fútbol 7", surface: "Césped natural", capacity: 14, maxDuration: "1.5 h", status: "mantenimiento", detail: "Riego y corte · vuelve 14:00", nextFree: "14:00" },
  { id: "c5", name: "Cancha 5", type: "Fútbol 11", surface: "Césped natural", capacity: 22, maxDuration: "2 h", status: "disponible", detail: "Libre ahora" },
  { id: "c6", name: "Cancha 6", type: "Fútbol 11", surface: "Sintético", capacity: 22, maxDuration: "2 h", status: "mantenimiento", detail: "Reparación de red · vuelve 18:00", nextFree: "18:00" },
]

export const fieldStatusLabel: Record<FieldStatus, string> = {
  disponible: "Disponible",
  ocupada: "Ocupada",
  mantenimiento: "Mantenimiento",
}

// ---- Profesores / Entrenadores (RF-39 en adelante) ----
export type Coach = {
  id: string
  name: string
  specialty: string
  certified: boolean
  certification: string
  role: "profesor" | "entrenador"
}

export const coaches: Coach[] = [
  { id: "p1", name: "Andrés Rivas", specialty: "Arqueros", certified: true, certification: "ATFA Nivel 2", role: "entrenador" },
  { id: "p2", name: "Valeria Soto", specialty: "Iniciación infantil", certified: true, certification: "ATFA Nivel 1", role: "profesor" },
  { id: "p3", name: "Marco Díaz", specialty: "Alto rendimiento", certified: false, certification: "Pendiente de validación", role: "entrenador" },
]

// ---- Clases y Entrenamientos (Gestión de Clases y Asistencia) ----
export type ActivityStatus = "programada" | "en-curso" | "finalizada"

export type Activity = {
  id: string
  date: string
  time: string
  endTime: string
  title: string
  type: "Clase" | "Entrenamiento"
  coach: string
  certified: boolean
  field: string
  enrolled: number
  capacity: number
  present: number
  status: ActivityStatus
}

export const activities: Activity[] = [
  { id: "a1", date: "2026-06-20", time: "10:00", endTime: "11:00", title: "Escuela de Arqueros", type: "Entrenamiento", coach: "Andrés Rivas", certified: true, field: "Cancha 5", enrolled: 8, capacity: 10, present: 8, status: "finalizada" },
  { id: "a2", date: "2026-06-20", time: "12:00", endTime: "13:00", title: "Iniciación Infantil · Cat. 2012", type: "Clase", coach: "Valeria Soto", certified: true, field: "Cancha 2", enrolled: 12, capacity: 14, present: 11, status: "en-curso" },
  { id: "a3", date: "2026-06-20", time: "16:00", endTime: "17:30", title: "Entrenamiento Alto Rendimiento", type: "Entrenamiento", coach: "Marco Díaz", certified: false, field: "Cancha 5", enrolled: 6, capacity: 8, present: 0, status: "programada" },
  { id: "a4", date: "2026-06-20", time: "18:00", endTime: "19:00", title: "Clase Particular · Técnica", type: "Clase", coach: "Andrés Rivas", certified: true, field: "Cancha 2", enrolled: 1, capacity: 2, present: 0, status: "programada" },
  { id: "a5", date: "2026-06-20", time: "19:00", endTime: "20:30", title: "Escuela Femenina", type: "Entrenamiento", coach: "Valeria Soto", certified: true, field: "Cancha 3", enrolled: 14, capacity: 16, present: 0, status: "programada" },
]

export type ActivityStudent = {
  id: string
  name: string
  present: boolean
}

export const activityStudents: Record<string, ActivityStudent[]> = {
  a1: [
    { id: "s1", name: "Lucas Martínez", present: true },
    { id: "s2", name: "Santiago Pérez", present: true },
    { id: "s3", name: "Mateo González", present: true },
    { id: "s4", name: "Facundo Rodríguez", present: true },
    { id: "s5", name: "Tomás Díaz", present: true },
    { id: "s6", name: "Gonzalo López", present: false },
    { id: "s7", name: "Nicolás Fernández", present: true },
    { id: "s8", name: "Ignacio García", present: true },
  ],
  a2: [
    { id: "s9", name: "Valentina Torres", present: true },
    { id: "s10", name: "Camila Sánchez", present: true },
    { id: "s11", name: "Martina Ramírez", present: true },
    { id: "s12", name: "Sofía Castro", present: false },
    { id: "s13", name: "Juana Morales", present: true },
    { id: "s14", name: "Emilia Ortega", present: true },
    { id: "s15", name: "Isabella Ruiz", present: true },
    { id: "s16", name: "Luciana Herrera", present: true },
    { id: "s17", name: "Catalina Medina", present: true },
    { id: "s18", name: "Florencia Ríos", present: false },
    { id: "s19", name: "Victoria Aguirre", present: true },
    { id: "s20", name: "Agustina Paz", present: true },
  ],
  a3: [
    { id: "s21", name: "Bruno Silva", present: false },
    { id: "s22", name: "Joaquín Vargas", present: false },
    { id: "s23", name: "Thiago Rojas", present: false },
    { id: "s24", name: "Benjamín Castillo", present: false },
    { id: "s25", name: "Sebastián Flores", present: false },
    { id: "s26", name: "Francisco Vega", present: false },
  ],
  a4: [
    { id: "s27", name: "Pedro Mendoza", present: false },
  ],
  a5: [
    { id: "s28", name: "Mía Guerrero", present: false },
    { id: "s29", name: "Zoe Rivas", present: false },
    { id: "s30", name: "Lola Campos", present: false },
    { id: "s31", name: "Julia Navarro", present: false },
    { id: "s32", name: "Renata Paredes", present: false },
    { id: "s33", name: "Valeria Suárez", present: false },
    { id: "s34", name: "Isidora Delgado", present: false },
    { id: "s35", name: "Amanda Cortés", present: false },
    { id: "s36", name: "Bianca Molina", present: false },
    { id: "s37", name: "Antonella Campos", present: false },
    { id: "s38", name: "Guillermina Farías", present: false },
    { id: "s39", name: "Constanza Luna", present: false },
    { id: "s40", name: "Magdalena Ríos", present: false },
    { id: "s41", name: "Julieta Vega", present: false },
  ],
}

export const activityStatusLabel: Record<ActivityStatus, string> = {
  programada: "Programada",
  "en-curso": "En curso",
  finalizada: "Finalizada",
}

export const currency = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n)
