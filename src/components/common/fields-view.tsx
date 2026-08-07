"use client"

import { useState, useMemo, useCallback, useRef, type ChangeEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  Plus,
  Wrench,
  CheckCircle2,
  CircleDot,
  Users,
  Layers,
  Unlock,
  Loader2,
  Search,
  RotateCw,
  AlertCircle,
  X,
  DollarSign,
  Eye,
} from "lucide-react"
import {
  useCanchas,
  useUpdateCancha,
  useCreateCancha,
  useTipoCanchas,
} from "@/features/canchas/hooks/useCanchasQueries"
import type { Cancha, TipoCancha } from "@/types"
import { useCanchasStore } from "@/store/canchas-store"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { useCancelReserva, useReserva, useReservaCancha, useReservasCancha, useUpdateReserva } from "@/features/reservas/hooks/useReservasQueries"
import { useRouter } from "next/navigation"
import { id } from "zod/v4/locales"

const STATUS_MAP: Record<number, { label: string; dot: string; badge: string; ring: string }> = {
  1: {
    label: "Disponible",
    dot: "bg-primary",
    badge: "bg-primary/10 text-primary",
    ring: "border-border",
  },
  2: {
    label: "Mantenimiento",
    dot: "bg-chart-3",
    badge: "bg-chart-3/15 text-chart-3",
    ring: "border-chart-3/40",
  },
  3: {
    label: "Ocupada",
    dot: "bg-chart-2",
    badge: "bg-chart-2/10 text-chart-2",
    ring: "border-chart-2/40",
  },
}

function getStatus(estado: number) {
  return STATUS_MAP[estado] ?? { label: "Desconocido", dot: "bg-muted", badge: "bg-muted text-muted-foreground", ring: "border-border" }
}

const STATUS_FILTERS = [
  { value: null, label: "Todas" },
  { value: 1, label: "Disponibles" },
  { value: 3, label: "Ocupadas" },
  { value: 2, label: "Mantenimiento" },
] as const

const createCanchaSchema = z.object({
  numero: z.number().min(1, "Número requerido"),
  tipoCanchaNombre: z.string().min(1, "Nombre del tipo requerido"),

})

type CreateCanchaForm = z.infer<typeof createCanchaSchema>

export function FieldsView() {
  const { data, isLoading, isError, refetch } = useCanchas()

  const { mutate: updateCancha, isPending: isUpdating } = useUpdateCancha()
  const { mutate: cancelarReserva, error} = useCancelReserva()
  const { mutate: createCancha, isPending: isCreating } = useCreateCancha()
  const {
    searchQuery,
    statusFilter,
    createSheetOpen,
    confirmFreeId,
    setSearchQuery,
    setStatusFilter,
    setCreateSheetOpen,
    setConfirmFreeId,
  } = useCanchasStore()

  const [blockId, setBlockId] = useState<string | null>(null)
  const [viewId, setViewId] = useState<string | null>(null)
  const fields = data ?? []
  const router = useRouter()
  const {data: reservaActiva} = useReservaCancha(viewId!)
  const filtered = useMemo(() => {
    let result = fields
    if (statusFilter !== null) {
      result = result.filter((f) => f.estado === statusFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()

      result = result.filter(
        (f) =>
          f.numero.toString().includes(q) ||
          f.tipoCancha.nombre.toLowerCase().includes(q) ||
          f.tipoCancha.superficie.toString().toLowerCase().includes(q),
      )
    }
    return result
  }, [fields, statusFilter, searchQuery])


  const disponibles = fields.filter((f) => f.estado === 1).length
  const ocupadas = fields.filter((f) => f.estado === 3).length
  const mantenimiento = fields.filter((f) => f.estado === 2).length

  const freeField = useCallback(
    (id: string) => {

      if (reservaActiva) {
        toast.error("La cancha tiene una reserva activa en este momento!")
      }

      updateCancha(
        { id, data: { estado: 1 } },
        {
          onSuccess: () => setConfirmFreeId(null),
          onError: () => toast.error("Error al liberar la cancha"),
        },
      )
   
    },
    [updateCancha, setConfirmFreeId],
  )

  const blockField = useCallback(
    (id: string) => {
      updateCancha(
        { id, data: { estado: 2 } },
        {
          onSuccess: () => toast.success("Cancha bloqueada por mantenimiento"),
          onError: () => toast.error("Error al bloquear la cancha"),
        },
      )
    },
    [updateCancha],
  )

  const reserveField = useCallback(
    () => {
      router.push("/reservar")

      // updateCancha(
      //   { id, data: { estado: 3 } },
      //   {
      //     onSuccess: () => toast.success("Cancha marcada como ocupada"),
      //     onError: () => toast.error("Error al reservar la cancha"),
      //   },
      // )
    },
    [updateCancha],
  )

  const viewTarget = useMemo(() => fields.find((f) => f.id === viewId) ?? null, [fields, viewId])

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-border bg-card px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary">
              <span className="inline-block h-3.5 w-3.5 rounded-sm bg-primary/20" />
              GESTIÓN DE CANCHAS
            </p>
            <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground">
              Estado de Canchas
            </h1>
          </div>
          <Button className="gap-2" onClick={() => setCreateSheetOpen(true)}>
            <Plus className="h-4 w-4" />
            Nueva Cancha
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por número, tipo o superficie..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full pl-9 pr-8"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-1 rounded-lg border border-border bg-background p-1">
            {STATUS_FILTERS.map((f) => (
              <button
                key={String(f.value)}
                onClick={() => setStatusFilter(f.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  statusFilter === f.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Summary pills */}
      <div className="grid grid-cols-1 gap-4 px-8 pt-6 sm:grid-cols-3">
        <StatePill label="Disponibles" value={disponibles} tone="primary" icon={CheckCircle2} />
        <StatePill label="Ocupadas" value={ocupadas} tone="chart-2" icon={CircleDot} />
        <StatePill label="En mantenimiento" value={mantenimiento} tone="chart-3" icon={Wrench} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 pb-8">
        {isLoading && <LoadingGrid />}
        {isError && <ErrorState onRetry={() => refetch()} />}
        {!isLoading && !isError && filtered.length === 0 && (
          <EmptyState hasFilters={statusFilter !== null || searchQuery !== ""} />
        )}
        {!isLoading && !isError && filtered.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered?.map((field) => (
              <FieldCard
                key={field.id}
                field={field}
                onReserve={() => reserveField()}
                onBlock={() => setBlockId(field.id)}
                onFree={() => setConfirmFreeId(field.id)}
                onView={() => setViewId(field.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create cancha sheet */}
      <CreateCanchaSheet
        open={createSheetOpen}
        onClose={() => setCreateSheetOpen(false)}
        onSubmit={(data) => createCancha(data)}
        isPending={isCreating}
      />

      {/* Block sheet */}
      <BlockSheet
        open={blockId !== null}
        field={blockId ? fields.find((f) => f.id === blockId) ?? null : null}
        onClose={() => setBlockId(null)}
        onConfirm={(reason) => {
          if (blockId) blockField(blockId)
          setBlockId(null)
        }}
        isPending={isUpdating}
      />

      {/* Confirm free sheet */}
      <Sheet
        open={confirmFreeId !== null}
        onClose={() => setConfirmFreeId(null)}
        title="Liberar cancha"
        description={
          confirmFreeId
            ? `Cancha ${fields.find((f) => f.id === confirmFreeId)?.numero}`
            : undefined
        }
        footer={
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setConfirmFreeId(null)}>
              Cancelar
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={() => confirmFreeId && freeField(confirmFreeId)}
              disabled={isUpdating}
            >
              {isUpdating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Unlock className="h-4 w-4" />
              )}
              Liberar cancha
            </Button>
          </div>
        }
      >
        <p className="rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm text-primary">
          La cancha volverá a estar disponible para reservas. ¿Deseas continuar?
        </p>
      </Sheet>

      {/* View detail sheet */}
      <Sheet
        open={viewId !== null}
        onClose={() => setViewId(null)}
        title="Detalle de la cancha"
        description={viewTarget ? `Cancha ${viewTarget.numero} · ${viewTarget.tipoCancha.nombre}` : undefined}
        footer={
          viewTarget && viewTarget.estado === 3 ? (
            <div className="space-y-2">
                     { !reservaActiva && 
                  <Button
                            variant="destructive"
                            className="w-full gap-2"
                            onClick={() => {
                              cancelarReserva(viewId!)
                              setViewId(null)
                            }}
                            disabled={isUpdating}
                          >
                            <Unlock className="h-4 w-4" />
                            Cancelar reserva
                          </Button>
                     }
            
                 <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => {
                freeField(viewTarget.id)
                setViewId(null)
              }}
              disabled={isUpdating}
            >
              <Unlock className="h-4 w-4" />
              Liberar cancha
            </Button>
            </div>
       
          ) : undefined
        }
      >
        {viewTarget && (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-border bg-secondary/40 p-5">
              <p className="text-lg font-bold text-foreground">Cancha {viewTarget.numero}</p>
              <p className="text-sm text-muted-foreground">
                {viewTarget.tipoCancha.nombre} · {viewTarget.tipoCancha.superficie}
              </p>
              <div className="my-3 border-t border-border" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Capacidad:</span>{" "}
                  <span className="font-medium text-foreground">{viewTarget.tipoCancha.capacidad} personas</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Precio/h:</span>{" "}
                  <span className="font-medium text-foreground">${viewTarget.tipoCancha.precioBaseHora}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Estado:</span>{" "}
                  <span className={cn("font-medium", getStatus(viewTarget.estado).badge)}>
                    {getStatus(viewTarget.estado).label}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Superficie:</span>{" "}
                  <span className="font-medium text-foreground">{viewTarget.tipoCancha.superficie == 2 ? "Césped natural" : "Sintético"}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  )
}

/* ─── Subcomponents ─── */

function StatePill({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string
  value: number
  tone: "primary" | "chart-2" | "chart-3"
  icon: typeof Wrench
}) {
  const toneMap = {
    primary: "bg-primary/10 text-primary",
    "chart-2": "bg-chart-2/10 text-chart-2",
    "chart-3": "bg-chart-3/15 text-chart-3",
  }
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
      <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", toneMap[tone])}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-3xl font-bold leading-none text-foreground">{value}</p>
        <p className="mt-1 text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  )
}

function FieldCard({
  field,
  onReserve,
  onBlock,
  onFree,
  onView,
}: {
  field: Cancha
  onReserve: () => void
  onBlock: () => void
  onFree: () => void
  onView: () => void
}) {
  const s = getStatus(field.estado)

  return (
    <div className={cn("flex flex-col rounded-xl border bg-card p-5", s.ring)}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-bold text-foreground">Cancha {field.numero}</h3>
          <p className="text-sm text-muted-foreground">{field.tipoCancha.nombre}</p>
        </div>
        <span className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", s.badge)}>
          <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
          {s.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3 text-center">
        <Spec icon={Layers} label="Superficie" value={`${field.tipoCancha.superficie == 2 ? "Césped natural" : "Sintético"}`} />
        <Spec icon={Users} label="Capacidad" value={`${field.tipoCancha.capacidad}`} />
        <Spec icon={DollarSign} label="Precio/h" value={`$${field.tipoCancha.precioBaseHora}`} />
      </div>

      <div className="mt-4 flex gap-2">
        {field.estado === 1 && (
          <>
            <Button nativeButton={false} size="sm" className="flex-1 rounded-lg" onClick={onReserve}>
              Reservar
            </Button>
            <Button size="sm" variant="outline" className="rounded-lg" onClick={onBlock}>
              Bloquear
            </Button>
          </>
        )}
        {field.estado === 3 && (
          <>
            <Button size="sm" variant="outline" className="flex-1 rounded-lg" onClick={onView}>
              <Eye className="h-3.5 w-3.5" />
              Ver reserva
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5 rounded-lg" onClick={onFree}>
              <Unlock className="h-3.5 w-3.5" />
              Liberar
            </Button>
          </>
        )}
        {field.estado === 2 && (
          <Button size="sm" variant="outline" className="flex-1 gap-1.5 rounded-lg" onClick={onFree}>
            <Unlock className="h-3.5 w-3.5" />
            Liberar cancha
          </Button>
        )}
      </div>
    </div>
  )
}

function Spec({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-xs font-semibold text-foreground">{value}</span>
      <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
    </div>
  )
}

function LoadingGrid() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="h-4 w-24 rounded bg-muted" />
              <div className="h-3 w-32 rounded bg-muted" />
            </div>
            <div className="h-5 w-20 rounded-full bg-muted" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="flex flex-col items-center gap-1">
                <div className="h-4 w-4 rounded bg-muted" />
                <div className="h-3 w-12 rounded bg-muted" />
                <div className="h-2 w-8 rounded bg-muted" />
              </div>
            ))}
          </div>
          <div className="mt-4 h-8 w-full rounded-lg bg-muted" />
        </div>
      ))}
    </div>
  )
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mt-6 flex flex-col items-center justify-center gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-12">
      <AlertCircle className="h-10 w-10 text-destructive" />
      <p className="text-sm font-medium text-destructive">Error al cargar las canchas</p>
      <p className="text-xs text-muted-foreground">No se pudieron obtener los datos. Verifica la conexión.</p>
      <Button variant="outline" className="gap-2" onClick={onRetry}>
        <RotateCw className="h-4 w-4" />
        Reintentar
      </Button>
    </div>
  )
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-12">
      <CircleDot className="h-10 w-10 text-muted-foreground" />
      {hasFilters ? (
        <>
          <p className="text-sm font-medium text-foreground">Sin resultados</p>
          <p className="text-xs text-muted-foreground">
            No hay canchas que coincidan con los filtros aplicados.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm font-medium text-foreground">No hay canchas registradas</p>
          <p className="text-xs text-muted-foreground">
            Crea la primera cancha para empezar a gestionar reservas.
          </p>
        </>
      )}
    </div>
  )
}

function BlockSheet({
  open,
  field,
  onClose,
  onConfirm,
  isPending,
}: {
  open: boolean
  field: Cancha | null
  onClose: () => void
  onConfirm: (reason: string) => void
  isPending: boolean
}) {
  const [reason, setReason] = useState("Mantenimiento general")
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Bloquear cancha"
      description={field ? `Cancha ${field.numero}` : undefined}
      footer={
        <Button
          variant="destructive"
          className="w-full gap-2"
          onClick={() => {
            onConfirm(reason)
            setReason("Mantenimiento general")
          }}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Wrench className="h-4 w-4" />
          )}
          Bloquear por mantenimiento
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <p className="rounded-lg border border-chart-3/40 bg-chart-3/10 p-3 text-sm text-chart-3">
          La cancha dejará de estar disponible para reservas hasta que se libere.
        </p>
        <Label>Motivo</Label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring"
        >
          <option>Mantenimiento general</option>
          <option>Riego y corte de césped</option>
          <option>Reparación de red</option>
          <option>Iluminación</option>
          <option>Clima / cancha inundada</option>
        </select>
      </div>
    </Sheet>
  )
}

function CreateCanchaSheet({
  open,
  onClose,
  onSubmit,
  isPending,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (data: Partial<Cancha>) => void
  isPending: boolean
}) {
  const formRef = useRef<HTMLFormElement>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCanchaForm>({
    resolver: zodResolver(createCanchaSchema),
    defaultValues: {
      tipoCanchaNombre: "",
   
    },
  })

  const {data: tipoCancha, isLoading } = useTipoCanchas()
  const [selectTipoCancha, setSelectTipoCancha] = useState<TipoCancha | null>( {
    id: "",
    nombre: "",
    superficie: 0,
    capacidad: 0,
    duracionMax: 120,
    precioBaseHora: 0,
  });


  const onFormSubmit = (data: CreateCanchaForm) => {
    onSubmit({
      numero: Number(data.numero),
      estado: 1,
      tipoCanchaId: data.tipoCanchaNombre,
    })
    reset()
    onClose()
  }
const tipoRegister = register("tipoCanchaNombre");
  const close = () => { reset(); onClose(); setSelectTipoCancha({ id: "", nombre: "", superficie: 0, capacidad: 0, duracionMax: 120, precioBaseHora: 0 }) }

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Nueva Cancha"
      description="Registra una nueva cancha en el sistema"
      footer={
        <Button
          className="w-full gap-2"
          onClick={() => formRef.current?.requestSubmit()}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
          Crear cancha
        </Button>
      }
    >
      <form ref={formRef} onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="numero">Número de cancha</Label>
          <Input
            id="numero"
            type="number"
            placeholder="Ej: 1, 2, 3..."
            {...register("numero", { valueAsNumber: true })}
          />
          {errors.numero && (
            <p className="text-xs text-destructive">{errors.numero.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="tipo">Tipo de cancha</Label>
          <select
            id="tipo"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          {...tipoRegister}
            onChange={(e) => {
              console.log("Selected tipoCancha ID:", e.target.value);
              tipoRegister.onChange(e); // Actualiza React Hook Form
              setSelectTipoCancha(e.target.value ? tipoCancha?.find((tipo) => tipo.id === e.target.value) ?? null : null); 
            }}
          >
            {
          isLoading ? (
              <option>Cargando tipos...</option>
            ) : (
              tipoCancha?.map((tipo) => (
                <option key={tipo.id} value={tipo.id} >
                  {tipo.nombre}
                </option>
              ))
            )
            }
          </select>
          {errors.tipoCanchaNombre && (
            <p className="text-xs text-destructive">{errors.tipoCanchaNombre.message}</p>
          )}
        </div>
     
            <div className="flex flex-col gap-2">
          <Label htmlFor="superficie">Superficie</Label>
          <Input
                    disabled
                      id="superficie"
                      type="text"
                     value={selectTipoCancha?.superficie != 0 ? selectTipoCancha?.superficie == 2 ? "Césped natural" : "Sintético" : "" }
                    />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="capacidad">Capacidad</Label>
            <Input
            disabled
              id="capacidad"
              type="number"
              value={selectTipoCancha?.capacidad != 0 ? selectTipoCancha?.capacidad : ""}
            />
      
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="precio">Precio por hora ($)</Label>
            <Input
              disabled
              id="precio"
              type="number"
                value={selectTipoCancha?.precioBaseHora != 0 ? selectTipoCancha?.precioBaseHora : ""}
            
            />
          
          </div>
        </div>
      
       
      </form>
    </Sheet>
  )
}
