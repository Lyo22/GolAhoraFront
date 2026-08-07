"use client"

import { useState, useMemo } from "react"
import { useAuth, useReverification, useUser } from "@clerk/nextjs"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { useUsuario, useUpdateProfile, useChangePassword } from "@/features/usuarios/hooks/useUsuariosQueries"
import { useUserReservas } from "@/features/reservas/hooks/useReservasQueries"
import { useEquiposByUsuario } from "@/features/equipos/hooks/useEquiposQueries"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Sheet } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Save,
  X,
  Pencil,
  Calendar,
  Clock,
  DollarSign,
  CalendarCheck,
  FileText,
  Loader2,
  LogOut,
  ChevronRight,
  Eye,
} from "lucide-react"
import { Estado, Rol } from "@/types"
import type { Reserva } from "@/types"

type Section = "perfil" | "reservas" | "inscripciones"

const ROL_LABEL: Record<Rol, string> = {
  [Rol.Admin]: "Administrador",
  [Rol.Empleado]: "Empleado",
  [Rol.Cliente]: "Cliente",
}

const RESERVA_STATUS: Record<Estado, { label: string; badge: string }> = {
  [Estado.Pendiente]: { label: "Pendiente", badge: "bg-chart-5/10 text-chart-5" },
  [Estado.Confirmada]: { label: "Confirmada", badge: "bg-primary/10 text-primary" },
  [Estado.Cancelada]: { label: "Cancelada", badge: "bg-destructive/10 text-destructive" },
  [Estado.Finalizada]: { label: "Finalizada", badge: "bg-muted text-muted-foreground" },
}

const NAV_ITEMS: { key: Section; label: string; icon: typeof User; count?: number }[] = [
  { key: "perfil", label: "Mi Perfil", icon: User },
  { key: "reservas", label: "Mis Reservas", icon: CalendarCheck },
  { key: "inscripciones", label: "Inscripciones", icon: FileText },
]

export default function PerfilPage() {
  const { signOut } = useAuth()
  const { data: user, isLoading: loadingCurrent } = useCurrentUser()
  const {user: clerkUser} = useUser();
  const { data: fullUser } = useUsuario(user?.id ?? "")

  const { mutate: updateProfile, isPending: updating } = useUpdateProfile()

  const { data: reservasData, isLoading: loadingReservas } = useUserReservas(user?.id ?? "")
  const reservas = reservasData?.data ?? []
  const { data: equipos, isLoading: loadingEquipos } = useEquiposByUsuario(user?.id ?? "")

  const [section, setSection] = useState<Section>("perfil")
  const [editing, setEditing] = useState(false)
  const [selectedReserva, setSelectedReserva] = useState<Reserva | null>(null)
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", direccion: "" })
  const [pwdForm, setPwdForm] = useState({ current: "", newPwd: "", confirm: "" })

  const stats = useMemo(() => {
    const total = reservas.length
    const confirmadas = reservas.filter((r) => r.estado === Estado.Confirmada).length
    const pendientes = reservas.filter((r) => r.estado === Estado.Pendiente).length
    const canceladas = reservas.filter((r) => r.estado === Estado.Cancelada).length
    const totalGastado = reservas
      .filter((r) => r.estado === Estado.Confirmada || r.estado === Estado.Finalizada)
      .reduce((sum, r) => sum + (r.precioTotal ?? 0), 0)
    return { total, confirmadas, pendientes, canceladas, totalGastado }
  }, [reservas])

  const startEditing = () => {
    setForm({
      nombre: fullUser?.nombre ?? user?.nombre ?? "",
      email: fullUser?.email ?? user?.email ?? "",
      telefono: fullUser?.telefono ?? "",
      direccion: fullUser?.direccion ?? "",
    })
    setEditing(true)
  }

  const saveProfile = () => {
    if (!user?.id) return

 
    updateProfile(
      { id: user.id, data: { nombre: form.nombre, email: form.email, telefono: form.telefono, direccion: form.direccion } },
      { onSuccess: () => { toast.success("Perfil actualizado"); setEditing(false) }, onError: () => toast.error("Error al actualizar") },
    )
  }
 
const changePassword = async () => {
  if (!clerkUser) return;

try {
    await clerkUser.updatePassword({
    currentPassword: pwdForm.current,
    newPassword: pwdForm.newPwd,
    signOutOfOtherSessions: true,
  });

  setPwdForm({
    current: "",
    newPwd: "",
    confirm: "",
  });

 toast.success("Contraseña actualizada correctamente");
  } catch (err: any) {
    console.error(err);
    toast.error(
      err.errors?.[0]?.longMessage ??
      err.errors?.[0]?.message ??
      "Ocurrió un error al cambiar la contraseña"
    );
    // Si quieres realizar alguna otra acción, puedes hacerlo aquí.
    throw err; // recomendable para que useReverification también pueda manejarlo cuando corresponda
  }
};

const handleChangePassword = useReverification(async () => {

  if (!user?.id) return;

  if (pwdForm.newPwd !== pwdForm.confirm) {
    toast.error("Las contraseñas no coinciden");
    return;
  }

  if (pwdForm.newPwd.length < 6) {
    toast.error("La contraseña debe tener al menos 6 caracteres");
    return;
  }

  await changePassword();

 
});








  if (loadingCurrent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Fixed header */}
    
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-4">
       <span className="text-lg">
         Mi Perfil
       </span>
        <ThemeToggle />
      </header>

      {/* Body: sidebar + content */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 pt-[57px] px-6">
        {/* Sidebar */}
        <aside className="flex w-72 shrink-0 flex-col content-center  pt-[57px] border-border border-l border-l-transparent">
       

          <nav className="flex-1 p-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = section === item.key
              const count = item.key === "reservas" ? stats.total : undefined
              return (
                <button
                  key={item.key}
                  onClick={() => setSection(item.key)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {count !== undefined && (
                    <span className={cn(
                      "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold",
                      isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-secondary text-muted-foreground",
                    )}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          <div className="border-t border-border p-3 ">
            <button
              onClick={() => signOut()}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex flex-col flex-1 min-w-0 pt-[47px]">
          <div className="flex-1 overflow-y-auto p-6">
          {section === "perfil" && (
            <div className="mx-auto max-w-5xl">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="flex flex-col gap-6 lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                            {(user?.nombre ?? "U").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                          </div>
                          <div>
                            <CardTitle>{user?.nombre ?? "Cargando..."}</CardTitle>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Mail className="h-3.5 w-3.5" />
                              {user?.email}
                            </div>
                          </div>
                        </div>
                        <Badge variant={user?.rol === Rol.Admin ? "default" : user?.rol === Rol.Empleado ? "secondary" : "outline"}>
                          {user?.rol ? ROL_LABEL[user?.rol] : user?.rol}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {editing ? (
                        <div className="flex flex-col gap-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FieldEdit label="Nombre completo" id="nombre" value={form.nombre} onChange={(v) => setForm({ ...form, nombre: v })} />
                            <FieldEdit label="Email" id="email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                            <FieldEdit label="Teléfono" id="telefono" value={form.telefono} onChange={(v) => setForm({ ...form, telefono: v })} />
                            <FieldEdit label="Dirección" id="direccion" value={form.direccion} onChange={(v) => setForm({ ...form, direccion: v })} />
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <InfoRow icon={User} label="Nombre" value={fullUser?.nombre ?? user?.nombre} />
                          <InfoRow icon={Mail} label="Email" value={fullUser?.email ?? user?.email} />
                          <InfoRow icon={Phone} label="Teléfono" value={fullUser?.telefono ?? "No registrado"} />
                          <InfoRow icon={MapPin} label="Dirección" value={fullUser?.direccion ?? "No registrada"} />
                        </div>
                      )}
                    </CardContent>
                    <CardFooter>
                      {editing ? (
                        <div className="flex w-full gap-2">
                          <Button variant="outline" className="flex-1 gap-2" onClick={() => setEditing(false)}>
                            <X className="h-4 w-4" /> Cancelar
                          </Button>
                          <Button className="flex-1 gap-2" onClick={saveProfile} disabled={updating}>
                            {updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            Guardar cambios
                          </Button>
                        </div>
                      ) : (
                        <Button variant="outline" className="gap-2" onClick={startEditing}>
                          <Pencil className="h-4 w-4" /> Editar perfil
                        </Button>
                      )}
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                          <Lock className="h-4 w-4" />
                        </div>
                        <CardTitle>Cambiar contraseña</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-4">
                        <FieldEdit label="Contraseña actual" id="current" type="password" value={pwdForm.current} onChange={(v) => setPwdForm({ ...pwdForm, current: v })} />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <FieldEdit label="Nueva contraseña" id="newPwd" type="password" value={pwdForm.newPwd} onChange={(v) => setPwdForm({ ...pwdForm, newPwd: v })} />
                          <FieldEdit label="Confirmar contraseña" id="confirm" type="password" value={pwdForm.confirm} onChange={(v) => setPwdForm({ ...pwdForm, confirm: v })} />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      
                      <Button className="gap-2" onClick={handleChangePassword} disabled={!pwdForm.current || !pwdForm.newPwd || !pwdForm.confirm}>
                        {/* {changingPwd ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} */}
                        Cambiar contraseña
                      </Button>
                    </CardFooter>
                  </Card>
                </div>

                <div className="flex flex-col gap-6">
                  <Card>
                    <CardHeader><CardTitle>Estadísticas</CardTitle></CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-4">
                        <StatItem label="Total reservas" value={stats.total} />
                        <StatItem label="Confirmadas" value={stats.confirmadas} tone="primary" />
                        <StatItem label="Pendientes" value={stats.pendientes} tone="chart-5" />
                        <StatItem label="Canceladas" value={stats.canceladas} tone="destructive" />
                        <div className="border-t border-border pt-4">
                          <StatItem label="Total gastado" value={`$${stats.totalGastado.toLocaleString("es-AR")}`} tone="primary" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle>Cuenta</CardTitle></CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Rol</span>
                          <Badge variant={user?.rol === Rol.Admin ? "default" : user?.rol === Rol.Empleado ? "secondary" : "outline"}>
                            {user?.rol ? ROL_LABEL[user?.rol] : user?.rol}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Miembro desde</span>
                          <span className="font-medium text-foreground">
                            {fullUser?.createdAt ? new Date(fullUser.createdAt).toLocaleDateString("es-AR") : "—"}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {section === "reservas" && (
            <div className="mx-auto max-w-5xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-foreground">Mis Reservas</h2>
                  <p className="text-sm text-muted-foreground">{stats.total} reservas registradas</p>
                </div>
              </div>

              {loadingReservas ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : reservas.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
                  <Calendar className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-sm font-medium text-foreground">Sin reservas</p>
                  <p className="text-xs text-muted-foreground">No tenés reservas registradas aún.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {reservas.map((r) => {
                    const st = RESERVA_STATUS[r.estado] ?? { label: "Desconocido", badge: "bg-muted text-muted-foreground" }
                    return (
                      <button
                        key={r.id}
                        onClick={() => setSelectedReserva(r)}
                        className="group flex w-full items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{r.fecha}</span>
                            <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", st.badge)}>
                              {st.label}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {r.horaInicio} - {r.horaFin}</span>
                            <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> ${(r.precioTotal ?? 0).toLocaleString("es-AR")}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {section === "inscripciones" && (
            <div className="mx-auto max-w-5xl">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-foreground">Inscripciones</h2>
                <p className="text-sm text-muted-foreground">Torneos, clases y actividades</p>
              </div>

              {loadingEquipos ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : !equipos || equipos.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
                  <FileText className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-sm font-medium text-foreground">Sin inscripciones activas</p>
                  <p className="mt-1 text-xs text-muted-foreground">Las inscripciones a torneos y clases aparecerán acá.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {equipos.map((eq) => (
                    <div key={eq.id} className="rounded-xl border border-border bg-card p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-foreground">{eq.nombre}</p>
                          {eq.categoria && (
                            <p className="text-xs text-muted-foreground">{eq.categoria}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Reservation detail sheet */}
      <Sheet
        open={selectedReserva !== null}
        onClose={() => setSelectedReserva(null)}
        title="Detalle de reserva"
        description={selectedReserva ? `${selectedReserva.fecha} · ${selectedReserva.horaInicio} - ${selectedReserva.horaFin}` : undefined}
      >
        {selectedReserva && (
          <div className="flex flex-col gap-5">
            <div className="rounded-xl border border-border bg-secondary/40 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Estado</span>
                <span className={cn("rounded-full px-3 py-1 text-xs font-bold", RESERVA_STATUS[selectedReserva.estado]?.badge)}>
                  {RESERVA_STATUS[selectedReserva.estado]?.label ?? "Desconocido"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Fecha</span>
                <p className="mt-1 font-semibold text-foreground">{selectedReserva.fecha}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Horario</span>
                <p className="mt-1 font-semibold text-foreground">{selectedReserva.horaInicio} - {selectedReserva.horaFin}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Importe</span>
                <p className="mt-1 font-semibold text-foreground">${(selectedReserva.precioTotal ?? 0).toLocaleString("es-AR")}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Identificador</span>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-foreground">#{selectedReserva.id.slice(0, 8)}</p>
              </div>
            </div>

            {selectedReserva.notas && (
              <div className="rounded-lg border border-border p-4">
                <span className="text-xs text-muted-foreground">Notas</span>
                <p className="mt-1 text-sm text-foreground">{selectedReserva.notas}</p>
              </div>
            )}
          </div>
        )}
      </Sheet>
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof User; label: string; value?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-secondary/40 p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value ?? "—"}</p>
      </div>
    </div>
  )
}

function FieldEdit({ label, id, type = "text", value, onChange }: { label: string; id: string; type?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

function StatItem({ label, value, tone }: { label: string; value: string | number; tone?: "primary" | "chart-5" | "destructive" }) {
  const colors = tone === "primary" ? "bg-primary/10 text-primary" : tone === "chart-5" ? "bg-chart-5/10 text-chart-5" : tone === "destructive" ? "bg-destructive/10 text-destructive" : "bg-secondary text-foreground"
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("rounded-lg px-3 py-1 text-sm font-bold", colors)}>{value}</span>
    </div>
  )
}
