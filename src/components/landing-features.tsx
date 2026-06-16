import { CalendarCheck, Zap, ShieldCheck, MapPin, Clock, CreditCard } from "lucide-react"

const features = [
  {
    icon: CalendarCheck,
    title: "Reserva instantánea",
    description:
      "Asegura tu horario en segundos con disponibilidad actualizada en tiempo real.",
  },
  {
    icon: Zap,
    title: "Rápido y simple",
    description:
      "Una interfaz clara que te lleva de buscar a jugar sin complicaciones.",
  },
  {
    icon: ShieldCheck,
    title: "Pagos seguros",
    description:
      "Transacciones protegidas y confirmación inmediata de cada reserva.",
  },
  {
    icon: MapPin,
    title: "Canchas cercanas",
    description:
      "Encuentra los mejores campos en tu ciudad filtrando por ubicación.",
  },
  {
    icon: Clock,
    title: "Disponibilidad 24/7",
    description:
      "Consulta y reserva a cualquier hora del día, todos los días.",
  },
  {
    icon: CreditCard,
    title: "Sin sorpresas",
    description:
      "Precios transparentes y sin cargos ocultos en ninguna reserva.",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="border-t border-border bg-card/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            ¿Por qué elegirnos?
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Todo lo que necesitas para reservar y gestionar tus partidos en un
            solo lugar.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
