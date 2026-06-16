import Link from "next/link"
import { CircleDot, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingCta() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center lg:px-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            ¿Listo para tu próximo partido?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Crea tu cuenta gratis y reserva tu primera cancha en menos de un
            minuto.
          </p>
          <div className="mt-8 flex justify-center">
            <Button  nativeButton={false} size="lg" render={<Link href="/login" />} className="gap-2">
              Crear Cuenta
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <CircleDot className="size-4" aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">
            TurfDesk
          </span>
        </Link>
        <p className="text-sm text-muted-foreground">
          © 2026 TurfDesk. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacidad
          </Link>
          <Link
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Términos
          </Link>
        </div>
      </div>
    </footer>
  )
}
