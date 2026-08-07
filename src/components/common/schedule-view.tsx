"use client"

import { useState, useMemo, useCallback } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { Field, TextInput, SelectInput } from "@/components/ui/form-field"
import {
  Plus,
  Trophy,
  GraduationCap,
  CheckCircle2,
  Clock3,
  CalendarCheck,
  Wallet,
  Activity,
  ArrowUpRight,
  Loader2,
  AlertCircle,
  RotateCw,
  Clock,
} from "lucide-react"
import { useReservas, useCreateReserva } from "@/features/reservas/hooks/useReservasQueries"
import { toast } from "sonner"
import { useCanchas } from "@/features/canchas/hooks/useCanchasQueries"
import { Estado, type Reserva } from "@/types"
import { Label } from "../ui/label"
import { durations } from "@/lib/fields-data"

const HOURS = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00", "23:00",
]

function isHourCovered(hour: string, inicio: string, fin: string): boolean {
  return hour >= inicio && hour < fin
}

function getCanchaName(canchaId: string, canchas: { id: string; numero: number; tipoCancha: { nombre: string } }[] | undefined): string {
  if (!canchas) return `Cancha ${canchaId.slice(0, 4)}`
  const c = canchas.find((x) => x.id === canchaId)
  return c ? `Cancha ${c.numero} · ${c.tipoCancha.nombre}` : canchaId
}

const STATUS_LABEL: Record<Estado, { label: string; badge: string; dot: string }> = {
  [Estado.Pendiente]: { label: "Pendiente", badge: "bg-chart-5/10 text-chart-5", dot: "bg-chart-5" },
  [Estado.Confirmada]: { label: "Confirmada", badge: "bg-primary/10 text-primary", dot: "bg-primary" },
  [Estado.Cancelada]: { label: "Cancelada", badge: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
  [Estado.Finalizada]: { label: "Finalizada", badge: "bg-muted text-muted-foreground", dot: "bg-muted" },
}

function getStatus(s: Estado) {
  return STATUS_LABEL[s] ?? { label: "Desconocido", badge: "bg-muted text-muted-foreground", dot: "bg-muted" }
}

export function ScheduleView() {
  const { data: reservas, isLoading, isError, refetch } = useReservas()
  const { data: canchas } = useCanchas()

  const [reserveTime, setReserveTime] = useState<string | null>(null)
  const [selectedReserva, setSelectedReserva] = useState<Reserva | null>(null)

  const slots = useMemo(() => {
    const occupied = new Map<string, Reserva>()
    if (reservas) {
      for (const r of reservas) {
        for (const h of HOURS) {
          if (isHourCovered(h, r.horaInicio, r.horaFin)) {
            occupied.set(h, r)
          }
        }
      }
    }
    return HOURS.map((hour) => ({
      hour,
      reserva: occupied.get(hour) ?? null,
      isAvailable: !occupied.has(hour),
    }))
  }, [reservas])

  const availableCount = slots.filter((s) => s.isAvailable).length
  const occupiedCount = slots.filter((s) => !s.isAvailable).length
  const todayIngresos = reservas
    ? reservas.filter((r) => r.estado === Estado.Confirmada).reduce((sum, r) => sum + (r.precioTotal ?? 0), 0)
    : 0
  const pendingCount = reservas ? reservas.filter((r) => r.estado === Estado.Pendiente).length : 0
  const pct = slots.length ? Math.round((occupiedCount / slots.length) * 100) : 0

  const handleSlotClick = useCallback((slot: (typeof slots)[number]) => {
    if (slot.isAvailable) {
      setReserveTime(slot.hour)
    } else if (slot.reserva) {
      setSelectedReserva(slot.reserva)
    }
  }, [])

  return (
    <div className="flex h-full flex-col">
      {/* Topbar */}
      <header className="flex items-center justify-between border-b border-border bg-card px-8 py-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground">
            PANEL OPERATIVO
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Turnos del día
          </h1>
        </div>
        <Button
          className="gap-2"
          onClick={() => {
            const firstFree = slots.find((s) => s.isAvailable)
            if (firstFree) setReserveTime(firstFree.hour)
          }}
        >
          <Plus className="h-4 w-4" />
          Nueva reserva
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* KPI row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              label="Turnos ocupados"
              value={`${occupiedCount}`}
              sub={`de ${slots.length} hoy`}
              delta="+12.5%"
              up
              icon={CalendarCheck}
            />
            <KpiCard
              label="Ingresos del día"
              value={`$${todayIngresos.toLocaleString("es-AR")}`}
              sub="cobrado hasta ahora"
              delta="+8.2%"
              up
              icon={Wallet}
            />
            <KpiCard
              label="Ocupación"
              value={`${pct}%`}
              sub="de la jornada"
              delta="+4.1%"
              up
              icon={Activity}
            />
            <KpiCard
              label="Pagos pendientes"
              value={`${pendingCount}`}
              sub="por cobrar"
              delta="-1.2%"
              up={false}
              icon={Clock3}
            />
          </div>

          {/* Slots */}
          <div className="mt-6 flex gap-6">
            <div className="flex-1">
              {isLoading && (
                <div className="flex flex-col gap-3">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
                  ))}
                </div>
              )}
              {isError && (
                <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-12">
                  <AlertCircle className="h-10 w-10 text-destructive" />
                  <p className="text-sm font-medium text-destructive">Error al cargar reservas</p>
                  <Button variant="outline" className="gap-2" onClick={() => refetch()}>
                    <RotateCw className="h-4 w-4" /> Reintentar
                  </Button>
                </div>
              )}
              {!isLoading && !isError && (
                <div className="flex flex-col gap-3">
                  {slots.map((slot) => (
                    <SlotRow
                      key={slot.hour}
                      slot={slot}
                      canchaName={slot.reserva ? getCanchaName(slot.reserva.canchaId, canchas) : undefined}
                      onClick={() => handleSlotClick(slot)}
                    />
                  ))}
                </div>
              )}
            </div>

            <aside className="hidden w-72 shrink-0 flex-col gap-4 xl:flex">
              <SummaryCard disponibles={availableCount} ocupados={occupiedCount} ingresos={todayIngresos} />
              <OccupancyCard pct={pct} ocupados={occupiedCount} total={slots.length} />
            </aside>
          </div>
        </div>
      </div>

      {/* Reservation detail sheet */}
      <Sheet
        open={selectedReserva !== null}
        onClose={() => setSelectedReserva(null)}
        title="Detalle de reserva"
        description={selectedReserva ? `${selectedReserva.fecha} · ${selectedReserva.horaInicio.slice(0, 5)} a ${selectedReserva.horaFin}` : undefined}
      >
        {selectedReserva && (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-border bg-secondary/40 p-5">
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-foreground">
                  {getCanchaName(selectedReserva.canchaId, canchas)}
                </p>
                <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", getStatus(selectedReserva.estado).badge)}>
                  {getStatus(selectedReserva.estado).label}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Fecha:</span> <span className="font-medium text-foreground">{selectedReserva.fecha}</span></div>
                <div><span className="text-muted-foreground">Horario:</span> <span className="font-medium text-foreground">{selectedReserva.horaInicio} - {selectedReserva.horaFin}</span></div>
                <div><span className="text-muted-foreground">Importe:</span> <span className="font-medium text-foreground">${(selectedReserva.precioTotal ?? 0).toLocaleString("es-AR")}</span></div>
              </div>
            </div>
          </div>
        )}
      </Sheet>

      {/* New reservation sheet */}
      <ReservationSheet
        open={reserveTime !== null}
        time={reserveTime ?? ""}
        onClose={() => setReserveTime(null)}
      />
    </div>
  )
}

function KpiCard({
  label, value, sub, delta, up, icon: Icon,
}: {
  label: string; value: string; sub: string; delta: string; up: boolean; icon: typeof Activity
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="text-3xl font-bold leading-none text-foreground">{value}</p>
        <span
          className={cn(
            "flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold",
            up ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive",
          )}
        >
          <ArrowUpRight className={cn("h-3 w-3", !up && "rotate-90")} />
          {delta}
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{sub}</p>
    </div>
  )
}

function SlotRow({
  slot,
  canchaName,
  onClick,
}: {
  slot: { hour: string; reserva: Reserva | null; isAvailable: boolean }
  canchaName?: string
  onClick: () => void
}) {
  if (slot.isAvailable) {
    return (
      <button
        onClick={onClick}
        className="group flex w-full items-center rounded-xl border border-border bg-card px-5 py-4 text-left transition-colors hover:border-primary/40"
      >
        <div className="w-20 shrink-0">
          <p className="text-lg font-bold text-foreground">{slot.hour}</p>
        </div>
        <div className="mr-4 h-10 w-px shrink-0 bg-border" />
        <div className="flex-1">
          <p className="font-bold text-foreground">Disponible</p>
          <p className="text-sm text-muted-foreground">Cancha libre</p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
          <Plus className="h-5 w-5" />
        </span>
      </button>
    )
  }

  const r = slot.reserva!
  const st = getStatus(r.estado)
  const accentMap: Record<Estado, string> = {
    [Estado.Pendiente]: "border-l-chart-5",
    [Estado.Confirmada]: "border-l-primary",
    [Estado.Cancelada]: "border-l-destructive",
    [Estado.Finalizada]: "border-l-muted-foreground",
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center rounded-xl border border-border border-l-4 bg-card px-5 py-4 text-left transition-colors hover:border-primary/40",
        accentMap[r.estado] ?? "border-l-border",
      )}
    >
      <div className="w-20 shrink-0">
        <p className="text-lg font-bold text-foreground">{r.horaInicio.slice(0, 5)}</p>
        <p className="text-xs text-muted-foreground">a {r.horaFin}</p>
      </div>
      <div className="mr-4 h-10 w-px shrink-0 bg-border" />
      <div className="flex-1">
        <p className="font-bold text-foreground">{canchaName ?? `Cancha ${r.canchaId.slice(0, 4)}`}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span className={cn("rounded px-2 py-0.5 text-[11px] font-bold tracking-wide", st.badge)}>
            {st.label}
          </span>
          <span className={cn("flex items-center gap-1 text-xs font-medium", st.badge)}>
            {r.estado === Estado.Confirmada ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : r.estado === Estado.Pendiente ? (
              <Clock3 className="h-3.5 w-3.5" />
            ) : null}
            ${(r?.precioTotal ?? 0).toLocaleString("es-AR")}
          </span>
        </div>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <CheckCircle2 className="h-5 w-5" />
      </div>
    </button>
  )
}

function SummaryCard({ disponibles, ocupados, ingresos }: { disponibles: number; ocupados: number; ingresos: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-bold text-foreground">Resumen del día</h3>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-primary/10 p-3">
          <p className="text-2xl font-bold text-primary">{ocupados}</p>
          <p className="text-xs text-muted-foreground">Ocupados</p>
        </div>
        <div className="rounded-lg bg-secondary p-3">
          <p className="text-2xl font-bold text-foreground">{disponibles}</p>
          <p className="text-xs text-muted-foreground">Libres</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="text-sm text-muted-foreground">Cobrado hoy</span>
        <span className="text-sm font-bold text-foreground">
          ${ingresos.toLocaleString("es-AR")}
        </span>
      </div>
    </div>
  )
}

function OccupancyCard({ pct, ocupados, total }: { pct: number; ocupados: number; total: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-bold text-foreground">Ocupación</h3>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-3xl font-bold text-primary">{pct}%</p>
        <p className="text-xs text-muted-foreground">
          {ocupados}/{total} turnos
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function ReservationSheet({
  open,
  time,
  onClose,
}: {
  open: boolean
  time: string
  onClose: () => void
}) {
  const [client, setClient] = useState("")
  const [type, setType] = useState("Fútbol 5")
  const [amount, setAmount] = useState(12000)
  const [payNow, setPayNow] = useState(false)
  const [duration, setDuration] = useState<number>(durations[0].value)
  const { mutate: crearReserva } = useCreateReserva()
  const { data: canchas, isLoading: isLoadingCanchas } = useCanchas()

  const reset = () => {
    setClient("")
    setType("Fútbol 5")
    setAmount(12000)
    setPayNow(false)
  }

  const handleConfirm = () => {
    if (!client.trim()) return

    const targetCancha = canchas?.find((c) => c.tipoCancha.nombre === type)
    const targetCanchaId = targetCancha?.id || canchas?.[0]?.id

    if (!targetCanchaId) {
      toast.error("No hay canchas configuradas o disponibles para este tipo.")
      return
    }

    const [h, m] = time.split(":").map(Number)
    const finHour = String(h + 1).padStart(2, "0")
    const horaFin = `${finHour}:${String(m).padStart(2, "0")}`

    const todayStr = new Date().toISOString().split("T")[0]

    crearReserva({
      canchaId: targetCanchaId,
      fecha: todayStr,
      horaInicio: time,
      horaFin: horaFin,
      precioTotal: amount,
      estado: payNow ? Estado.Confirmada : Estado.Pendiente,
      notas: `Cliente: ${client}`,
    }, {
      onSuccess: () => {
        toast.success("Reserva creada correctamente")
        reset()
        onClose()
      },
      onError: (err: any) => {
        toast.error(err.message || "Error al crear la reserva")
      }
    })
  }

  return (
    <Sheet
      open={open}
      onClose={() => { reset(); onClose() }}
      title="Nueva Reserva"
      description={time ? `Turno de las ${time} h` : undefined}
      footer={
        <Button className="w-full gap-2" disabled={!client.trim()}  onClick={handleConfirm}>
          <CheckCircle2 className="h-4 w-4" />
          {payNow ? "Reservar y Cobrar" : "Confirmar Reserva"}
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <Field label="Cliente">
          <TextInput placeholder="Nombre del cliente o equipo" value={client} onChange={(e) => setClient(e.target.value)} />
        </Field>


     <div className="flex flex-col gap-2">
          <Label htmlFor="tipo">Tipo de cancha</Label>
          <select
            id="tipo"
             onChange={(e) => {
              if (e.target.value) {
                const selectedTipo = canchas?.find((tipo) => tipo.id === e.target.value) ?? null;
                setType(e.target.value ?? null);
                setAmount(Number(selectedTipo?.tipoCancha.precioBaseHora) || 0); // Actualiza el importe según el tipo de cancha seleccionado
              }
   
            }}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          // {...tipoRegister}
          //   onChange={(e) => {
          //     console.log("Selected tipoCancha ID:", e.target.value);
          //     tipoRegister.onChange(e); // Actualiza React Hook Form
          //     setSelectTipoCancha(e.target.value ? tipoCancha?.find((tipo) => tipo.id === e.target.value) ?? null : null); 
          //   }}
          >
            {
          isLoadingCanchas ? (
              <option>Cargando tipos...</option>
            ) : (
              canchas?.map((tipo) => (
                <option key={tipo.id} value={tipo.id}  >
                  Cancha {tipo.numero}
                </option>
              ))
            )
            }
          </select>

          </div>

        {/* <Field label="Tipo de cancha">
          <SelectInput value={type} onChange={(e) => setType(e.target.value)}>
            <option>Fútbol 5</option>
            <option>Fútbol 7</option>
            <option>Fútbol 11</option>
          </SelectInput>
        </Field> */}

       <section>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  3
                </span>
                Duración
              </h2>
              <div className="flex flex-wrap gap-2">
                {durations.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => {
                      setDuration(d.value)
                      setAmount((prev) => (prev / duration) * d.value)
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-all",
                      duration === d.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-primary/50",
                    )}
                  >
                    <Clock className="size-3.5" aria-hidden="true" />
                    {d.label}
                  </button>
                ))}
              </div>
            </section>


        <Field label="Importe">
          <TextInput type="number" value={amount} disabled  />
        </Field>
        <label className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 p-4">
          <input
            type="checkbox"
            checked={payNow}
            onChange={(e) => setPayNow(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          <span className="text-sm text-foreground">Cobrar ahora en mostrador</span>
        </label>
      </div>
    </Sheet>
  )
}
