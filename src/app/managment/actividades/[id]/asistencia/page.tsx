"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { activities, activityStudents, type Activity, type ActivityStudent } from "@/lib/utils/data"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import {
  Check,
  X,
  Search,
  ArrowLeft,
  Save,
  Users,
  GraduationCap,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react"

export default function AsistenciaPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [students, setStudents] = useState<ActivityStudent[]>(() => {
    const stored = typeof window !== "undefined" ? sessionStorage.getItem(`asistencia_${id}`) : null
    return stored ? JSON.parse(stored) : (activityStudents[id] ?? [])
  })

  const activity = useMemo(() => activities.find((a) => a.id === id), [id])

  const filtered = useMemo(
    () => students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase())),
    [students, search],
  )

  const presentCount = students.filter((s) => s.present).length
  const absentCount = students.length - presentCount

  const toggleStudent = (studentId: string) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, present: !s.present } : s)))
  }

  const markAll = (present: boolean) => {
    setStudents((prev) => prev.map((s) => ({ ...s, present })))
  }

  const handleSave = () => {
    sessionStorage.setItem(`asistencia_${id}`, JSON.stringify(students))
    toast.success("Asistencia guardada correctamente")
    router.back()
  }

  if (!activity) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <p className="text-muted-foreground">Actividad no encontrada</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          Volver
        </Button>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="ASISTENCIA"
        title={activity.title}
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-1.5 rounded-full" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Info card */}
        <div className="mb-6 flex flex-wrap items-center gap-6 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {activity.date} · {activity.time} - {activity.endTime}
              </p>
              <p className="text-sm font-semibold text-foreground">{activity.coach}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {activity.certified ? (
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
            )}
            {activity.certified ? "Certificado" : "Sin validar"}
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
            {activity.type}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            {activity.field}
          </span>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{students.length}</p>
            <p className="text-xs text-muted-foreground">Inscriptos</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-chart-2">{presentCount}</p>
            <p className="text-xs text-muted-foreground">Presentes</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-destructive">{absentCount}</p>
            <p className="text-xs text-muted-foreground">Ausentes</p>
          </div>
        </div>

        {/* Search & actions */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar alumno..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => markAll(true)}>
              <Check className="h-3.5 w-3.5" />
              Marcar todos
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => markAll(false)}>
              <X className="h-3.5 w-3.5" />
              Desmarcar todos
            </Button>
          </div>
        </div>

        {/* Student list */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-border bg-card py-12">
            <Users className="h-8 w-8 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              {search ? "No hay alumnos que coincidan con la búsqueda" : "No hay alumnos inscriptos"}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((s) => (
              <button
                key={s.id}
                onClick={() => toggleStudent(s.id)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all",
                  s.present
                    ? "border-chart-2/30 bg-chart-2/5"
                    : "border-border bg-card hover:bg-secondary/40",
                )}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                    s.present
                      ? "bg-chart-2 text-white"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  {s.name.charAt(0)}
                </div>
                <span className="flex-1 text-sm font-semibold text-foreground">{s.name}</span>
                {s.present ? (
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-chart-2">
                    <Check className="h-4 w-4" />
                    Presente
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-destructive">
                    <X className="h-4 w-4" />
                    Ausente
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div className="sticky bottom-0 -mx-8 mt-6 border-t border-border bg-card px-8 py-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {presentCount} de {students.length} alumnos presentes
            </p>
            <Button className="gap-2 rounded-full px-8" onClick={handleSave}>
              <Save className="h-4 w-4" />
              Guardar asistencia
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
