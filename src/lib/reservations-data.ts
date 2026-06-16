export type ReservationStatus = "confirmed" | "pending" | "cancelled" | "completed"

export interface Reservation {
  id: string
  customer: string
  field: string
  date: string
  time: string
  duration: string
  amount: number
  status: ReservationStatus
}

export const reservations: Reservation[] = [
  {
    id: "RES-1042",
    customer: "Marcus Rendón",
    field: "Pitch A — Full",
    date: "Jun 6, 2026",
    time: "18:00",
    duration: "90 min",
    amount: 120,
    status: "confirmed",
  },
  {
    id: "RES-1041",
    customer: "Riverside FC",
    field: "Pitch B — 7v7",
    date: "Jun 6, 2026",
    time: "19:30",
    duration: "60 min",
    amount: 85,
    status: "confirmed",
  },
  {
    id: "RES-1040",
    customer: "Lena Okafor",
    field: "Pitch C — 5v5",
    date: "Jun 6, 2026",
    time: "20:00",
    duration: "60 min",
    amount: 65,
    status: "pending",
  },
  {
    id: "RES-1039",
    customer: "Downtown United",
    field: "Pitch A — Full",
    date: "Jun 5, 2026",
    time: "17:00",
    duration: "120 min",
    amount: 160,
    status: "completed",
  },
  {
    id: "RES-1038",
    customer: "Sofia Marchetti",
    field: "Pitch B — 7v7",
    date: "Jun 5, 2026",
    time: "18:30",
    duration: "90 min",
    amount: 110,
    status: "cancelled",
  },
  {
    id: "RES-1037",
    customer: "Eastside Strikers",
    field: "Pitch C — 5v5",
    date: "Jun 5, 2026",
    time: "21:00",
    duration: "60 min",
    amount: 65,
    status: "completed",
  },
  {
    id: "RES-1036",
    customer: "Jamal Whitfield",
    field: "Pitch A — Full",
    date: "Jun 4, 2026",
    time: "16:00",
    duration: "90 min",
    amount: 120,
    status: "confirmed",
  },
  {
    id: "RES-1035",
    customer: "Harbor Athletic",
    field: "Pitch B — 7v7",
    date: "Jun 4, 2026",
    time: "19:00",
    duration: "60 min",
    amount: 85,
    status: "pending",
  },
]

export interface Stat {
  label: string
  value: string
  delta: string
  trend: "up" | "down"
  hint: string
}

export const stats: Stat[] = [
  {
    label: "Total Bookings",
    value: "1,284",
    delta: "+12.5%",
    trend: "up",
    hint: "vs. last month",
  },
  {
    label: "Revenue",
    value: "$48,920",
    delta: "+8.2%",
    trend: "up",
    hint: "vs. last month",
  },
  {
    label: "Field Occupancy",
    value: "78%",
    delta: "+4.1%",
    trend: "up",
    hint: "avg. across pitches",
  },
  {
    label: "Cancellations",
    value: "3.4%",
    delta: "-1.2%",
    trend: "down",
    hint: "vs. last month",
  },
]

// Weekly bookings by day for the bar visualization
export const weeklyBookings = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 55 },
  { day: "Wed", value: 48 },
  { day: "Thu", value: 67 },
  { day: "Fri", value: 89 },
  { day: "Sat", value: 96 },
  { day: "Sun", value: 71 },
]
