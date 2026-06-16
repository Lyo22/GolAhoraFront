"use client"

import { transactions, currency, type Transaction } from "@/lib/utils/data"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowDownRight, ArrowUpRight, Banknote, CreditCard, Plus, Wallet } from "lucide-react"

export function CashView() {
  const ingresos = transactions.filter((t) => t.type === "ingreso").reduce((a, t) => a + t.amount, 0)
  const egresos = transactions.filter((t) => t.type === "egreso").reduce((a, t) => a + t.amount, 0)
  const balance = ingresos - egresos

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
          {/* Balance cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <BalanceCard label="Ingresos" value={currency(ingresos)} icon={ArrowUpRight} tone="up" />
            <BalanceCard label="Egresos" value={currency(egresos)} icon={ArrowDownRight} tone="down" />
            <BalanceCard label="Balance en caja" value={currency(balance)} icon={Wallet} tone="neutral" />
          </div>

          {/* Transactions */}
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="font-bold text-foreground">Movimientos de hoy</h3>
              <span className="text-sm text-muted-foreground">{transactions.length} registros</span>
            </div>
            <ul>
              {transactions.map((t) => (
                <TransactionRow key={t.id} t={t} />
              ))}
            </ul>
          </div>
        </div>

        {/* Methods breakdown */}
        <aside className="hidden w-72 shrink-0 flex-col gap-4 xl:flex">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-bold text-foreground">Cierre de caja</h3>
            <p className="mt-1 text-xs text-muted-foreground">Turno Tarde · Pedro López</p>
            <div className="mt-4 flex flex-col gap-3">
              <MethodRow icon={Banknote} label="Efectivo" value={currency(6500)} />
              <MethodRow icon={CreditCard} label="Tarjeta" value={currency(12000)} />
              <MethodRow icon={Wallet} label="Transferencia" value={currency(18000)} />
              <MethodRow icon={Wallet} label="MercadoPago" value={currency(9000)} />
            </div>
            <Button className="mt-5 w-full rounded-lg">Cerrar caja del turno</Button>
          </div>
        </aside>
      </div>
    </div>
  )
}

function BalanceCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string
  value: string
  icon: typeof Wallet
  tone: "up" | "down" | "neutral"
}) {
  const styles = {
    up: "bg-primary/10 text-primary",
    down: "bg-destructive/10 text-destructive",
    neutral: "bg-chart-2/10 text-chart-2",
  }[tone]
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

function TransactionRow({ t }: { t: Transaction }) {
  const isIncome = t.type === "ingreso"
  return (
    <li className="flex items-center gap-4 border-b border-border px-5 py-4 last:border-0">
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          isIncome ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive",
        )}
      >
        {isIncome ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
      </span>
      <div className="flex-1">
        <p className="font-semibold text-foreground">{t.concept}</p>
        <p className="text-sm text-muted-foreground">
          {t.client} · {t.method}
        </p>
      </div>
      <div className="text-right">
        <p className={cn("font-bold", isIncome ? "text-primary" : "text-destructive")}>
          {isIncome ? "+" : "−"} {currency(t.amount)}
        </p>
        <p className="text-xs text-muted-foreground">{t.time}</p>
      </div>
    </li>
  )
}

function MethodRow({ icon: Icon, label, value }: { icon: typeof Wallet; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  )
}
