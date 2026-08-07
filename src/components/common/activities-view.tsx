"use client"

import { useState } from "react"
import Link from "next/link"
import {
  activities as mockActivities,
  activityStatusLabel,
  coaches,
  fields,
  type Activity,
  type ActivityStatus,
} from "@/lib/utils/data"
import { Dialog } from "@/components/ui/dialog"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import {
  Plus, Users, MapPin, ClipboardCheck, ShieldCheck, ShieldAlert, GraduationCap, Save,
} from "lucide-react"

const statusStyles: Record<ActivityStatus, string> = {
  programada: "bg-secondary text-muted-foreground",
  "en-curso": "bg-primary/10 text-primary",
  finalizada: "bg-chart-2/10 text-chart-2",
}

const TYPE_OPTIONS: { value: Activity["type"]; label: string; coachLabel: string }[] = [
  { value: "Clase", label: "Clase", coachLabel: "Profesor" },
  { value: "Entrenamiento", label: "Entrenamiento", coachLabel: "Entrenador" },
]

export function ActivitiesView() {
  const [activities, setActivities] = useState(mockActivities)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({
    title: "",
    type: "Clase" as Activity["type"],
    date: "",
    time: "",
    endTime: "",
    capacity: 10,
    field: "",
    coachId: "",
  })

  const coachLabel = TYPE_OPTIONS.find((o) => o.value === form.type)?.coachLabel ?? "Profesor"
  const filteredCoaches = coaches.filter((c) => c.role === (form.type === "Clase" ? "profesor" : "entrenador"))

  const handleCreate = () => {
    const coach = coaches.find((c) => c.id === form.coachId)
    const activity: Activity = {
      id: `a${Date.now()}`,
      date: form.date,
      time: form.time,
      endTime: form.endTime,
      title: form.title,
      type: form.type,
      coach: coach?.name ?? "",
      certified: coach?.certified ?? false,
      field: form.field,
      enrolled: 0,
      capacity: form.capacity,
      present: 0,
      status: "programada",
    }
    setActivities((prev) => [...prev, activity])
    setDialogOpen(false)
    setForm({ title: "", type: "Clase", date: "", time: "", endTime: "", capacity: 10, field: "", coachId: "" })
    toast.success(`${form.type} programada correctamente`)
  }

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="CLASES Y ENTRENAMIENTOS"
        title="Actividades de Hoy"
        actions={
          <Button className="gap-2 rounded-full" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            Programar Clase
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        <div className="flex flex-col gap-6 xl:flex-row">
          <div className="flex-1">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Agenda del día
            </h2>
            <div className="flex flex-col gap-3">
              {activities.length === 0 ? (
                <div className="flex flex-col items-center rounded-xl border border-border bg-card py-12">
                  <GraduationCap className="h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">No hay actividades programadas</p>
                </div>
              ) : (
                activities.map((a) => (
                  <ActivityRow key={a.id} activity={a} />
                ))
              )}
            </div>
          </div>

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

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Programar Clase / Entrenamiento"
        description="Completá los datos de la nueva actividad"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setDialogOpen(false)}>
              Cancelar
            </Button>
            <Button className="flex-1 gap-2" onClick={handleCreate} disabled={!form.title || !form.date || !form.time || !form.endTime || !form.field || !form.coachId}>
              <Save className="h-4 w-4" />
              Guardar
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="act-title">Nombre de la actividad</Label>
            <Input id="act-title" placeholder="Ej: Escuela de Arqueros" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Tipo</Label>
            <div className="flex gap-2">
              {TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setForm({ ...form, type: opt.value, coachId: "" })}
                  className={cn(
                    "flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors",
                    form.type === opt.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:bg-secondary",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="act-date">Fecha</Label>
            <Input id="act-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="act-start">Horario inicio</Label>
              <Input id="act-start" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="act-end">Horario final</Label>
              <Input id="act-end" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="act-capacity">Cupo máximo</Label>
            <Input id="act-capacity" type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="act-field">Cancha</Label>
            <select
              id="act-field"
              value={form.field}
              onChange={(e) => setForm({ ...form, field: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring"
            >
              <option value="">Seleccionar cancha</option>
              {fields.map((f) => (
                <option key={f.id} value={f.name}>{f.name} · {f.type}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="act-coach">{coachLabel}</Label>
            <select
              id="act-coach"
              value={form.coachId}
              onChange={(e) => setForm({ ...form, coachId: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring"
            >
              <option value="">Seleccionar {coachLabel.toLowerCase()}</option>
              {filteredCoaches.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.certified ? "✅" : "⚠️"} · {c.specialty}
                </option>
              ))}
              {filteredCoaches.length === 0 && (
                <option value="" disabled>No hay {coachLabel.toLowerCase()}es disponibles para este tipo</option>
              )}
            </select>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

function ActivityRow({ activity }: { activity: Activity }) {
  const full = activity.enrolled >= activity.capacity
  const attendancePct = activity.present > 0 ? Math.round((activity.present / activity.enrolled) * 100) : 0

  return (
    <div className="flex items-stretch gap-4 rounded-xl border border-border bg-card p-4">
      <div className="flex w-32 shrink-0 flex-col items-center justify-center border-r border-border pr-4">
        <span className="text-xs text-muted-foreground">{activity.date}</span>
        <span className="text-lg font-bold text-foreground">{activity.time}</span>
        <span className="text-xs text-muted-foreground">a {activity.endTime}</span>
      </div>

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

      <div className="flex w-32 shrink-0 flex-col items-end justify-center gap-2 border-l border-border pl-4">
        {activity.status === "finalizada" ? (
          <div className="text-right">
            <p className="text-sm font-bold text-foreground">
              {activity.present}/{activity.enrolled}
            </p>
            <p className="text-[11px] text-muted-foreground">Asistencia {attendancePct}%</p>
          </div>
        ) : activity.status === "en-curso" ? (
          <Link href={`/managment/actividades/${activity.id}/asistencia`} className="w-full">
            <Button size="sm" className="w-full gap-1.5 rounded-lg">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Asistencia
            </Button>
          </Link>
        ) : (
          <Button size="sm" variant="outline" className="w-full rounded-lg bg-transparent">
            Gestionar
          </Button>
        )}
      </div>
    </div>
  )
}
