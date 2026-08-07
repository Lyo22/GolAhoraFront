"use client"

import { useState, useMemo } from "react"
import { TipoCompetencia, EstadoPartido, EstadoCompetencia, Categoria } from "@/types"
import { useCompetencias, useFixture } from "@/features/competencias/hooks/useCompetenciasQueries"
import { Dialog } from "@/components/ui/dialog"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { cn } from "@/lib/utils"
import {
  Trophy,
  Calendar,
  Users,
  Clock,
  Swords,
  Medal,
  ChevronRight,
  FileText,
  Layers,
  Network,
  Info,
  CheckCircle2,
  CircleDot,
  Zap,
  Loader2,
} from "lucide-react"
import type { Partido } from "@/types"

const ROUND_NAMES = ["Final", "Semifinal", "Cuartos", "Octavos", "Ronda 1", "Ronda 2", "Ronda 3"]
const FIXTURE_STATUS_BADGE: Record<string, string> = {
  PROGRAMADO: "bg-chart-2/10 text-chart-2",
  FINALIZADO: "bg-muted text-muted-foreground",
  EN_CURSO: "bg-destructive/10 text-destructive",
  SUSPENDIDO: "bg-destructive/10 text-destructive",
}
const FIXTURE_STATUS_LABEL: Record<string, string> = {
  PROGRAMADO: "Programado",
  FINALIZADO: "Finalizado",
  EN_CURSO: "En vivo",
  SUSPENDIDO: "Suspendido",
}
const COMPETENCIA_STATUS_BADGE: Record<EstadoCompetencia, string> = {
  [EstadoCompetencia.EnCurso]: "bg-primary/10 text-primary",
  [EstadoCompetencia.Pendiente]: "bg-chart-3/10 text-chart-3",
  [EstadoCompetencia.Finalizada]: "bg-secondary text-muted-foreground",
}
const COMPETENCIA_STATUS_LABEL: Record<EstadoCompetencia, string> = {
  [EstadoCompetencia.EnCurso]: "Activo",
  [EstadoCompetencia.Pendiente]: "Inscripción",
  [EstadoCompetencia.Finalizada]: "Finalizado",
}
const CATEGORIA_LABEL: Record<Categoria, string> = {
  [Categoria.Masculino]: "Masculino",
  [Categoria.Femenino]: "Femenino",
}

type DisplayFixture = {
  id: string
  home: string
  away: string
  date: string
  time: string
  score: string | null
  status: string
}

function toDisplayFixture(p: Partido): DisplayFixture {
  const parts = p.fecha ? p.fecha.split("T") : []
  const dateStr = parts[0] ?? "—"
  const timeStr = parts[1]?.slice(0, 5) ?? "—"
  const statusMap: Record<EstadoPartido, string> = {
    [EstadoPartido.Pendiente]: "PROGRAMADO",
    [EstadoPartido.Suspendido]: "SUSPENDIDO",
    [EstadoPartido.Finalizado]: "FINALIZADO",
  }
  return {
    id: p.id,
    home: p.equipoLocal,
    away: p.equipoVisitante,
    date: dateStr,
    time: timeStr,
    score: p.resultado ?? null,
    status: statusMap[p.estado] ?? "PENDIENTE",
  }
}

function buildBracketRounds(fixtures: DisplayFixture[]): { round: string; fixtures: DisplayFixture[] }[] {
  const total = fixtures.length
  if (total === 0) return []
  const roundsCount = Math.max(1, Math.ceil(Math.log2(total + 1)))
  const rounds: { round: string; fixtures: DisplayFixture[] }[] = []
  let remaining = [...fixtures]
  for (let r = 0; r < roundsCount; r++) {
    const name = ROUND_NAMES[roundsCount - 1 - r] ?? `Ronda ${roundsCount - r}`
    const count = Math.max(1, Math.floor(remaining.length / (roundsCount - r || 1)))
    const slice = remaining.splice(0, count)
    rounds.push({ round: name, fixtures: slice })
  }
  return rounds
}

export default function TorneosPage() {
  const { data: competencias, isLoading: loadingCompetencias } = useCompetencias()
  const torneos = useMemo(() => (competencias ?? []).filter((c) => c.tipo === TipoCompetencia.Torneo), [competencias])

  const [selectedId, setSelectedId] = useState("")
  const { data: partidos, isLoading: loadingPartidos } = useFixture(selectedId)
  const fixtureList = useMemo(() => (partidos ?? []).map(toDisplayFixture), [partidos])

  const [tab, setTab] = useState<"bracket" | "fixtures" | "info">("bracket")
  const [selectedFixture, setSelectedFixture] = useState<DisplayFixture | null>(null)

  const active = (selectedId ? torneos.find((t) => t.id === selectedId) : torneos[0]) ?? null
  const bracketRounds = useMemo(() => buildBracketRounds(fixtureList), [fixtureList])

  if (loadingCompetencias) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-border bg-gradient-to-br from-card via-card to-primary/5">
        <div className="absolute right-0 top-0 h-32 w-32 translate-x-16 -translate-y-16 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative px-6 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/20">
                <Trophy className="h-7 w-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-black text-foreground">{active?.nombre ?? "Torneos"}</h1>
                  {active && (
                    <span className={cn(
                      "rounded-full px-3 py-0.5 text-xs font-bold",
                      COMPETENCIA_STATUS_BADGE[active.estado] ?? "bg-secondary text-muted-foreground"
                    )}>
                      {COMPETENCIA_STATUS_LABEL[active.estado] ?? active.estado}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{active?.categoria ? CATEGORIA_LABEL[active.categoria] : "—"}</p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          {active && (
            <div className="mt-5 flex flex-wrap gap-6">
              <QuickStat icon={Users} label="Equipos" value={active.cantidadEquipos} />
              <QuickStat icon={Calendar} label="Duración" value={`${active.duracionPartidos ?? 90} min`} />
              <QuickStat icon={Clock} label="Fixture" value={fixtureList.length > 0 ? `${fixtureList.length} partidos` : "Sin partidos"} />
            </div>
          )}
        </div>
      </header>

      {/* Tournament selector + tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-6 py-3">
        <div className="flex flex-wrap gap-1.5">
          {torneos.map((t) => (
            <button
              key={t.id}
              onClick={() => { setSelectedId(t.id); setTab("bracket") }}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                selectedId === t.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
              )}
            >
              {t.nombre}
            </button>
          ))}
        </div>

        <div className="flex gap-1 rounded-lg bg-secondary p-0.5">
          {[
            { key: "bracket" as const, label: "Llaves", icon: Network },
            { key: "fixtures" as const, label: "Partidos", icon: Swords },
            { key: "info" as const, label: "Info", icon: Info },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all",
                tab === t.key
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {loadingPartidos ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : tab === "bracket" ? (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Network className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Cuadro del torneo</h2>
            </div>

            {bracketRounds.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-muted-foreground">
                <Network className="h-10 w-10" />
                <p className="mt-3 text-sm font-medium">No hay datos del cuadro</p>
              </div>
            ) : (
              <div className="flex gap-8 overflow-x-auto pb-4">
                {bracketRounds.map((round, ri) => (
                  <div key={ri} className="flex shrink-0 flex-col gap-4">
                    <div className="flex h-9 items-center justify-center rounded-lg bg-secondary px-4 text-xs font-bold text-muted-foreground">
                      {round.round}
                    </div>
                    {round.fixtures.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFixture(f)}
                        className="group relative flex w-56 flex-col rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
                      >
                        {ri < bracketRounds.length - 1 && (
                          <div className="absolute -right-4 top-1/2 h-px w-4 bg-border" />
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span className={cn(
                            "truncate text-sm font-semibold",
                            f.status === "FINALIZADO" && f.score && parseInt(f.score.split(" - ")[0]) > parseInt(f.score.split(" - ")[1])
                              ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {f.home}
                          </span>
                          <span className={cn(
                            "shrink-0 text-xs font-bold tabular-nums",
                            f.status === "FINALIZADO" ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {f.status === "FINALIZADO" ? f.score : "—"}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className={cn(
                            "truncate text-sm font-semibold",
                            f.status === "FINALIZADO" && f.score && parseInt(f.score.split(" - ")[1]) > parseInt(f.score.split(" - ")[0])
                              ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {f.away}
                          </span>
                          {f.status === "EN_CURSO" && (
                            <span className="relative flex h-2 w-2 shrink-0">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span>{f.date}</span>
                          <span>·</span>
                          <span>{f.time}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : tab === "fixtures" ? (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Swords className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Calendario de partidos</h2>
            </div>

            {fixtureList.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-muted-foreground">
                <Swords className="h-10 w-10" />
                <p className="mt-3 text-sm font-medium">No hay partidos programados</p>
              </div>
            ) : (
              <div className="relative ml-4 flex flex-col gap-0 border-l-2 border-border">
                {fixtureList.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFixture(f)}
                    className="group relative flex items-stretch gap-5 pl-8 pb-8 last:pb-0 text-left transition-opacity hover:opacity-80"
                  >
                    <div className={cn(
                      "absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full border-2",
                      f.status === "FINALIZADO"
                        ? "border-primary bg-primary"
                        : f.status === "EN_CURSO"
                          ? "border-destructive bg-destructive"
                          : "border-border bg-card group-hover:border-primary"
                    )}>
                      {f.status === "FINALIZADO" && <CheckCircle2 className="h-3 w-3 text-white" />}
                      {f.status === "EN_CURSO" && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-4 transition-shadow group-hover:shadow-md">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {f.date} · {f.time}
                        <span className={cn("ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold", FIXTURE_STATUS_BADGE[f.status])}>
                          {FIXTURE_STATUS_LABEL[f.status]}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex flex-1 items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                            {f.home.charAt(0)}
                          </div>
                          <span className="font-semibold text-foreground">{f.home}</span>
                        </div>
                        <span className={cn(
                          "shrink-0 rounded-md px-3 py-1 text-sm font-black tabular-nums",
                          f.status === "FINALIZADO" ? "bg-secondary text-foreground" : "bg-secondary/50 text-muted-foreground"
                        )}>
                          {f.status === "FINALIZADO" ? f.score : "vs"}
                        </span>
                        <div className="flex flex-1 items-center justify-end gap-3">
                          <span className="font-semibold text-foreground">{f.away}</span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-chart-2/10 text-xs font-bold text-chart-2">
                            {f.away.charAt(0)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="mt-6 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-6 ">
            <div className="flex items-center gap-2 mb-6">
              <Info className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Información del torneo</h2>
            </div>

            {active ? (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <InfoCard label="Nombre" value={active.nombre ?? "—"} icon={Trophy} />
                <InfoCard label="Categoría" value={active.categoria ? CATEGORIA_LABEL[active.categoria] : "—"} icon={Medal} />
                <InfoCard label="Equipos participantes" value={active.cantidadEquipos?.toString() ?? "—"} icon={Users} />
                <InfoCard label="Duración" value={active.duracionPartidos ? `${active.duracionPartidos} min` : "—"} icon={Layers} />
                <InfoCard label="Estado" value={COMPETENCIA_STATUS_LABEL[active.estado] ?? "—"} icon={CircleDot} />
                <InfoCard label="Partidos" value={`${fixtureList.length} registrados`} icon={Zap} />
              </div>
            ) : (
           <div className="flex w-full h-full flex-col justify-center items-center py-16 text-muted-foreground text-center">
               <div className="flex w-full h-full flex-col justify-center items-center py-16 text-muted-foreground text-center">
                <Info className="h-10 w-10" />
                <p className="mt-3 text-sm font-medium">Seleccioná un torneo</p>
              </div>
           </div>
            
            )}
          </div>
        )}
      </div>

      {/* Fixture detail dialog */}
      <Dialog
        open={selectedFixture !== null}
        onClose={() => setSelectedFixture(null)}
        title="Detalle del partido"
        description={selectedFixture ? `${selectedFixture.date} · ${selectedFixture.time}` : undefined}
        width="max-w-sm"
      >
        {selectedFixture && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-center gap-6 py-6">
              <div className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  {selectedFixture.home.charAt(0)}
                </div>
                <p className="text-center text-sm font-bold text-foreground">{selectedFixture.home}</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", FIXTURE_STATUS_BADGE[selectedFixture.status])}>
                  {FIXTURE_STATUS_LABEL[selectedFixture.status]}
                </span>
                <span className="text-3xl font-black text-foreground">
                  {selectedFixture.score?.replace(/\s/g, "") ?? "vs"}
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chart-2/10 text-lg font-bold text-chart-2">
                  {selectedFixture.away.charAt(0)}
                </div>
                <p className="text-center text-sm font-bold text-foreground">{selectedFixture.away}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Fecha</span>
                <p className="mt-1 font-semibold text-foreground">{selectedFixture.date}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Horario</span>
                <p className="mt-1 font-semibold text-foreground">{selectedFixture.time}</p>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}

function QuickStat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value?: string | number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-sm font-bold text-foreground">{value ?? "—"}</p>
      </div>
    </div>
  )
}

function InfoCard({ icon: Icon, label, value }: { icon: typeof Trophy; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-semibold text-foreground">{value}</p>
      </div>
    </div>








  )
}
