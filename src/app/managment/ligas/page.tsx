"use client"

import { useState } from "react"
import { standings, fixtures, type Tournament } from "@/lib/utils/data"
import { useCompetencias, useCreateCompetencia, useInscribirEquipo, useEliminarEquipo } from "@/features/competencias/hooks/useCompetenciasQueries"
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
  Plus, Trophy, Calendar, Users, Target,
  Pencil, CheckCircle2, X, Save, Trash2,
  ArrowUpDown, UserPlus, UserCheck,
} from "lucide-react"
import { TipoCompetencia, Categoria, EstadoCompetencia } from "@/types"
import type { Fixture } from "@/types"

const LIGA_STATUS_STYLES: Record<string, string> = {
  EN_CURSO: "bg-primary/10 text-primary",
  PENDIENTE: "bg-chart-3/10 text-chart-3",
  FINALIZADO: "bg-secondary text-muted-foreground",
}

const STATUS_LABELS: Record<string, string> = {
  EN_CURSO: "En curso",
  PENDIENTE: "Inscripción",
  FINALIZADO: "Finalizado",
}

export default function Page() {
  const { data: competencias } = useCompetencias()
  const createCompetencia = useCreateCompetencia()
  const ligas = (competencias ?? []).filter((c) => c.tipo === TipoCompetencia.Liga)
  const [selectedId, setSelectedId] = useState("")
  const [standingsList, setStandingsList] = useState(standings)
  const [fixturesList, setFixturesList] = useState(fixtures)
  const [createOpen, setCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState({ name: "", category: "", teams: 8, rounds: 14, reglamento: "" })
  const [editFixture, setEditFixture] = useState<Fixture | null>(null)
  const [scoreHome, setScoreHome] = useState("")
  const [scoreAway, setScoreAway] = useState("")

  const inscribirEquipo = useInscribirEquipo()
  const eliminarEquipo = useEliminarEquipo()
  const { data: allEquipos } = useEquipos()
  const [equiposOpen, setEquiposOpen] = useState(false)
  const [selectedEquipoIds, setSelectedEquipoIds] = useState<string[]>([])

  const active = ligas.find((t) => t.id === selectedId) ?? ligas[0]

  const handleCreate = () => {
    const cat = createForm.category === "Femenino" ? Categoria.Femenino : Categoria.Masculino
    createCompetencia.mutate({
      nombre: createForm.name,
      tipo: TipoCompetencia.Liga,
      categoria: cat,
      cantidadEquipos: createForm.teams,
      duracionPartidos: createForm.rounds,
      reglamento: createForm.reglamento,
      rondasTotales: createForm.rounds,
      estado: EstadoCompetencia.Pendiente,
    })
    setCreateOpen(false)
    setCreateForm({ name: "", category: "", teams: 8, rounds: 14, reglamento: "" })
  }

  const openEdit = (f: Fixture) => {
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

  const saveResult = () => {
    if (!editFixture) return
    setFixturesList((prev) => prev.map((f) => f.id === editFixture.id ? { ...f, score: `${scoreHome} - ${scoreAway}`, status: "Jugado" as const } : f))
    setEditFixture(null)
    toast.success("Resultado guardado")
  }

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="COMPETENCIAS"
        title="Ligas"
        actions={
          <Button className="gap-2 rounded-full" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Nueva Liga
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ligas.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedId(l.id)}
              className={cn(
                "group relative rounded-xl border bg-card p-5 text-left transition-colors",
                selectedId === l.id ? "border-2 border-primary" : "border-border hover:border-primary/40",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground">{l.nombre}</h3>
                <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", LIGA_STATUS_STYLES[l.estado] ?? "")}>
                  {STATUS_LABELS[l.estado] ?? l.estado}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{l.categoria}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{l.cantidadEquipos} equipos</span>
                <span className="font-medium text-foreground">
                  {l.estado === EstadoCompetencia.Pendiente ? "Por comenzar" : l.estado === EstadoCompetencia.EnCurso ? "En curso" : "Finalizado"}
                </span>
              </div>
            </button>
          ))}
        </div>

        {active && (
          <div className="mb-4 flex items-center gap-2">
            <Button size="sm" variant="outline" className="gap-2" onClick={() => { setSelectedEquipoIds([]); setEquiposOpen(true) }}>
              <UserPlus className="h-4 w-4" /> Gestionar Equipos
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Standings */}
          <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Trophy className="h-5 w-5 text-primary" />
              <h3 className="font-bold text-foreground">Tabla de posiciones · {active?.nombre}</h3>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Equipo</th>
                  <th className="px-3 py-3 text-center font-semibold"><ArrowUpDown className="inline h-3 w-3" /> PJ</th>
                  <th className="px-3 py-3 text-center font-semibold">G</th>
                  <th className="px-3 py-3 text-center font-semibold">E</th>
                  <th className="px-3 py-3 text-center font-semibold">P</th>
                  <th className="px-3 py-3 text-center font-semibold">DG</th>
                  <th className="px-4 py-3 text-center font-semibold">Pts</th>
                </tr>
              </thead>
              <tbody>
                {standingsList.map((team, i) => (
                  <tr key={team.id} className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
                    <td className="px-4 py-3">
                      <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold", i < 3 ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground")}>
                        {i + 1}
                      </span>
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
                ))}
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
              {fixturesList.map((f) => (
                <li key={f.id}>
                  <button onClick={() => openEdit(f)} className="flex w-full items-center gap-3 border-b border-border px-5 py-3.5 text-left transition-colors hover:bg-secondary/40 last:border-0">
                    <div className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                      f.status === "Jugado" ? "bg-muted text-muted-foreground" : "bg-chart-2/10 text-chart-2",
                    )}>
                      {f.status === "Jugado" ? <span>{f.score?.split(" - ")[0]}</span> : <Pencil className="h-3.5 w-3.5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-foreground">{f.home}</span>
                        <span className="shrink-0 text-xs font-bold text-muted-foreground">{f.score ?? "vs"}</span>
                        <span className="truncate text-right text-sm font-semibold text-foreground">{f.away}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{f.date} · {f.time}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Create league dialog */}
      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} title="Nueva Liga" description="Creá una nueva liga con sistema de todos contra todos"
        footer={<Button className="w-full gap-2" onClick={handleCreate} disabled={!createForm.name}><Save className="h-4 w-4" /> Crear Liga</Button>}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="lname">Nombre de la liga</Label>
            <Input id="lname" placeholder="Ej: Liga Femenina 2026" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="lcat">Categoría</Label>
            <Input id="lcat" placeholder="Ej: Fútbol 5 · Femenino" value={createForm.category} onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="lteams">Equipos</Label>
              <Input id="lteams" type="number" value={createForm.teams} onChange={(e) => setCreateForm({ ...createForm, teams: Number(e.target.value) })} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="lrounds">Fechas</Label>
              <Input id="lrounds" type="number" value={createForm.rounds} onChange={(e) => setCreateForm({ ...createForm, rounds: Number(e.target.value) })} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="lreglamento">Reglamento</Label>
            <textarea
              id="lreglamento"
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
        description={active ? `${active.nombre}` : ""}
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

      {/* Edit result sheet */}
      <Sheet open={editFixture !== null} onClose={() => setEditFixture(null)} title="Editar resultado"
        description={editFixture ? `${editFixture.home} vs ${editFixture.away}` : undefined}
        footer={<div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => setEditFixture(null)}><X className="h-4 w-4" /> Cancelar</Button>
          <Button className="flex-1 gap-2" onClick={saveResult}><CheckCircle2 className="h-4 w-4" /> Guardar</Button>
        </div>}>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-6 py-4">
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">{editFixture?.home.charAt(0) ?? "?"}</div>
              <p className="text-sm font-bold text-foreground text-center">{editFixture?.home}</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground">Resultado</span>
              <div className="flex items-center gap-2">
                <Input type="number" className="w-16 text-center text-lg font-bold" value={scoreHome} onChange={(e) => setScoreHome(e.target.value)} />
                <span className="text-lg font-bold text-muted-foreground">-</span>
                <Input type="number" className="w-16 text-center text-lg font-bold" value={scoreAway} onChange={(e) => setScoreAway(e.target.value)} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chart-2/10 text-lg font-bold text-chart-2">{editFixture?.away.charAt(0) ?? "?"}</div>
              <p className="text-sm font-bold text-foreground text-center">{editFixture?.away}</p>
            </div>
          </div>
          <div className="flex justify-center gap-3">
            {(["Programado", "En vivo", "Jugado"] as const).map((s) => (
              <button key={s} onClick={() => editFixture && setFixturesList((prev) => prev.map((f) => f.id === editFixture.id ? { ...f, status: s } : f))}
                className={cn("rounded-full px-3 py-1 text-xs font-bold transition-colors", editFixture?.status === s ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground")}>
                {s === "Jugado" ? "Finalizado" : s}
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </div>
  )
}
