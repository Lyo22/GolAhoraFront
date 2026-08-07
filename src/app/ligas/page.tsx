"use client"

import { useState, useMemo } from "react"
import { tournaments as allTournaments, ligaStandings, ligaFixtures, type Fixture } from "@/lib/utils/data"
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
  Info,
  CheckCircle2,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Minus,
  Zap,
} from "lucide-react"

const STATUS_BADGE: Record<string, string> = {
  Programado: "bg-chart-2/10 text-chart-2",
  Jugado: "bg-muted text-muted-foreground",
  "En vivo": "bg-destructive/10 text-destructive",
}
const STATUS_LABEL: Record<string, string> = {
  Programado: "Programado",
  Jugado: "Finalizado",
  "En vivo": "En vivo",
}

export default function LigasPage() {
  const leagues = useMemo(() => allTournaments.filter((t) => t.name.toLowerCase().includes("liga")), [])
  const [selectedId, setSelectedId] = useState(leagues[0]?.id ?? "")
  const [tab, setTab] = useState<"standings" | "fixtures" | "info">("standings")
  const [selectedFixture, setSelectedFixture] = useState<Fixture | null>(null)

  const active = leagues.find((l) => l.id === selectedId) ?? leagues[0]
  const standings = ligaStandings[selectedId] ?? []
  const fixtures = ligaFixtures[selectedId] ?? []

  const sortedStandings = useMemo(() => {
    return [...standings].sort(
      (a, b) => b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst),
    )
  }, [standings])

  const posiciones = useMemo(() => {
    return sortedStandings.map((team, i) => {
      const prev = sortedStandings.findIndex((t) => t.id === team.id)
      let trend: "up" | "down" | "same" = "same"
      if (i < prev) trend = "up"
      else if (i > prev) trend = "down"
      return { ...team, position: i + 1, trend }
    })
  }, [sortedStandings])

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Hero header */}
      <header className="relative overflow-hidden border-b border-border bg-gradient-to-br from-card via-card to-chart-2/5">
        <div className="absolute right-0 top-0 h-32 w-32 -translate-x-16 -translate-y-16 rounded-full bg-chart-2/5 blur-3xl" />
        <div className="relative px-6 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-chart-2 to-chart-2/60 shadow-lg shadow-chart-2/20">
                <Medal className="h-7 w-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-black text-foreground">{active?.name ?? "Ligas"}</h1>
                  <span className={cn(
                    "rounded-full px-3 py-0.5 text-xs font-bold",
                    active?.status === "Activo" ? "bg-primary/10 text-primary" :
                    active?.status === "Inscripción" ? "bg-chart-3/10 text-chart-3" : "bg-secondary text-muted-foreground"
                  )}>
                    {active?.status}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{active?.category}</p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <div className="mt-5 flex flex-wrap gap-6">
            <QuickStat icon={Users} label="Equipos" value={active?.teams} />
            <QuickStat icon={Calendar} label="Fechas" value={`${active?.currentRound}/${active?.rounds}`} />
            <QuickStat icon={TrendingUp} label="Jugados" value={`${standings.reduce((s, t) => s + t.played, 0)} partidos`} />
          </div>
        </div>
      </header>

      {/* League selector + tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-6 py-3">
        <div className="flex flex-wrap gap-1.5">
          {leagues.map((l) => (
            <button
              key={l.id}
              onClick={() => { setSelectedId(l.id); setTab("standings") }}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                selectedId === l.id
                  ? "bg-chart-2 text-white shadow-sm"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
              )}
            >
              {l.name}
            </button>
          ))}
        </div>

        <div className="flex gap-1 rounded-lg bg-secondary p-0.5">
          {[
            { key: "standings" as const, label: "Posiciones", icon: TrendingUp },
            { key: "fixtures" as const, label: "Calendario", icon: Calendar },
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
        {tab === "standings" && (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Tabla de posiciones</h2>
            </div>

            {posiciones.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-muted-foreground">
                <Trophy className="h-10 w-10" />
                <p className="mt-3 text-sm font-medium">Sin datos</p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="w-12 px-4 py-3 font-semibold">#</th>
                      <th className="px-4 py-3 font-semibold">Equipo</th>
                      <th className="px-3 py-3 text-center font-semibold">PJ</th>
                      <th className="px-3 py-3 text-center font-semibold">G</th>
                      <th className="px-3 py-3 text-center font-semibold">E</th>
                      <th className="px-3 py-3 text-center font-semibold">P</th>
                      <th className="px-3 py-3 text-center font-semibold">GF</th>
                      <th className="px-3 py-3 text-center font-semibold">GC</th>
                      <th className="hidden px-3 text-center font-semibold sm:table-cell">DG</th>
                      <th className="px-4 py-3 text-center font-semibold">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posiciones.map((team, i) => {
                      const rankStyle = i === 0
                        ? "bg-amber-50 dark:bg-amber-950/20"
                        : i <= 2
                          ? "bg-gray-50 dark:bg-gray-800/20"
                          : ""
                      return (
                        <tr key={team.id} className={cn("border-b border-border transition-colors hover:bg-secondary/40 last:border-0", rankStyle)}>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-1.5">
                              <span className={cn(
                                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                                i === 0 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400" :
                                i === 1 ? "bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-400" :
                                i === 2 ? "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400" :
                                "bg-secondary text-muted-foreground"
                              )}>
                                {team.position}
                              </span>
                              {team.trend === "up" && <ArrowUp className="h-3 w-3 text-chart-2" />}
                              {team.trend === "down" && <ArrowDown className="h-3 w-3 text-destructive" />}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-foreground">{team.name}</td>
                          <td className="px-3 py-3.5 text-center text-muted-foreground">{team.played}</td>
                          <td className="px-3 py-3.5 text-center text-muted-foreground">{team.won}</td>
                          <td className="px-3 py-3.5 text-center text-muted-foreground">{team.drawn}</td>
                          <td className="px-3 py-3.5 text-center text-muted-foreground">{team.lost}</td>
                          <td className="px-3 py-3.5 text-center font-medium text-foreground">{team.goalsFor}</td>
                          <td className="px-3 py-3.5 text-center text-muted-foreground">{team.goalsAgainst}</td>
                          <td className="hidden px-3 text-center sm:table-cell">
                            <span className={cn(
                              "font-medium",
                              team.goalsFor - team.goalsAgainst > 0 ? "text-chart-2" :
                              team.goalsFor - team.goalsAgainst < 0 ? "text-destructive" : ""
                            )}>
                              {team.goalsFor - team.goalsAgainst > 0 ? "+" : ""}{team.goalsFor - team.goalsAgainst}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="inline-flex h-7 min-w-[2rem] items-center justify-center rounded-md bg-primary/10 px-2 text-sm font-black text-primary">
                              {team.points}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "fixtures" && (
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Calendario de la liga</h2>
            </div>

            {fixtures.length === 0 ? (
              <div className="flex flex-col items-center py-16 text-muted-foreground">
                <Swords className="h-10 w-10" />
                <p className="mt-3 text-sm font-medium">No hay partidos programados</p>
              </div>
            ) : (
              <div className="relative ml-4 flex flex-col gap-0 border-l-2 border-border">
                {fixtures.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFixture(f)}
                    className="group relative flex items-stretch gap-5 pl-8 pb-8 last:pb-0 text-left transition-opacity hover:opacity-80"
                  >
                    <div className={cn(
                      "absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full border-2",
                      f.status === "Jugado"
                        ? "border-chart-2 bg-chart-2"
                        : f.status === "En vivo"
                          ? "border-destructive bg-destructive"
                          : "border-border bg-card group-hover:border-chart-2"
                    )}>
                      {f.status === "Jugado" && <CheckCircle2 className="h-3 w-3 text-white" />}
                      {f.status === "En vivo" && (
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
                        <span className={cn("ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold", STATUS_BADGE[f.status])}>
                          {STATUS_LABEL[f.status]}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex flex-1 items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-chart-2/10 text-xs font-bold text-chart-2">
                            {f.home.charAt(0)}
                          </div>
                          <span className="font-semibold text-foreground">{f.home}</span>
                        </div>
                        <span className={cn(
                          "shrink-0 rounded-md px-3 py-1 text-sm font-black tabular-nums",
                          f.status === "Jugado" ? "bg-secondary text-foreground" : "bg-secondary/50 text-muted-foreground"
                        )}>
                          {f.status === "Jugado" ? f.score : "vs"}
                        </span>
                        <div className="flex flex-1 items-center justify-end gap-3">
                          <span className="font-semibold text-foreground">{f.away}</span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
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
        )}

        {tab === "info" && (
          <div className="p-6 max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Info className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Información de la liga</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <InfoCard label="Nombre" value={active?.name ?? "—"} icon={Medal} />
              <InfoCard label="Categoría" value={active?.category ?? "—"} icon={Trophy} />
              <InfoCard label="Equipos" value={active?.teams?.toString() ?? "—"} icon={Users} />
              <InfoCard label="Fechas" value={`${active?.currentRound ?? 0} de ${active?.rounds ?? 0}`} icon={Calendar} />
              <InfoCard label="Estado" value={active?.status ?? "—"} icon={Zap} />
              <InfoCard label="Partidos jugados" value={standings.reduce((s, t) => s + t.played, 0).toString()} icon={Swords} />
            </div>

            {active?.reglas && (
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Reglas</span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">{active.reglas}</p>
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
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", STATUS_BADGE[selectedFixture.status])}>
                  {STATUS_LABEL[selectedFixture.status]}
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
