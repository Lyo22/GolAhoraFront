"use client"

import { useMemo } from "react"
import { usePagos } from "@/features/pagos/hooks/usePagosQueries"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowDownRight, ArrowUpRight, Banknote, CreditCard, Plus, Wallet } from "lucide-react"
import type { Pago } from "@/types"

const METODO_LABELS: Record<string, { label: string; icon: typeof Banknote }> = {
  efectivo: { label: "Efectivo", icon: Banknote },
  tarjeta: { label: "Tarjeta", icon: CreditCard },
  transferencia: { label: "Transferencia", icon: Wallet },
  mercadopago: { label: "MercadoPago", icon: Wallet },
}

function currency(n: number) {
  return "$ " + n.toLocaleString("es-AR")
}

export function CashView() {
  const { data: pagosData, isLoading } = usePagos()
  const pagos = useMemo(() => {
    const all = pagosData?.data ?? []
    return all.filter((p) => p.estado === "completado")
  }, [pagosData])

  const ingresos = pagos.reduce((a, p) => a + p.monto, 0)
  const egresos = 0
  const balance = ingresos - egresos

  const byMetodo = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of pagos) {
      map.set(p.metodo, (map.get(p.metodo) ?? 0) + p.monto)
    }
    return map
  }, [pagos])

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="MOVIMIENTOS DEL DÍA"
        title="Caja y Cobros"
        actions={
          <>
            <Button variant="outline" className="gap-2 rounded-full bg-transparent">
              <ArrowDownRight className="h-4 w-4" />
              Registrar Egreso
            </Button>
            <Button className="gap-2 rounded-full">
              <Plus className="h-4 w-4" />
              Nuevo Cobro
            </Button>
          </>
        }
      />

      <div className="flex flex-1 gap-6 overflow-hidden p-8">
        <div className="flex flex-1 flex-col gap-6 overflow-y-auto">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <BalanceCard label="Ingresos" value={currency(ingresos)} icon={ArrowUpRight} tone="up" />
            <BalanceCard label="Egresos" value={currency(egresos)} icon={ArrowDownRight} tone="down" />
            <BalanceCard label="Balance en caja" value={currency(balance)} icon={Wallet} tone="neutral" />
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="font-bold text-foreground">Cobros registrados</h3>
              <span className="text-sm text-muted-foreground">{pagos.length} registros</span>
            </div>
            {isLoading ? (
              <div className="flex items-center justify-center py-12 text-sm text-muted-foreground">
                Cargando cobros...
              </div>
            ) : pagos.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-sm text-muted-foreground">
                No hay cobros registrados
              </div>
            ) : (
              <ul>
                {pagos.map((p) => (
                  <PagoRow key={p.id} pago={p} />
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="hidden w-72 shrink-0 flex-col gap-4 xl:flex">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold text-foreground">Resumen por método</h3>
            <p className="mt-1 text-xs text-muted-foreground">{pagos.length} cobros</p>
            <div className="mt-4 flex flex-col gap-3">
              {Array.from(byMetodo.entries()).map(([metodo, monto]) => {
                const info = METODO_LABELS[metodo] ?? { label: metodo, icon: Wallet }
                const Icon = info.icon
                return (
                  <div key={metodo} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon className="h-4 w-4" />
                      {info.label}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{currency(monto)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function BalanceCard({ label, value, icon: Icon, tone }: { label: string; value: string; icon: typeof Wallet; tone: "up" | "down" | "neutral" }) {
  const styles = { up: "bg-primary/10 text-primary", down: "bg-destructive/10 text-destructive", neutral: "bg-chart-2/10 text-chart-2" }[tone]
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", styles)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-foreground">{value}</p>
    </div>
  )
}

function PagoRow({ pago }: { pago: Pago }) {
  return (
    <li className="flex items-center gap-4 border-b border-border px-5 py-4 last:border-0">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        <ArrowUpRight className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <p className="font-semibold text-foreground">Reserva #{pago.reservaId.slice(0, 8)}</p>
        <p className="text-sm text-muted-foreground">
          {METODO_LABELS[pago.metodo]?.label ?? pago.metodo} · {pago.fecha ? new Date(pago.fecha).toLocaleDateString("es-AR") : "—"}
        </p>
      </div>
      <div className="text-right">
        <p className="font-bold text-primary">+ {currency(pago.monto)}</p>
      </div>
    </li>
  )
}
