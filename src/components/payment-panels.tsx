"use client"

import { useState } from "react"
import { Sheet } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Field, SelectInput, TextInput } from "@/components/ui/form-field"
import { currency } from "@/lib/utils/data"
import { CheckCircle2, Printer } from "lucide-react"

export type PaymentInfo = {
  client: string
  concept: string
  amount: number
  method?: string
  date?: string
  reference?: string
}

/** Comprobante de Pago — informe de un pago ya confirmado */
export function ReceiptSheet({
  open,
  onClose,
  payment,
}: {
  open: boolean
  onClose: () => void
  payment: PaymentInfo | null
}) {
  if (!payment) return null
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Comprobante de Pago"
      footer={
        <Button variant="outline" className="w-full gap-2 bg-transparent" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Imprimir Recibo
        </Button>
      }
    >
      <div className="rounded-xl border border-border border-l-4 border-l-primary bg-secondary/40 p-5">
        <DataLine label="Estado">
          <span className="flex items-center gap-1.5 text-lg font-bold text-primary">
            <CheckCircle2 className="h-5 w-5" />
            Pagado Correctamente
          </span>
        </DataLine>
        <Divider />
        <DataLine label="Cliente">
          <span className="text-sm font-bold text-foreground">{payment.client}</span>
        </DataLine>
        <DataLine label="Concepto">
          <span className="text-sm text-foreground">{payment.concept}</span>
        </DataLine>
        <DataLine label="Método">
          <span className="text-sm font-semibold text-foreground">{payment.method ?? "MercadoPago"}</span>
        </DataLine>
        <DataLine label="Fecha">
          <span className="text-sm text-foreground">{payment.date ?? "7/6/2026"}</span>
        </DataLine>
        {payment.reference && (
          <DataLine label="Comprobante">
            <span className="text-sm text-foreground">#{payment.reference}</span>
          </DataLine>
        )}
        <Divider />
        <DataLine label="Total abonado">
          <span className="text-xl font-bold text-primary">{currency(payment.amount)}</span>
        </DataLine>
      </div>
    </Sheet>
  )
}

/** Registrar Cobro — formulario para confirmar el pago de una reserva pendiente */
export function RegisterPaymentSheet({
  open,
  onClose,
  payment,
  onConfirm,
}: {
  open: boolean
  onClose: () => void
  payment: PaymentInfo | null
  onConfirm: (method: string, reference: string) => void
}) {
  const [method, setMethod] = useState("Efectivo (Mostrador)")
  const [reference, setReference] = useState("")

  if (!payment) return null

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Registrar Cobro"
      footer={
        <Button
          className="w-full gap-2"
          onClick={() => {
            onConfirm(method, reference)
            setReference("")
          }}
        >
          <CheckCircle2 className="h-4 w-4" />
          Confirmar y Emitir Recibo
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="rounded-xl border border-border bg-secondary/40 p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Cliente</p>
          <p className="mt-1 text-lg font-bold text-foreground">{payment.client}</p>
          <p className="text-sm text-muted-foreground">{payment.concept}</p>
          <div className="my-4 border-t border-dashed border-border" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Total a pagar</span>
            <span className="text-2xl font-bold text-destructive">{currency(payment.amount)}</span>
          </div>
        </div>

        <Field label="Método de Pago">
          <SelectInput value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>Efectivo (Mostrador)</option>
            <option>Tarjeta de Débito/Crédito</option>
            <option>Transferencia</option>
            <option>MercadoPago</option>
          </SelectInput>
        </Field>

        <Field label="Número de Comprobante (Opcional)">
          <TextInput
            placeholder="Ej: #12345678"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </Field>
      </div>
    </Sheet>
  )
}

function DataLine({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

function Divider() {
  return <div className="my-2 border-t border-border" />
}
