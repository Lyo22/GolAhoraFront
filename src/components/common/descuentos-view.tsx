"use client"

import { useState, useMemo } from "react"
import { useDescuentos, useCreateDescuento, useUpdateDescuento, useCancelarDescuento } from "@/features/descuentos/hooks/useDescuentosQueries"
import type { Descuento } from "@/types"
import { Dialog } from "@/components/ui/dialog"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { Plus, Search, Pencil, XCircle, Percent, Save, Tag, Ban } from "lucide-react"

export function DescuentosView() {
  const { data: descuentos, isLoading } = useDescuentos()
  const createDescuento = useCreateDescuento()
  const updateDescuento = useUpdateDescuento()
  const cancelDescuento = useCancelarDescuento()

  const [search, setSearch] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Descuento | null>(null)
  const [form, setForm] = useState({ codigo: "", porcentaje: "", descripcion: "" })

  const filtered = useMemo(() => {
    if (!descuentos) return []
    if (!search) return descuentos
    const q = search.toLowerCase()
    return descuentos.filter(
      (d) => (d.codigo ?? "").toLowerCase().includes(q) || d.descripcion?.toLowerCase().includes(q),
    )
  }, [descuentos, search])

  const vigentes = descuentos?.filter((d) => d.vigente).length ?? 0
  const cancelados = descuentos?.filter((d) => !d.vigente).length ?? 0

  const openCreate = () => {
    setEditing(null)
    setForm({ codigo: "", porcentaje: "", descripcion: "" })
    setDialogOpen(true)
  }

  const openEdit = (d: Descuento) => {
    setEditing(d)
    setForm({ codigo: d.codigo ?? "", porcentaje: String(d.porcentaje), descripcion: d.descripcion ?? "" })
    setDialogOpen(true)
  }

  const handleSave = () => {
    const payload = {
      codigo: form.codigo.toUpperCase(),
      porcentaje: Number(form.porcentaje),
      descripcion: form.descripcion || undefined,
    }
    if (editing) {
      updateDescuento.mutate({ id: editing.id, data: payload })
    } else {
      createDescuento.mutate(payload)
    }
    setDialogOpen(false)
  }

  const handleCancel = (d: Descuento) => {
    if (confirm(`¿Cancelar el descuento "${d.codigo}"?`)) {
      cancelDescuento.mutate(d.id)
    }
  }

  const isPending = createDescuento.isPending || updateDescuento.isPending
  const isValid = form.codigo.trim() && Number(form.porcentaje) > 0 && Number(form.porcentaje) <= 100

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="GESTIÓN DE DESCUENTOS"
        title="Descuentos"
        onSearch={setSearch}
        actions={
          <Button className="gap-2 rounded-full" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Nuevo Descuento
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total" value={String(descuentos?.length ?? 0)} icon={Tag} accent="primary" />
          <StatCard label="Vigentes" value={String(vigentes)} icon={Percent} accent="chart2" />
          <StatCard label="Cancelados" value={String(cancelados)} icon={Ban} accent="destructive" />
        </div>

        {isLoading ? (
          <div className="flex w-full justify-center py-16">
            <span className="text-sm text-muted-foreground">Cargando descuentos...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex w-full justify-center py-16">
            <span className="font-semibold text-foreground/50">
              {search ? "Sin resultados" : "No hay descuentos registrados"}
            </span>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-semibold">Código</th>
                  <th className="px-5 py-3 font-semibold">Descuento</th>
                  <th className="px-5 py-3 font-semibold">Descripción</th>
                  <th className="px-5 py-3 font-semibold">Estado</th>
                  <th className="px-5 py-3 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
                    <td className="px-5 py-4">
                      <span className="font-mono font-bold text-foreground">{d.codigo}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-semibold text-foreground">{d.porcentaje}% OFF</span>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{d.descripcion || "—"}</td>
                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
                          d.vigente
                            ? "bg-chart-2/10 text-chart-2"
                            : "bg-destructive/10 text-destructive",
                        )}
                      >
                        {d.vigente ? "Vigente" : "Cancelado"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(d)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        {d.vigente && (
                          <button
                            type="button"
                            onClick={() => handleCancel(d)}
                            className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={editing ? "Editar Descuento" : "Nuevo Descuento"}
        description={editing ? "Modificá los datos del descuento" : "Completá los datos para crear un nuevo código de descuento"}
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setDialogOpen(false)}>
              Cancelar
            </Button>
            <Button className="flex-1 gap-2" onClick={handleSave} disabled={!isValid || isPending}>
              <Save className="h-4 w-4" />
              {editing ? "Guardar Cambios" : "Crear Descuento"}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="d-codigo">Código</Label>
            <div className="relative">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="d-codigo"
                className="pl-9 uppercase"
                placeholder="Ej: VERANO30"
                value={form.codigo}
                onChange={(e) => setForm({ ...form, codigo: e.target.value.toUpperCase() })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="d-porcentaje">Porcentaje de descuento</Label>
            <div className="relative">
              <Percent className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="d-porcentaje"
                type="number"
                min={1}
                max={100}
                className="pl-9"
                placeholder="Ej: 30"
                value={form.porcentaje}
                onChange={(e) => setForm({ ...form, porcentaje: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="d-descripcion">Descripción (opcional)</Label>
            <Input
              id="d-descripcion"
              placeholder="Ej: Descuento por temporada"
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  )
}

function StatCard({ label, value, icon: Icon, accent }: { label: string; value: string; icon: typeof Percent; accent: string }) {
  const map: Record<string, string> = {
    primary: "text-primary",
    "chart-2": "text-chart-2",
    destructive: "text-destructive",
  }
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={cn("mt-2 text-3xl font-bold", map[accent])}>{value}</p>
    </div>
  )
}
