"use client"

import { useState } from "react"
import { standings as initialStandings, fixtures as initialFixtures } from "@/lib/utils/data"
import { useCompetencias, useCreateCompetencia, useDeleteCompetencia, useInscribirEquipo } from "@/features/competencias/hooks/useCompetenciasQueries"
import { useEquipos } from "@/features/equipos/hooks/useEquiposQueries"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog } from "@/components/ui/dialog"
import { Sheet } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import {
  Plus, Trophy, Calendar, Swords, Users, Target, ChevronRight,
  CheckCircle2, X, Save, Pencil, Trash2, LayoutGrid,
  UserPlus, UserCheck,
} from "lucide-react"
import { TipoCompetencia, Categoria, EstadoCompetencia, type Fixture, type Competencia } from "@/types"


const STATUS_STYLES: Record<EstadoCompetencia, string> = {
  [EstadoCompetencia.EnCurso]: "bg-primary/10 text-primary",
  [EstadoCompetencia.Pendiente]: "bg-chart-3/10 text-chart-3",
  [EstadoCompetencia.Finalizada]: "bg-secondary text-muted-foreground",
}

const STATUS_LABELS: Record<EstadoCompetencia, string> = {
  [EstadoCompetencia.EnCurso]: "En curso",
  [EstadoCompetencia.Pendiente]: "Inscripción",
  [EstadoCompetencia.Finalizada]: "Finalizado",
}

const FIXTURE_STYLES: Record<string, string> = {
  Programado: "bg-chart-2/10 text-chart-2",
  Jugado: "bg-muted text-muted-foreground",
  "En vivo": "bg-destructive/10 text-destructive",
}

/* ─── Generate bracket rows from fixtures ─── */
function buildBracket(fixtures: Fixture[]) {
  const played = fixtures.filter((f) => f.status === "Jugado")
  const maxRounds = Math.ceil(Math.log2(played.length + 1)) || 1
  const rounds: { label: string; matches: Fixture[] }[] = []
  for (let r = 0; r < maxRounds; r++) {
    const from = r * Math.pow(2, maxRounds - r - 1)
    const to = from + Math.pow(2, maxRounds - r - 1)
    const label = r === maxRounds - 1 ? "Final" : r === maxRounds - 2 ? "Semifinal" : `Ronda ${r + 1}`
    rounds.push({ label, matches: played.slice(from, to) })
  }
  if (rounds.length === 0) {
    return [{ label: "Fase de grupos", matches: fixtures }]
  }
  return rounds
}

/* ─── Main component ─── */
export function TournamentsView() {
  const { data: competencias } = useCompetencias()
  const createCompetencia = useCreateCompetencia()
  const deleteCompetencia = useDeleteCompetencia()
  const tournaments = (competencias ?? []).filter((c) => c.tipo === TipoCompetencia.Torneo)
  const [standings, setStandings] = useState(initialStandings)
  const [fixtures, setFixtures] = useState(initialFixtures)
  const [selected, setSelected] = useState("")
  const [view, setView] = useState<"tabla" | "llaves">("tabla")
  const active = tournaments.find((t) => t.id === selected) ?? tournaments[0] ?? null

  const inscribirEquipo = useInscribirEquipo()
  const { data: allEquipos } = useEquipos()
  const [equiposOpen, setEquiposOpen] = useState(false)
  const [selectedEquipoIds, setSelectedEquipoIds] = useState<string[]>([])

  /* Create sheet */
  const [createOpen, setCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState({ name: "", category: "", teams: 8, rounds: 10, tipo: "Liga" as const, reglamento: "" })

  /* Edit fixture result */
  const [editFixture, setEditFixture] = useState<Fixture | null>(null)
  const [scoreHome, setScoreHome] = useState("")
  const [scoreAway, setScoreAway] = useState("")

  const handleCreate = () => {
    const cat = createForm.category === "Femenino" ? Categoria.Femenino : Categoria.Masculino
    createCompetencia.mutate({
      nombre: createForm.name,
      tipo: TipoCompetencia.Torneo,
      categoria: cat,
      cantidadEquipos: createForm.teams,
      duracionPartidos: createForm.rounds,
      rondasTotales: createForm.rounds,
      reglamento: createForm.reglamento,
      estado: EstadoCompetencia.Pendiente,
    })
    setCreateOpen(false)
    setCreateForm({ name: "", category: "", teams: 8, rounds: 10, tipo: "Liga", reglamento: "" })
  }

  const openEditFixture = (f: Fixture) => {
    setEditFixture(f)
    if (f.score) {
      const parts = f.score.split(" - ")
      setScoreHome(parts[0] ?? "")
      setScoreAway(parts[1] ?? "")
    } else {
      setScoreHome("")
      setScoreAway("")
    }
  }

  const saveFixtureResult = () => {
    if (!editFixture) return
    const newScore = `${scoreHome} - ${scoreAway}`
    setFixtures((prev) =>
      prev.map((f) =>
        f.id === editFixture.id
          ? { ...f, score: newScore, status: "Jugado" as const }
          : f,
      ),
    )
    setEditFixture(null)
    toast.success("Resultado guardado")
  }

  const bracket = buildBracket(fixtures)

  return (
    <div className="flex h-full flex-col">
       <Topbar
         eyebrow="COMPETENCIAS"
         title="Torneos"
         actions={
            <Button className="gap-2 rounded-full" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Nueva Liga
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {tournaments.map((t) => (
            <TournamentCard
              key={t.id}
              t={t}
              active={t.id === selected}
              onSelect={() => setSelected(t.id)}
              onDelete={(id) => {
                deleteCompetencia.mutate(id)
                if (selected === id) setSelected(tournaments.find((x) => x.id !== id)?.id ?? "")
              }}
            />
          ))}
        </div>

        {!active && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Trophy className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <h3 className="text-lg font-semibold text-foreground">No hay torneos</h3>
            <p className="mt-1 text-sm text-muted-foreground">Creá un torneo para empezar</p>
          </div>
        )}

        {active && (<>
        <div className="mb-4 flex items-center gap-2">
          <Button size="sm" variant="outline" className="gap-2" onClick={() => { setSelectedEquipoIds([]); setEquiposOpen(true) }}>
            <UserPlus className="h-4 w-4" /> Gestionar Equipos
          </Button>
        </div>
        {/* View toggle */}
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-border bg-background p-1 w-fit">
          <button
            onClick={() => setView("tabla")}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
              view === "tabla" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            Tabla y partidos
          </button>
          <button
            onClick={() => setView("llaves")}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
              view === "llaves" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Swords className="h-4 w-4" />
            Cuadro de llaves
          </button>
        </div>

        {view === "tabla" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Standings */}
            <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                <Trophy className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-foreground">Tabla de posiciones · {active.nombre}</h3>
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
                  {standings.map((team, i) => {
                    const posStyle =
                      i === 0 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                      i === 1 ? "bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400" :
                      i === 2 ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" :
                      "bg-secondary text-muted-foreground"
                    return (
                      <tr key={team.id} className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
                        <td className="px-4 py-3">
                          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold", posStyle)}>{i + 1}</span>
                        </td>
                        <td className="px-4 py-3 font-semibold text-foreground">{team.name}</td>
                        <td className="px-3 py-3 text-center text-muted-foreground">{team.played}</td>
                        <td className="px-3 py-3 text-center text-muted-foreground">{team.won}</td>
                        <td className="px-3 py-3 text-center text-muted-foreground">{team.drawn}</td>
                        <td className="px-3 py-3 text-center text-muted-foreground">{team.lost}</td>
                        <td className="px-3 py-3 text-center text-muted-foreground">
                          <span className={cn(team.goalsFor - team.goalsAgainst > 0 ? "text-primary" : team.goalsFor - team.goalsAgainst < 0 ? "text-destructive" : "")}>
                            {team.goalsFor - team.goalsAgainst > 0 ? "+" : ""}{team.goalsFor - team.goalsAgainst}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-foreground">{team.points}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Fixtures */}
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                <Calendar className="h-5 w-5 text-chart-2" />
                <h3 className="font-bold text-foreground">Partidos</h3>
              </div>
              <ul className="flex flex-col">
                {fixtures.map((f) => (
                  <li key={f.id} className="border-b border-border last:border-0">
                    <button
                      onClick={() => openEditFixture(f)}
                      className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-secondary/40"
                    >
                      <div className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                        f.status === "Jugado" ? "bg-muted text-muted-foreground" :
                        f.status === "En vivo" ? "bg-destructive/10 text-destructive" :
                        "bg-chart-2/10 text-chart-2",
                      )}>
                        {f.status === "Jugado" ? (
                          <span>{f.score?.split(" - ")[0]}</span>
                        ) : f.status === "En vivo" ? (
                          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" /></span>
                        ) : (
                          <Pencil className="h-3.5 w-3.5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-foreground">{f.home}</span>
                          <span className={cn("shrink-0 text-xs font-bold px-1.5", f.status === "Jugado" ? "text-foreground" : "text-muted-foreground")}>
                            {f.status === "Jugado" ? f.score : "vs"}
                          </span>
                          <span className="truncate text-right text-sm font-semibold text-foreground">{f.away}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-muted-foreground">{f.date} · {f.time}</span>
                          <FixtureBadge status={f.status} />
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {view === "llaves" && (
          <div className="rounded-xl border border-border bg-card p-6 overflow-x-auto">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-foreground">
              <Swords className="h-5 w-5 text-primary" />
              Cuadro de enfrentamientos · {active.nombre}
            </h3>
            <BracketView rounds={bracket} />
          </div>
        )}
        </>)}
      </div>

      {/* Create tournament dialog */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Nuevo Torneo / Liga"
        description="Creá una nueva competencia"
        footer={
          <Button className="w-full gap-2" onClick={handleCreate} disabled={!createForm.name}>
            <Save className="h-4 w-4" />
            Crear competencia
          </Button>
        }
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="tname">Nombre del torneo o liga</Label>
            <Input id="tname" placeholder="Ej: Torneo Apertura 2026" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="tcat">Categoría</Label>
            <Input id="tcat" placeholder="Ej: Fútbol 7 · Masculino" value={createForm.category} onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="tteams">Equipos</Label>
              <Input id="tteams" type="number" value={createForm.teams} onChange={(e) => setCreateForm({ ...createForm, teams: Number(e.target.value) })} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="trounds">Fechas / Rondas</Label>
              <Input id="trounds" type="number" value={createForm.rounds} onChange={(e) => setCreateForm({ ...createForm, rounds: Number(e.target.value) })} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="treglamento">Reglamento</Label>
            <textarea
              id="treglamento"
              rows={4}
              placeholder="Ej: Partidos los sábados y domingos. Sistema de puntos: victoria 3 pts, empate 1 pt..."
              className="flex w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              value={createForm.reglamento}
              onChange={(e) => setCreateForm({ ...createForm, reglamento: e.target.value })}
            />
          </div>
        </div>
      </Dialog>

      {/* Equipos dialog */}
      <Dialog open={equiposOpen} onClose={() => setEquiposOpen(false)} title="Gestionar Equipos"
        description={active ? active.nombre : ""}
        width="max-w-md"
        footer={
          <Button className="w-full gap-2" onClick={() => {
            selectedEquipoIds.forEach((idEquipo) => {
              if (active) inscribirEquipo.mutate({ id: active.id, idEquipo })
            })
            setEquiposOpen(false)
            setSelectedEquipoIds([])
          }} disabled={selectedEquipoIds.length === 0 || !active}>
            <UserCheck className="h-4 w-4" /> Inscribir ({selectedEquipoIds.length})
          </Button>
        }>
        <div className="flex max-h-80 flex-col gap-1 overflow-y-auto">
          {!allEquipos || allEquipos.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No hay equipos registrados</p>
          ) : (
            allEquipos.map((eq) => {
              const selected = selectedEquipoIds.includes(eq.id)
              return (
                <button
                  key={eq.id}
                  onClick={() => setSelectedEquipoIds((prev) => selected ? prev.filter((x) => x !== eq.id) : [...prev, eq.id])}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                    selected ? "bg-primary/10 text-primary" : "hover:bg-secondary text-foreground",
                  )}
                >
                  <div className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
                    selected ? "border-primary bg-primary text-white" : "border-muted-foreground",
                  )}>
                    {selected && <UserCheck className="h-3 w-3" />}
                  </div>
                  <span className="font-medium">{eq.nombre}</span>
                  {eq.categoria && <span className="ml-auto text-xs text-muted-foreground">{eq.categoria}</span>}
                </button>
              )
            })
          )}
        </div>
      </Dialog>

      {/* Edit fixture result sheet */}
      <Sheet
        open={editFixture !== null}
        onClose={() => setEditFixture(null)}
        title="Editar resultado"
        description={editFixture ? `${editFixture.home} vs ${editFixture.away}` : undefined}
        footer={
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setEditFixture(null)}>
              <X className="h-4 w-4" /> Cancelar
            </Button>
            <Button className="flex-1 gap-2" onClick={saveFixtureResult}>
              <CheckCircle2 className="h-4 w-4" />
              Guardar resultado
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-6 py-4">
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {editFixture?.home.charAt(0) ?? "?"}
              </div>
              <p className="text-sm font-bold text-foreground text-center">{editFixture?.home}</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground">Resultado</span>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  className="w-16 text-center text-lg font-bold"
                  value={scoreHome}
                  onChange={(e) => setScoreHome(e.target.value)}
                />
                <span className="text-lg font-bold text-muted-foreground">-</span>
                <Input
                  type="number"
                  className="w-16 text-center text-lg font-bold"
                  value={scoreAway}
                  onChange={(e) => setScoreAway(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chart-2/10 text-lg font-bold text-chart-2">
                {editFixture?.away.charAt(0) ?? "?"}
              </div>
              <p className="text-sm font-bold text-foreground text-center">{editFixture?.away}</p>
            </div>
          </div>
          {editFixture && (
            <div className="flex justify-center gap-4 text-sm text-muted-foreground">
              <span>{editFixture.date}</span>
              <span>·</span>
              <span>{editFixture.time}</span>
            </div>
          )}
          <div className="flex justify-center gap-3">
            {(["Programado", "En vivo", "Jugado"] as const).map((s) => (
              <button
                key={s}
                onClick={() => editFixture && setFixtures((prev) => prev.map((f) => f.id === editFixture.id ? { ...f, status: s } : f))}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold transition-colors",
                  editFixture?.status === s ? FIXTURE_STYLES[s] : "bg-secondary text-muted-foreground hover:bg-secondary/70",
                )}
              >
                {s === "Jugado" ? "Finalizado" : s}
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </div>
  )
}

/* ─── Sub-components ─── */

function TournamentCard({ t, active, onSelect, onDelete }: { t: Competencia; active: boolean; onSelect: () => void; onDelete: (id: string) => void }) {
  const catLabel: Record<Categoria, string> = {
    [Categoria.Masculino]: "Masculino",
    [Categoria.Femenino]: "Femenino",
  }
  return (
    <button
      onClick={onSelect}
      className={cn(
        "group relative rounded-xl border bg-card p-5 text-left transition-colors",
        active ? "border-2 border-primary" : "border-border hover:border-primary/40",
      )}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(t.id) }}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-foreground">{t.nombre ?? "Sin nombre"}</h3>
        <StatusBadge status={t.estado} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{catLabel[t.categoria] ?? "—"}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{t.cantidadEquipos} equipos</span>
        <span className="font-medium text-foreground">{STATUS_LABELS[t.estado] ?? "—"}</span>
      </div>
    </button>
  )
}

function StatusBadge({ status }: { status: EstadoCompetencia }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", STATUS_STYLES[status])}>{STATUS_LABELS[status] ?? "—"}</span>
}

function FixtureBadge({ status }: { status: Fixture["status"] }) {
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", FIXTURE_STYLES[status])}>{status}</span>
}

function BracketView({ rounds }: { rounds: { label: string; matches: Fixture[] }[] }) {
  return (
    <div className="flex gap-8 justify-center min-w-max">
      {rounds.map((round, ri) => (
        <div key={ri} className="flex flex-col justify-center gap-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
            {round.label}
          </p>
          <div className="flex flex-col gap-8">
            {round.matches.map((m, mi) => {
              const isWinner = m.status === "Jugado" && m.score
              return (
                <div
                  key={m.id}
                  className={cn(
                    "relative flex w-56 flex-col rounded-lg border bg-card p-3 transition-colors",
                    isWinner ? "border-primary/40" : "border-border",
                  )}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className={cn("font-medium", isWinner ? "text-foreground" : "text-muted-foreground")}>
                      {m.home}
                    </span>
                    {m.score && (
                      <span className="ml-2 text-xs font-bold text-foreground">{m.score.split(" - ")[0]}</span>
                    )}
                  </div>
                  <div className="my-1 border-t border-border" />
                  <div className="flex items-center justify-between text-sm">
                    <span className={cn("font-medium", isWinner ? "text-foreground" : "text-muted-foreground")}>
                      {m.away}
                    </span>
                    {m.score && (
                      <span className="ml-2 text-xs font-bold text-foreground">{m.score.split(" - ")[1]}</span>
                    )}
                  </div>
                  {m.status === "En vivo" && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                      <span className="relative inline-flex h-4 w-4 rounded-full bg-destructive" />
                    </span>
                  )}

                  {/* Connector lines */}
                  {ri < rounds.length - 1 && mi % 2 === 0 && (
                    <div className="absolute -right-8 top-1/2 h-px w-8 bg-border" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
