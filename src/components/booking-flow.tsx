"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Sprout, Clock, Check, CalendarDays, Loader2 } from "lucide-react"
import { timeSlots, bookedSlots, durations } from "@/lib/fields-data"
import { WeekDatePicker } from "@/components/ui/week-date-picker"
import { cn } from "@/lib/utils"
import { useCanchas } from "@/features/canchas/hooks/useCanchasQueries"
import type { Cancha, DisplayCancha } from "@/types"
import { useCreateReserva } from "@/features/reservas/hooks/useReservasQueries"
import { useAuth } from "@clerk/nextjs"
import { useCurrentUser } from "@/hooks/useCurrentUser"

function todayISO() {
  return new Date().toISOString().split("T")[0]
}



function mapToDisplay(c: Cancha): DisplayCancha {

  return {
    id: c.id,
    numero: c.numero,
    tipoCancha: c.tipoCancha,
    image: c.imagen || "/assets/images/cancha.png",
    estado: c.estado,

  }
}

export function BookingFlow() {
  const { data: canchasData, isLoading, isError } = useCanchas()
  const user = useCurrentUser()
  const canchas = useMemo<DisplayCancha[]>(
    () => (canchasData ?? []).map(mapToDisplay),
    [canchasData],
  )

  const [selectedFieldId, setSelectedFieldId] = useState<string>("")
  const [date, setDate] = useState<string>(todayISO())
  const [time, setTime] = useState<string | null>(null)
  const [duration, setDuration] = useState<number>(durations[0].value)
const {mutate: createReserva, isError: reservaError, isPending} = useCreateReserva()
  const selectedField = useMemo<DisplayCancha | null>(
    () => canchas.find((f) => f.id === selectedFieldId) ?? canchas[0] ?? null,
    [canchas, selectedFieldId],
  )

  const taken = selectedFieldId ? (bookedSlots[selectedFieldId] ?? []) : []
  const total = selectedField ? selectedField.tipoCancha.precioBaseHora * duration : 0;

  const canBook = Boolean(selectedField?.estado !== 3 && time)

  function handleFieldChange(id: string) {
    setSelectedFieldId(id)
    setTime(null)
  }

  function setTimeReset(iso: string) {
    setDate(iso)
    setTime(null)
  }

  function handleConfirm() {
    if (!canBook || !time || !selectedField) return
    const durationLabel = durations.find((d) => d.value === duration)?.label

    createReserva({
      canchaId: selectedFieldId,
      fecha: date,
      horaFin: time ,
      horaInicio: time + duration,
      precioTotal: total,
      usuarioId: user.data?.data.id!
    }, {
      onSuccess: () =>  toast.success("Reserva confirmada", {
      description: `${selectedField.numero} · ${date} · ${time} · ${durationLabel} · $${total}`,
    }),
          onError: () => toast.error("Error al reservar la cancha"),
    })
  
    setTime(null)
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="size-8 animate-spin" />
          <p className="text-sm">Cargando canchas...</p>
        </div>
      </div>
    )
  }

  if (isError || canchas.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-destructive">
          {isError
            ? "Error al cargar las canchas. Intentalo de nuevo."
            : "No hay canchas disponibles en este momento."}
        </p>
      </div>
    )
  }

  if (!selectedField) return null

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      {/* Columna izquierda: selección */}
      <div className="flex flex-col gap-6">
        {/* Paso 1: elegir cancha */}
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              1
            </span>
            Elegí tu cancha
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {canchas.map((field) => {
              const isSelected = field.id === selectedFieldId
      
              return (
                <button
                  key={field.id}
                  type="button"
                  disabled={field.estado == 3}
                  onClick={() => handleFieldChange(field.id)}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border text-left transition-all",
                    isSelected
                      ? "border-primary ring-2 ring-primary/40"
                      : "border-border hover:border-primary/50",
                    field.estado === 3 && "cursor-not-allowed opacity-50",
                  )}
                >
                  <div className="relative h-32 w-full">
                    <Image
                      src={field.image || "/placeholder.svg"}
                      alt={`${field.numero} — ${field.tipoCancha.nombre}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 320px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                    {isSelected && (
                      <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                    )}
                    {field.estado == 3 && (
                      <span className="absolute left-2 top-2">
                        <Badge variant="secondary">Ocupada hoy</Badge>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">Cancha {field.numero}</span>
                      <span className="text-sm font-semibold text-primary">
                        ${field.tipoCancha.precioBaseHora}
                        <span className="text-xs font-normal text-muted-foreground">/h</span>
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{field.tipoCancha.nombre}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Sprout className="size-3" aria-hidden="true" />
                        {field.tipoCancha.superficie}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="size-3" aria-hidden="true" />
                        {field.tipoCancha.capacidad}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </section>


        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              2
            </span>
            Seleccioná fecha y horario
          </h2>
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="size-4" aria-hidden="true" />
              Fecha
            </p>
            <div className="mb-4">
              <WeekDatePicker value={date} onChange={setTimeReset} />
            </div>

            <p className="mb-2 text-sm text-muted-foreground">Horarios disponibles</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {timeSlots.map((slot) => {
                const isTaken = taken.includes(slot)
                const isActive = slot === time
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isTaken}
                    onClick={() => setTime(slot)}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-sm font-medium transition-all cursor-pointer",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-primary/50",
                      isTaken && "cursor-not-allowed border-transparent bg-muted text-muted-foreground/40 line-through hover:border-transparent",
                    )}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Paso 3: duración */}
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
                onClick={() => setDuration(d.value)}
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
      </div>

      {/* Columna derecha: resumen */}
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-base font-semibold text-foreground">Resumen de la reserva</h3>

          <div className="relative mb-4 h-36 w-full overflow-hidden rounded-lg">
            <Image
              src={selectedField.image || "/placeholder.svg"}
              alt={selectedField.numero.toString()}
              fill
              className="object-cover"
              sizes="360px"
            />
          </div>

          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Cancha</dt>
              <dd className="font-medium text-foreground">{selectedField.numero}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Tipo</dt>
              <dd className="font-medium text-foreground">{selectedField.tipoCancha.nombre}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Fecha</dt>
              <dd className="font-medium text-foreground">{date}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Horario</dt>
              <dd className="font-medium text-foreground">{time ?? "—"}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Duración</dt>
              <dd className="font-medium text-foreground">
                {durations.find((d) => d.value === duration)?.label}
              </dd>
            </div>
          </dl>

          <div className="my-4 h-px bg-border" />

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-foreground">${total}</span>
          </div>

          <Button onClick={handleConfirm} disabled={!canBook} className="mt-4 w-full" size="lg">
            {time ? "Reservar ahora" : "Seleccioná un horario"}
          </Button>

          {selectedField && selectedField.estado == 3 && (
            <p className="mt-2 text-center text-xs text-destructive">
              Esta cancha no está disponible hoy.
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}
