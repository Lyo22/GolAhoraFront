"use client"

import { useState } from "react"
import { standings, fixtures, tournaments, type Tournament } from "@/lib/utils/data"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, Trophy, Calendar } from "lucide-react"

export function TournamentsView() {
  const [selected, setSelected] = useState(tournaments[0].id)
  const active = tournaments.find((t) => t.id === selected) ?? tournaments[0]

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="COMPETENCIAS"
        title="Torneos y Ligas"
        actions={
          <Button className="gap-2 rounded-full">
            <Plus className="h-4 w-4" />
            Nuevo Torneo
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Tournament selector cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {tournaments.map((t) => (
            <TournamentCard key={t.id} t={t} active={t.id === selected} onSelect={() => setSelected(t.id)} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Standings */}
          <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Trophy className="h-5 w-5 text-primary" />
              <h3 className="font-bold text-foreground">Tabla de posiciones · {active.name}</h3>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Equipo</th>
                  <th className="px-3 py-3 text-center font-semibold">PJ</th>
                  <th className="px-3 py-3 text-center font-semibold">G</th>
                  <th className="px-3 py-3 text-center font-semibold">E</th>
                  <th className="px-3 py-3 text-center font-semibold">P</th>
                  <th className="px-3 py-3 text-center font-semibold">DG</th>
                  <th className="px-4 py-3 text-center font-semibold">Pts</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, i) => (
                  <tr key={team.id} className="border-b border-border last:border-0 hover:bg-secondary/40">
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                          i < 2 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        {i + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-foreground">{team.name}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{team.played}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{team.won}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{team.drawn}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">{team.lost}</td>
                    <td className="px-3 py-3 text-center text-muted-foreground">
                      {team.goalsFor - team.goalsAgainst > 0 ? "+" : ""}
                      {team.goalsFor - team.goalsAgainst}
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-foreground">{team.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Fixtures */}
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Calendar className="h-5 w-5 text-chart-2" />
              <h3 className="font-bold text-foreground">Próximos partidos</h3>
            </div>
            <ul className="flex flex-col">
              {fixtures.map((f) => (
                <li key={f.id} className="border-b border-border px-5 py-4 last:border-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {f.date} · {f.time}
                    </span>
                    <FixtureBadge status={f.status} />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">{f.home}</span>
                    <span className="shrink-0 text-sm font-bold text-muted-foreground">{f.score ?? "vs"}</span>
                    <span className="text-right text-sm font-semibold text-foreground">{f.away}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function TournamentCard({ t, active, onSelect }: { t: Tournament; active: boolean; onSelect: () => void }) {
  const pct = t.rounds > 0 ? Math.round((t.currentRound / t.rounds) * 100) : 0
  return (
    <button
      onClick={onSelect}
      className={cn(
        "rounded-xl border bg-card p-5 text-left transition-colors",
        active ? "border-2 border-primary" : "border-border hover:border-primary/40",
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-foreground">{t.name}</h3>
        <StatusBadge status={t.status} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{t.category}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{t.teams} equipos</span>
        <span className="font-medium text-foreground">
          {t.status === "Inscripción" ? "Por comenzar" : `Fecha ${t.currentRound}/${t.rounds}`}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </button>
  )
}

function StatusBadge({ status }: { status: Tournament["status"] }) {
  const styles: Record<string, string> = {
    Activo: "bg-primary/10 text-primary",
    Inscripción: "bg-chart-3/10 text-chart-3",
    Finalizado: "bg-secondary text-muted-foreground",
  }
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", styles[status])}>{status}</span>
}

function FixtureBadge({ status }: { status: "Programado" | "Jugado" | "En vivo" }) {
  const styles: Record<string, string> = {
    Programado: "bg-chart-2/10 text-chart-2",
    Jugado: "bg-secondary text-muted-foreground",
    "En vivo": "bg-destructive/10 text-destructive",
  }
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", styles[status])}>{status}</span>
}
