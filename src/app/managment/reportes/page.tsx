"use client"

import { useDashboardData } from "@/features/dashboard/hooks/useDashboardQueries"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts"
import { Download, DollarSign, Calendar, Users, Target, TrendingUp, BarChart3, Loader2 } from "lucide-react"

const METRIC_CONFIG = [
  { key: "ingresosMenuales" as const, label: "Ingresos mensuales", icon: DollarSign, prefix: "$ " },
  { key: "reservasDelMes" as const, label: "Reservas del mes", icon: Calendar, prefix: "" },
  { key: "clientesActivos" as const, label: "Clientes activos", icon: Users, prefix: "" },
  { key: "tasaOcupacion" as const, label: "Ocupación promedio", icon: Target, suffix: "%" },
]

export default function ReportesPage() {
  const { data: dashboard, isLoading } = useDashboardData()

  const metrics = dashboard?.metrics
  const reservasPorDia = dashboard?.reservasPorDia ?? []
  const ocupacionPorCancha = dashboard?.ocupacionPorCancha ?? []

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="FINANZAS"
        title="Reportes"
        actions={
          <Button className="gap-2 rounded-full">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {METRIC_CONFIG.map((cfg) => {
                const Icon = cfg.icon
                const raw = metrics ? metrics[cfg.key] : 0
                const value = cfg.prefix
                  ? cfg.prefix + Number(raw).toLocaleString("es-AR")
                  : cfg.suffix
                    ? raw + cfg.suffix
                    : String(raw)
                return (
                  <div key={cfg.key} className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{cfg.label}</span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-foreground">{value}</p>
                    <div className="mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs text-muted-foreground">vs mes anterior</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-foreground">Reservas por día</h3>
                </div>
                {reservasPorDia.length > 0 ? (
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={reservasPorDia}>
                        <XAxis dataKey="fecha" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Bar dataKey="reservas" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-lg bg-secondary/30">
                    <BarChart3 className="h-10 w-10 text-muted-foreground" />
                    <p className="ml-2 text-sm text-muted-foreground">Sin datos</p>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-foreground">Ocupación por cancha</h3>
                </div>
                {ocupacionPorCancha.length > 0 ? (
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ocupacionPorCancha} layout="vertical">
                        <XAxis type="number" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                        <YAxis dataKey="cancha" type="category" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={100} />
                        <Tooltip />
                        <Bar dataKey="ocupacion" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-lg bg-secondary/30">
                    <BarChart3 className="h-10 w-10 text-muted-foreground" />
                    <p className="ml-2 text-sm text-muted-foreground">Sin datos</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
