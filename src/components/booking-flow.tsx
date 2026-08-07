"use client"

import { useMemo, useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users, Sprout, Clock, Check, CalendarDays, Loader2,
  CreditCard, Landmark, Smartphone, Banknote,
  ChevronLeft, ChevronRight, ShieldCheck,
  Printer, Download, LayoutDashboard, CheckCircle2,
  TicketPercent, Trash2,
} from "lucide-react"
import { timeSlots, bookedSlots, durations } from "@/lib/fields-data"
import { WeekDatePicker } from "@/components/ui/week-date-picker"
import { cn } from "@/lib/utils"
import { useCanchas } from "@/features/canchas/hooks/useCanchasQueries"
import { Estado, type Cancha, type DisplayCancha, type TipoCancha, type Pago } from "@/types"
import { useCreateReserva, useUpdateReserva } from "@/features/reservas/hooks/useReservasQueries"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { useValidateDescuentoCode } from "@/features/descuentos/hooks/useDescuentosQueries"
import { useCreatePago } from "@/features/pagos/hooks/usePagosQueries"
import { useCreateRecibo } from "@/features/recibos/hooks/useRecibosQueries"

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

type PaymentMethod = "card" | "cash" | "transfer" | "mercadopago"

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { id: "card", label: "Tarjeta Déb./Créd.", icon: CreditCard },
  { id: "mercadopago", label: "MercadoPago", icon: Smartphone },
  { id: "transfer", label: "Transferencia", icon: Landmark },
  { id: "cash", label: "Efectivo", icon: Banknote },
]

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ")
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4)
  if (digits.length > 2) return digits.slice(0, 2) + "/" + digits.slice(2)
  return digits
}

function formatCVC(value: string) {
  return value.replace(/\D/g, "").slice(0, 4)
}

export function BookingFlow() {
  const { data: canchasData, isLoading, isError } = useCanchas()
  const { data: user } = useCurrentUser()



    const canchas = useMemo<DisplayCancha[]>(
    () => (canchasData ?? []).map(mapToDisplay),
    [canchasData],
  )
  const [selectedFieldId, setSelectedFieldId] = useState<string>("")
  const [date, setDate] = useState<string>(todayISO())
  const [time, setTime] = useState<string | null>(null)
  const [duration, setDuration] = useState<number>(durations[0].value)
  const { mutateAsync: createReserva, isPending: reservaPending } = useCreateReserva()
  const { mutateAsync: updateReserva } = useUpdateReserva()
  const { mutateAsync: createPago } = useCreatePago()
  const { mutateAsync: createRecibo } = useCreateRecibo()
  const validateDescuento = useValidateDescuentoCode()
  const [step, setStep] = useState(1)

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCVC, setCardCVC] = useState("")
  const [cardName, setCardName] = useState("")
  const [saveCard, setSaveCard] = useState(false)
  const [discountCode, setDiscountCode] = useState("")
  const [discountApplied, setDiscountApplied] = useState<{ code: string; percent: number } | null>(null)
  const [discountError, setDiscountError] = useState("")
  const [processingPayment, setProcessingPayment] = useState(false)
  const [downloadingPdf, setDownloadingPdf] = useState(false)
  const [reservaCreated, setReservaCreated] = useState<{
    id: string
    fieldNumber: number
    date: string
    time: string
    duration: string
    subtotal: number
    total: number
    paymentMethod: string
    reference: string
  } | null>(null)

  const receiptRef = useRef<HTMLDivElement>(null)

  const selectedField = useMemo<DisplayCancha | null>(
    () => canchas.find((f) => f.id === selectedFieldId) ?? canchas[0] ?? null,
    [canchas, selectedFieldId],
  )

  const taken = selectedFieldId ? (bookedSlots[selectedFieldId] ?? []) : []
  const baseTotal = selectedField ? selectedField.tipoCancha.precioBaseHora * duration : 0
  const discountPercent = discountApplied?.percent ?? 0
  const total = Math.round(baseTotal * (1 - discountPercent / 100))
  const durationLabel = durations.find((d) => d.value === duration)?.label ?? ""

  const canBook = Boolean(selectedField?.estado !== 3 && time)

  function handleFieldChange(id: string) {
    setSelectedFieldId(id)
    setTime(null)
  }

  function setTimeReset(iso: string) {
    setDate(iso)
    setTime(null)
  }

  function goToPayment() {
    if (!canBook || !time || !selectedField) return
    setStep(4)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function goBackToBooking() {
    setStep(1)
  }

  function applyDiscount() {
    const code = discountCode.trim().toUpperCase()
    if (!code) return

    validateDescuento.mutate(code, {
      onSuccess: (descuento) => {
        setDiscountApplied({ code: descuento.codigo ?? "", percent: descuento.porcentaje })
        setDiscountError("")
      },
      onError: () => {
        setDiscountError("Código no válido")
        setDiscountApplied(null)
      },
    })
  }

  function removeDiscount() {
    setDiscountApplied(null)
    setDiscountCode("")
    setDiscountError("")
  }

  async function handlePayment() {
    console.log(selectedField, time, user)
    if (!selectedField || !time || !user?.id) return
    setProcessingPayment(true)

    const methods: Record<PaymentMethod, string> = {
      card: "Tarjeta Débito/Crédito",
      mercadopago: "MercadoPago",
      transfer: "Transferencia Bancaria",
      cash: "Efectivo",
    }

    const metodoPago: Record<PaymentMethod, Pago["metodo"]> = {
      card: "tarjeta",
      mercadopago: "mercadopago",
      transfer: "transferencia",
      cash: "efectivo",
    }

    const reference = "GOL-" + Date.now().toString(36).toUpperCase()

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const [hours, minutes] = time.split(":").map(Number)
      const startDate = new Date(date)
      startDate.setHours(hours, minutes, 0, 0)
      const endDate = new Date(startDate.getTime() + duration * 60 * 60 * 1000)
      const horaFin = endDate.toTimeString().slice(0, 5)
   
     
      //  const reserva = await createReserva({
      //    canchaId: selectedFieldId,
      //    fecha: date,
      //    horaFin: horaFin,
      //    horaInicio: time,
      //    precioTotal: total,
      //    usuarioId: user.id,
      //  })
      //  console.log(reserva)
      // await updateReserva({ id: reserva.id, data: { estado: Estado.Confirmada } })

      // const pago = await createPago({
      //   reservaId: reserva.id,
      //   usuarioId: user.id,
      //   monto: total,
      //   metodo: metodoPago[paymentMethod],
      //   estado: "completado",
      //   fecha: new Date().toISOString(),
      // })

      // await createRecibo({
      //   pagoId: pago.id,
      //   reservaId: reserva.id,
      //   usuarioId: user.id,
      //   comprobante: reference,
      //   concepto: `Cancha ${selectedField.numero} · ${date} · ${time} · ${durationLabel}`,
      //   monto: total,
      //   descuento: discountApplied?.percent ?? undefined,
      //   metodo: methods[paymentMethod],
      //   fecha: new Date().toISOString(),
      // })

      setReservaCreated({
        id: reference,
        fieldNumber: selectedField.numero,
        date,
        time,
        duration: durationLabel,
        subtotal: baseTotal,
        total,
        paymentMethod: methods[paymentMethod],
        reference,
      })
      setStep(5)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch {
      toast.error("Error al procesar el pago. Intentá de nuevo.")
    } finally {
      setProcessingPayment(false)
    }
  }

  function handlePrint() {
    window.print()
  }

  async function handleDownloadPdf() {
    if (!receiptRef.current) return
    setDownloadingPdf(true)
    try {
      const [{ toPng }, { jsPDF }] = await Promise.all([
        import("html-to-image"),
        import("jspdf"),
      ])

      const dataUrl = await toPng(receiptRef.current, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      })

      const pdf = new jsPDF("p", "mm", "a4")
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const margin = 10
      const imgWidth = pageWidth - margin * 2

      const imgEl = new window.Image()
      imgEl.src = dataUrl
      await imgEl.decode()

      const imgHeight = (imgEl.height * imgWidth) / imgEl.width
      const pageContentHeight = pageHeight - margin * 2

      if (imgHeight <= pageContentHeight) {
        pdf.addImage(dataUrl, "PNG", margin, margin, imgWidth, imgHeight)
      } else {
        let position = margin
        pdf.addImage(dataUrl, "PNG", margin, position, imgWidth, imgHeight)
        let heightLeft = imgHeight - pageContentHeight

        while (heightLeft > 0) {
          pdf.addPage()
          position = margin - heightLeft
          pdf.addImage(dataUrl, "PNG", margin, position, imgWidth, imgHeight)
          heightLeft -= pageContentHeight
        }
      }

      pdf.save(`recibo-${reservaCreated?.reference ?? "reserva"}.pdf`)
      toast.success("PDF descargado correctamente.")
    } catch {
      toast.error("No se pudo generar el PDF. Intentá de nuevo.")
    } finally {
      setDownloadingPdf(false)
    }
  }

  const paymentMethodLabel = PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label ?? ""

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
      {/* Columna izquierda */}
      <div className={cn("flex flex-col gap-6", step === 5 && "lg:col-span-2")}>
        {/* Steps 1-3: Booking selection */}
        {step < 4 && (
          <>
            {/* Step 1: Field selection */}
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

            {/* Step 2: Date & time */}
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

            {/* Step 3: Duration */}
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
          </>
        )}

        {/* Step 4: Payment */}
        {step === 4 && (
          <section>
            <button
              type="button"
              onClick={goBackToBooking}
              className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="size-4" />
              Volver a reserva
            </button>

            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                4
              </span>
              Método de pago
            </h2>

            <div className="rounded-xl border border-border bg-card p-5 space-y-6">
              {/* Payment method selector */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon
                  const isActive = paymentMethod === method.id
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm font-medium transition-all",
                        isActive
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-foreground hover:border-primary/50",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      <span>{method.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Card form */}
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-foreground">
                      Número de tarjeta
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-foreground">
                        Vencimiento
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-foreground">
                        CVC
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="123"
                        value={cardCVC}
                        onChange={(e) => setCardCVC(formatCVC(e.target.value))}
                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-foreground">
                      Titular de la tarjeta
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveCard}
                      onChange={(e) => setSaveCard(e.target.checked)}
                      className="size-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-muted-foreground">Guardar tarjeta para próximos pagos</span>
                  </label>
                </div>
              )}

              {/* MercadoPago / Transfer / Cash info */}
              {paymentMethod === "mercadopago" && (
                <div className="rounded-lg bg-secondary/40 p-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">MercadoPago</p>
                  <p>Serás redirigido a MercadoPago para completar el pago de forma segura.</p>
                </div>
              )}
              {paymentMethod === "transfer" && (
                <div className="rounded-lg bg-secondary/40 p-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Transferencia Bancaria</p>
                  <p>Realizá la transferencia a la cuenta que te indicaremos al confirmar. Tu reserva quedará pendiente hasta acreditar el pago.</p>
                </div>
              )}
              {paymentMethod === "cash" && (
                <div className="rounded-lg bg-secondary/40 p-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Efectivo</p>
                  <p>Aboná en el club el día de tu reserva. Presentá este comprobante en recepción.</p>
                </div>
              )}

              {/* Discount code */}
              <div className="border-t border-border pt-4">
                <label className="mb-1.5 block text-xs font-medium text-foreground">
                  <TicketPercent className="size-3.5 inline mr-1" />
                  Código de descuento
                </label>
                {discountApplied ? (
                  <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30 px-3 py-2.5">
                    <span className="text-sm font-medium text-green-700 dark:text-green-400">
                      {discountApplied.code} — {discountApplied.percent}% OFF
                    </span>
                    <button
                      type="button"
                      onClick={removeDiscount}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ej: GOL10"
                      value={discountCode}
                      onChange={(e) => { setDiscountCode(e.target.value); setDiscountError("") }}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyDiscount())}
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <Button type="button" variant="outline" onClick={applyDiscount} className="bg-transparent">
                      Aplicar
                    </Button>
                  </div>
                )}
                {discountError && (
                  <p className="mt-1 text-xs text-destructive">{discountError}</p>
                )}
              </div>

              {/* Pay button */}
              <Button
                onClick={handlePayment}
                disabled={processingPayment || reservaPending}
                className="w-full gap-2"
                size="lg"
              >
                {processingPayment || reservaPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Procesando pago...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="size-4" />
                    Pagar ${total}
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                Pago 100% seguro. Tus datos están protegidos.
              </p>
            </div>
          </section>
        )}

        {/* Step 5: Confirmation / Receipt */}
        {step === 5 && reservaCreated && (
          <>
          <section id="print-area" ref={receiptRef} className="print:pb-0">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white text-left">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-100 bg-neutral-50 px-6 py-5">
                <div>
                  <p className="text-lg font-bold text-neutral-900">GolAhora</p>
                  <p className="text-xs text-neutral-500">Reservas deportivas</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">Comprobante</p>
                  <p className="text-sm font-bold text-neutral-900">#{reservaCreated.reference}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {/* Confirmation */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle2 className="size-5 text-emerald-600" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-neutral-900">Reserva confirmada</h2>
                    <p className="text-xs text-neutral-500">
                      Emitido el {new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" })}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Cliente</span>
                    <span className="font-semibold text-neutral-900">{user?.nombre ?? user?.email ?? "—"}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Cancha</span>
                    <span className="font-semibold text-neutral-900">
                      Cancha {reservaCreated.fieldNumber} · {selectedField.tipoCancha.nombre}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Fecha</span>
                    <span className="font-semibold text-neutral-900">{reservaCreated.date}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Horario</span>
                    <span className="font-semibold text-neutral-900">{reservaCreated.time} · {reservaCreated.duration}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Precio por hora</span>
                    <span className="font-semibold text-neutral-900">${selectedField.tipoCancha.precioBaseHora}/h</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-neutral-500">Método de pago</span>
                    <span className="font-semibold text-neutral-900">{reservaCreated.paymentMethod}</span>
                  </div>
                </div>

                {/* Totals */}
                <div className="mt-6 border-t border-neutral-100 pt-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500">Subtotal</span>
                      <span className="font-medium text-neutral-900">${reservaCreated.subtotal}</span>
                    </div>
                    {discountApplied && (
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-500">Descuento ({discountApplied.percent}%)</span>
                        <span className="font-medium text-emerald-600">
                          -${reservaCreated.subtotal - reservaCreated.total}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
                    <span className="text-sm font-medium text-neutral-500">Total pagado</span>
                    <span className="text-2xl font-bold text-neutral-900">${reservaCreated.total}</span>
                  </div>
                </div>

                <p className="mt-6 border-t border-neutral-100 pt-4 text-center text-xs text-neutral-400">
                  Gracias por elegir GolAhora. Presentá este comprobante en recepción el día de tu reserva.
                </p>
              </div>
            </div>
          </section>

            {/* Actions (not shown in print/PDF) */}
            <div className="no-print mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button variant="outline" onClick={handlePrint} className="gap-2 bg-transparent">
                <Printer className="size-4" />
                Imprimir recibo
              </Button>
              <Button
                variant="outline"
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className="gap-2 bg-transparent"
              >
                {downloadingPdf ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4" />
                )}
                {downloadingPdf ? "Generando PDF..." : "Descargar PDF"}
              </Button>
              <Link href="/dashboard">
                <Button className="w-full gap-2 sm:w-auto">
                  <LayoutDashboard className="size-4" />
                  Ir al panel
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Columna derecha: resumen */}
      <aside className={cn(
        "lg:sticky lg:top-6 lg:self-start",
        step === 5 && "lg:hidden",
      )}>
        <div className="rounded-xl border border-border bg-card p-5">
          {step < 4 && (
            <>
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
                  <dd className="font-medium text-foreground">{durationLabel}</dd>
                </div>
              </dl>

              <div className="my-4 h-px bg-border" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-2xl font-bold text-foreground">${baseTotal}</span>
              </div>

              <Button onClick={goToPayment} disabled={!canBook} className="mt-4 w-full" size="lg">
                {time ? "Continuar al pago" : "Seleccioná un horario"}
                {time && <ChevronRight className="size-4 ml-1" />}
              </Button>

              {selectedField && selectedField.estado == 3 && (
                <p className="mt-2 text-center text-xs text-destructive">
                  Esta cancha no está disponible hoy.
                </p>
              )}
            </>
          )}

          {step === 4 && (
            <>
              <h3 className="mb-4 text-base font-semibold text-foreground">Resumen</h3>

              <div className="relative mb-4 h-28 w-full overflow-hidden rounded-lg">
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
                  <dt className="text-muted-foreground">Fecha</dt>
                  <dd className="font-medium text-foreground">{date}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Horario</dt>
                  <dd className="font-medium text-foreground">{time}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Duración</dt>
                  <dd className="font-medium text-foreground">{durationLabel}</dd>
                </div>
              </dl>

              <div className="my-4 h-px bg-border" />

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${baseTotal}</span>
                </div>
                {discountApplied && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Descuento ({discountApplied.percent}%)</span>
                    <span className="text-green-600 dark:text-green-400">-${baseTotal - total}</span>
                  </div>
                )}
              </div>

              <div className="my-3 h-px bg-border" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-2xl font-bold text-foreground">${total}</span>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground justify-center">
                <ShieldCheck className="size-3.5" />
                Pago seguro
              </p>
            </>
          )}
        </div>
      </aside>

      <style jsx global>{`
        @media print {
          body {
            visibility: hidden;
            background: white;
          }
          header, nav, footer, aside, .no-print {
            display: none !important;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
