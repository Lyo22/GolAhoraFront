"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  CalendarDays,
  MapPin,
  Users,
  BarChart3,
  Settings,
  CircleDot,
  LogOut,
  LayoutGrid,
  GraduationCap,
  DollarSign,
  Star,
} from "lucide-react"

import { usePathname } from "next/navigation"
import Link from "next/link"



const nav: { id: any; label: string; icon: typeof CalendarDays }[] = [
  { id: "reservas", label: "Grilla de Turnos", icon: CalendarDays },
  { id: "canchas", label: "Canchas", icon: LayoutGrid },
  { id: "actividades", label: "Clases y Entrenamientos", icon: GraduationCap },
  { id: "usuarios", label: "Usuarios", icon: Users },
  { id: "caja", label: "Caja y Cobros", icon: DollarSign },
  { id: "torneos", label: "Torneos y Ligas", icon: Star },
]

const secondary = [{ id: "Configuracion", label: "Settings", icon: Settings }]

export function Sidebar() {


  const pathname = usePathname();


  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <CircleDot className="size-5" aria-hidden="true" />
        </span>
        <span className="text-base font-semibold tracking-tight text-sidebar-foreground">
          TurfDesk
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-5">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Main
        </p>
        {nav.map((item) => {
          const Icon = item.icon
          const splitUrl = pathname.split("dashboard/")[1];
          const isActive = splitUrl == item.label;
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

        <p className="px-3 pb-2 pt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          System
        </p>
        {secondary.map((item) => {

          const Icon = item.icon
          const splitUrl = pathname.split("dashboard/")[1];
          const isActive = splitUrl == item.label;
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
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground">
            AC
          </span>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              Alex Carter
            </p>
            <p className="truncate text-xs text-muted-foreground">Facility Admin</p>
          </div>
          <button
            className="text-muted-foreground transition-colors hover:text-sidebar-foreground"
            aria-label="Sign out"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  )
}
