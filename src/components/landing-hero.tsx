import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Reservas en tiempo real
          </span>

          <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Reserva tu cancha{" "}
            <span className="text-primary">deportiva</span>
          </h1>

          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Encuentra, reserva y disfruta de las mejores canchas deportivas en
            tu ciudad. Fácil, rápido y seguro.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button  nativeButton={false} size="lg" render={<Link href="#fields" />} className="gap-2">
              Explorar Canchas
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button  nativeButton={false} size="lg" variant="outline" render={<Link href="/login" />}>
              Crear Cuenta
            </Button>
          </div>

          <div className="mt-2 flex items-center gap-3">
            <div className="flex items-center gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">+2,400</span>{" "}
              reservas completadas
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-2xl">
            <Image
              src="/assets/images/hero-field.png"
              alt="Cancha de fútbol iluminada al atardecer"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur sm:left-8">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Star className="size-5 fill-current" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">120+ canchas</p>
              <p className="text-xs text-muted-foreground">disponibles ahora</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
