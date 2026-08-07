"use client"

import { cn } from "@/lib/utils"
import { CalendarDays, Users, DollarSign, Star, LogOut, LayoutGrid, GraduationCap, Trophy, BarChart3, Tag } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Logo } from "../ui/logo"
import { useCurrentUser } from "@/hooks/useCurrentUser"

export type View = "reservas" | "canchas" | "usuarios" | "actividades" | "torneos" | "ligas" | "caja" | "reportes" | "descuentos"

type NavSection = {
  label: string
  items: { id: View; label: string; icon: typeof CalendarDays }[]
}

const navSections: NavSection[] = [
  {
    label: "Operación",
    items: [
      { id: "reservas", label: "Reservas de cancha", icon: CalendarDays },
      { id: "canchas", label: "Canchas", icon: LayoutGrid },
      { id: "usuarios", label: "Usuarios", icon: Users },
    ],
  },
  {
    label: "Actividades",
    items: [
      { id: "actividades", label: "Clases y Entrenamientos", icon: GraduationCap },
      { id: "torneos", label: "Torneos", icon: Star },
      { id: "ligas", label: "Ligas", icon: Trophy },
    ],
  },
  {
    label: "Finanzas",
    items: [
      { id: "caja", label: "Cobros", icon: DollarSign },
      { id: "descuentos", label: "Descuentos", icon: Tag },
      { id: "reportes", label: "Reportes", icon: BarChart3 },
    ],
  },
]

export function EmployerSidebar() {
  const pathname = usePathname()
  const {data: user } = useCurrentUser()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-6">
           <Logo/>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-2">
        {navSections.map((section) => (
          <div key={section.label}>
              <p className="px-3 pb-2 pt-4  text-xs font-medium uppercase tracking-wider text-muted-foreground">
         {section.label}
        </p>
            {section.items.map((item) => {
              const Icon = item.icon
              const splitUrl = pathname.split("managment/")[1]
              const isActive = splitUrl === item.id
              return (
                <Link
                  href={item.id}
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-white"
                      : "text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-white",
                  )}
                >
                  <Icon className={cn("h-4.5 w-4.5", isActive && "text-primary")} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className="flex items-center gap-3 border-t border-sidebar-border px-5 py-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
          {user?.nombre?.charAt(0)}
        </div>
        <div className="flex-1 leading-tight">
          <p className="text-sm font-semibold text-white"> {user?.nombre}</p>
          <p className="text-xs text-sidebar-foreground/50">{user?.rol}</p>
        </div>
        <button
          className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-foreground/60 transition-colors hover:bg-destructive/15 hover:text-destructive"
          aria-label="Salir"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  )
}

function PitchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="8.5" width="3" height="7" stroke="currentColor" strokeWidth="1.6" />
      <rect x="19" y="8.5" width="3" height="7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
