export interface Field {
  id: string
  name: string
  type: string
  surface: string
  capacity: string
  pricePerHour: number
  image: string
  available: boolean
}

export const fields: Field[] = [
  {
    id: "pitch-a",
    name: "Pitch A",
    type: "Cancha completa 11v11",
    surface: "Césped natural",
    capacity: "22 jugadores",
    pricePerHour: 80,
    image: "/assets/images/cancha.png",
    available: true,
  },
  {
    id: "pitch-b",
    name: "Pitch B",
    type: "Cancha 7v7",
    surface: "Césped sintético",
    capacity: "14 jugadores",
    pricePerHour: 55,
    image: "/assets/images/cancha.png",
    available: true,
  },
  {
    id: "pitch-c",
    name: "Pitch C",
    type: "Cancha 5v5 / Futsal",
    surface: "Césped sintético",
    capacity: "10 jugadores",
    pricePerHour: 40,
    image: "/assets/images/cancha.png",
    available: true,
  },
  {
    id: "pitch-d",
    name: "Pitch D",
    type: "Cancha 7v7",
    surface: "Césped híbrido",
    capacity: "14 jugadores",
    pricePerHour: 55,
    image: "/assets/images/cancha.png",
    available: false,
  },
]

export const timeSlots: string[] = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
]

// Slots que ya están reservados (no disponibles) por cancha
export const bookedSlots: Record<string, string[]> = {
  "pitch-a": ["18:00", "19:00", "20:00"],
  "pitch-b": ["19:00", "21:00"],
  "pitch-c": ["20:00"],
  "pitch-d": [],
}

export const durations = [
  { label: "60 min", value: 1 },
  { label: "90 min", value: 1.5 },
  { label: "120 min", value: 2 },
]
