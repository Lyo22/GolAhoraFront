"use client"

import {
  activities,
  activityStatusLabel,
  coaches,
  type Activity,
  type ActivityStatus,
} from "@/lib/utils/data"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, Users, MapPin, ClipboardCheck, ShieldCheck, ShieldAlert, GraduationCap } from "lucide-react"

const statusStyles: Record<ActivityStatus, string> = {
  programada: "bg-secondary text-muted-foreground",
  "en-curso": "bg-primary/10 text-primary",
  finalizada: "bg-chart-2/10 text-chart-2",
}

export function ActivitiesView() {
  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="CLASES Y ENTRENAMIENTOS"
        title="Actividades de Hoy"
        actions={
          <Button className="gap-2 rounded-full">
            <Plus className="h-4 w-4" />
            Programar Clase
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        <div className="flex flex-col gap-6 xl:flex-row">
          {/* Listado de actividades */}
          <div className="flex-1">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Agenda del día
            </h2>
            <div className="flex flex-col gap-3">
              {activities.map((a) => (
                <ActivityRow key={a.id} activity={a} />
              ))}
            </div>
          </div>

          {/* Panel lateral: profesores */}
          <aside className="w-full shrink-0 xl:w-80">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Profesores y entrenadores
            </h2>
            <div className="flex flex-col gap-3">
              {coaches.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{c.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{c.specialty}</p>
                  </div>
                  {c.certified ? (
                    <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Certificado
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-1 text-[11px] font-semibold text-destructive">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Sin validar
                    </span>
                  )}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

function ActivityRow({ activity }: { activity: Activity }) {
  const full = activity.enrolled >= activity.capacity
  const attendancePct = activity.present > 0 ? Math.round((activity.present / activity.enrolled) * 100) : 0

  return (
    <div className="flex items-stretch gap-4 rounded-xl border border-border bg-card p-4">
      {/* Hora */}
      <div className="flex w-20 shrink-0 flex-col items-center justify-center border-r border-border pr-4">
        <span className="text-lg font-bold text-foreground">{activity.time}</span>
        <span className="text-xs text-muted-foreground">a {activity.endTime}</span>
      </div>

      {/* Detalle */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">{activity.title}</h3>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-semibold",
              activity.type === "Clase" ? "bg-chart-4/15 text-chart-4" : "bg-chart-2/15 text-chart-2",
            )}
          >
            {activity.type}
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-semibold",
              statusStyles[activity.status],
            )}
          >
            {activityStatusLabel[activity.status]}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            {activity.certified ? (
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
            )}
            {activity.coach}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {activity.field}
          </span>
          <span className={cn("flex items-center gap-1.5", full && "font-semibold text-chart-3")}>
            <Users className="h-3.5 w-3.5" />
            {activity.enrolled}/{activity.capacity} cupos
          </span>
        </div>
      </div>

      {/* Asistencia / acción */}
      <div className="flex w-32 shrink-0 flex-col items-end justify-center gap-2 border-l border-border pl-4">
        {activity.status === "finalizada" ? (
          <div className="text-right">
            <p className="text-sm font-bold text-foreground">
              {activity.present}/{activity.enrolled}
            </p>
            <p className="text-[11px] text-muted-foreground">Asistencia {attendancePct}%</p>
          </div>
        ) : activity.status === "en-curso" ? (
          <Button size="sm" className="w-full gap-1.5 rounded-lg">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Asistencia
          </Button>
        ) : (
          <Button size="sm" variant="outline" className="w-full rounded-lg bg-transparent">
            Gestionar
          </Button>
        )}
      </div>
    </div>
  )
}
