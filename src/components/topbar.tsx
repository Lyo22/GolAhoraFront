"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Clock, Search, UserPlus, CalendarPlus } from "lucide-react"
import type { ReactNode } from "react"

export function Topbar({
  eyebrow,
  title,
  showDayNav = false,
  clock,
  actions,
  onNewUser,
  onNewReservation,
  onSearch,
}: {
  eyebrow: string
  title: string
  showDayNav?: boolean
  clock?: string
  actions?: ReactNode
  onNewUser?: () => void
  onNewReservation?: () => void
  onSearch?: (value: string) => void
}) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-border bg-card px-8 py-4">
      <div className="flex items-center gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary">
            <span className="inline-block h-3.5 w-3.5 rounded-sm bg-primary/20" />
            {eyebrow}
          </p>
          <div className="mt-1 flex items-center gap-3">
            {showDayNav && (
              <button className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary">
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground">{title}</h1>
            {showDayNav && (
              <button className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary">
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            {clock && (
              <span className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
                <Clock className="h-4 w-4" />
                {clock}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Buscar cliente..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="h-10 w-56 rounded-full border border-border bg-background pl-9 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
        </div>
        {actions ?? (
          <>
            <Button variant="outline" className="gap-2 rounded-full bg-transparent" onClick={onNewUser}>
              <UserPlus className="h-4 w-4" />
              Nuevo Usuario
            </Button>
            <Button className="gap-2 rounded-full" onClick={onNewReservation}>
              <CalendarPlus className="h-4 w-4" />
              Nueva Reserva
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
