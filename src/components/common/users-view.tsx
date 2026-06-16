"use client"

import { users } from "@/lib/utils/data"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { UserPlus, Phone, Mail, Users as UsersIcon } from "lucide-react"
import { useUsuarios } from "@/features/usuarios/hooks/useUsuariosQueries"

export function UsersView() {
  const {data, error} = useUsuarios();
  console.log({usuarios: data})
  const usersData = data?.data ?? [];
  const clientes = usersData?.filter((u) => u.rol === "CLIENTE" ).length ?? 0
  const empleados = usersData?.filter((u) => u.rol === "EMPLEADO" ).length ?? 0
  const deudores = users.filter((u) => u.balance < 0).length
 
  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="GESTIÓN DE CLIENTES"
        title="Usuarios"
        actions={
          <Button className="gap-2 rounded-full">
            <UserPlus className="h-4 w-4" />
            Nuevo Usuario
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total registrados" value={usersData?.length.toString()} accent="primary" />
          <StatCard label="Clientes" value={clientes?.toString()} accent="chart2" />
          <StatCard label="Empelados" value={empleados?.toString()} accent="chart4" />
          <StatCard label="Con saldo deudor" value={deudores.toString()} accent="destructive" />
        </div>

        {/* Table */}

                 {
                 
                 usersData?.length == 0  ?
              <div className="inset-0 flex w-full h-full justify-center content-center">
                   <span className="font-semibold text-foreground/50 text-center ">No hay usuarios disponibles</span>
              </div>
                :
                <>
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Cliente</th>
                <th className="px-5 py-3 font-semibold">Contacto</th>
                <th className="px-5 py-3 font-semibold">Tipo</th>
                {/* <th className="px-5 py-3 text-center font-semibold">Reservas</th>
                <th className="px-5 py-3 text-right font-semibold">Saldo</th> */}
                <th className="px-5 py-3 font-semibold">Localidad</th>
              </tr>
            </thead>
            <tbody>

        
              {usersData?.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0 transition-colors hover:bg-secondary/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {u.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </div>
                      <span className="font-semibold text-foreground">{u.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                       {u.telefono ?? "No disponible"}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {u.email}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <TypeBadge type={u.rol ?? "-"} />
                  </td>
                  {/* <td className="px-5 py-4 text-center font-semibold text-foreground">{u.reservations}</td> */}
                  {/* <td
                    className={cn(
                      "px-5 py-4 text-right font-bold",
                      u.balance < 0 ? "text-destructive" : u.balance > 0 ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {u.balance === 0 ? "—" : currency(u.balance)}
                  </td> */}
                  <td className="px-5 py-4 text-muted-foreground">{u.direccion}</td>
                </tr>
              ))}
            </tbody>
          </table>

        
        </div>
                
                </>
              }
    
       
      </div>
    </div>
  )
}

function StatCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  const map: Record<string, string> = {
    primary: "text-primary",
    chart2: "text-chart-2",
    chart4: "text-chart-4",
    destructive: "text-destructive",
  }
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <UsersIcon className="h-4 w-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={cn("mt-2 text-3xl font-bold", map[accent])}>{value}</p>
    </div>
  )
}

function TypeBadge({ type }: { type: "CLIENTE" | "EMPLEADO" | "ADMIN" }) {
  const styles: Record<string, string> = {
    Socio: "bg-primary/10 text-primary",
    Ocasional: "bg-secondary text-secondary-foreground",
    Equipo: "bg-chart-4/10 text-chart-4",
  }
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", styles[type])}>{type}</span>
  )
}
