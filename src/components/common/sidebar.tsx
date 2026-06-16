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
} from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Reservations", icon: CalendarDays },
  { label: "Fields", icon: MapPin },
  { label: "Members", icon: Users },
  { label: "Analytics", icon: BarChart3 },
]

const secondary = [{ label: "Settings", icon: Settings }]

export function Sidebar() {
  const [current, setCurrent] = useState("Dashboard")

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
          const isActive = current === item.label
          return (
            <Button
              
              key={item.label}
              onClick={() => setCurrent(item.label)}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Button>
          )
        })}

        <p className="px-3 pb-2 pt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          System
        </p>
        {secondary.map((item) => {
          const Icon = item.icon
          const isActive = current === item.label
          return (
            <button
              key={item.label}
              onClick={() => setCurrent(item.label)}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </button>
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
