import Link from "next/link"
import { CircleDot, MapPin, MessageCircle, LayoutDashboard } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { BookingFlow } from "@/components/booking-flow"
import { fields } from "@/lib/fields-data"
import { Logo } from "@/components/ui/logo"

export default function ReservarPage() {
  const availableCount = fields.filter((f) => f.available).length

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
         <Logo/>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <LayoutDashboard className="size-4" aria-hidden="true" />
            Panel
          </Link>
        </div>
      </header>

      {/* Bienvenida */}
      <section className="mx-auto max-w-5xl px-4 pt-10 text-center">
        <Badge variant="secondary" className="mb-4 gap-1.5">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {availableCount} canchas libres para hoy
        </Badge>
        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Bienvenido al Club{" "}
          <span className="text-primary">&quot;Gol Ahora&quot;</span>
        </h1>
        <p className="mt-3 text-pretty text-muted-foreground">
          Reservá tu cancha en segundos. Elegí cancha, día y horario.
        </p>
      </section>

      {/* Flujo de reserva */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <BookingFlow />
      </section>

      {/* Footer */}
      <footer className="border-t border-border  bottom-0 left-0 fixed w-full">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-6 px-4 py-6 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden="true" />
            Cómo llegar
          </span>
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="size-4" aria-hidden="true" />
            Contacto
          </span>
        </div>
      </footer>
    </main>
  )
}
