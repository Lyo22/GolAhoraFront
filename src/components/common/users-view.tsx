"use client"

import { useState } from "react"
import type { Rol, User, UserRole } from "@/types"
import { Dialog } from "@/components/ui/dialog"
import { Topbar } from "@/components/topbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { UserPlus, Phone, Mail, Users as UsersIcon, Save, ShieldCheck, ShieldAlert, Upload, FileImage, Pencil, Loader2 } from "lucide-react"
import { useUsuarios, useUpdateUsuario } from "@/features/usuarios/hooks/useUsuariosQueries"

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "CLIENTE", label: "Cliente" },
  { value: "PROFESOR", label: "Profesor" },
  { value: "ENTRENADOR", label: "Entrenador" },
]
const roles: Record<number, string> = {
  1: "Cliente",
  2: "Empleado",
  3: "Admin",
};

const isCoachRole = (r: UserRole) => r === "PROFESOR" || r === "ENTRENADOR"

export function UsersView() {
  const { data, error } = useUsuarios()

  const [localUsers, setLocalUsers] = useState<User[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    direccion: "",
    rol: "CLIENTE" as UserRole,
    specialty: "",
    certification: "",
    certified: true,
  })

  const updateUsuario = useUpdateUsuario()

  const allUsers = data ?? [];
  const clientes = allUsers.filter((u) => u.rol === 1).length
  const empleados = allUsers.filter((u) => u.rol === 2).length

  const handleCreate = () => {
    const newUser: User = {
      nombre: form.nombre,
      email: form.email,
      telefono: form.telefono,
      direccion: form.direccion,
      rol: form.rol,
    }
    setLocalUsers((prev) => [...prev, newUser])
    setDialogOpen(false)
    setForm({ nombre: "", email: "", telefono: "", direccion: "", rol: "CLIENTE", specialty: "", certification: "", certified: true })
    toast.success(`${form.nombre} creado correctamente como ${ROLE_OPTIONS.find((o) => o.value === form.rol)?.label}`)
  }

  const openEdit = (user: User) => {
    setEditingUser(user)
    setForm({
      nombre: user.nombre,
      email: user.email,
      telefono: user.telefono ?? "",
      direccion: user.direccion ?? "",
      rol: user.rol as UserRole,
      specialty: "",
      certification: "",
      certified: true,
    })
    setDialogOpen(true)
  }

  const handleUpdate = () => {
    if (!editingUser?.id) return

    console.log(form.rol)
    updateUsuario.mutate(
      {
        id: editingUser.id,
        data: {
          nombre: form.nombre,
          email: form.email,
          telefono: form.telefono,
          direccion: form.direccion,
          rol: Number(form.rol),
        },
      },
      {
        onSuccess: () => {
          toast.success("Usuario actualizado correctamente")
          setDialogOpen(false)
          setEditingUser(null)
          resetForm()
        },
        onError: () => {
          toast.error("Error al actualizar el usuario")
        },
      },
    )
  }

  const resetForm = () => {
    setForm({ nombre: "", email: "", telefono: "", direccion: "", rol: "CLIENTE", specialty: "", certification: "", certified: true })
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingUser(null)
    resetForm()
  }

  return (
    <div className="flex h-full flex-col">
      <Topbar
        eyebrow="GESTIÓN DE CLIENTES"
        title="Usuarios"
        actions={
          <Button className="gap-2 rounded-full" onClick={() => setDialogOpen(true)}>
            <UserPlus className="h-4 w-4" />
            Nuevo Usuario
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total registrados" value={allUsers.length.toString()} accent="primary" />
          <StatCard label="Clientes" value={clientes.toString()} accent="chart2" />
          <StatCard label="Empleados" value={empleados.toString()} accent="chart4" />
          {/* <StatCard label="Con saldo deudor" value={deudores.toString()} accent="destructive" /> */}
        </div>

        {allUsers.length === 0 ? (
          <div className="flex w-full justify-center py-16">
            <span className="font-semibold text-foreground/50">No hay usuarios disponibles</span>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-semibold">Usuario</th>
                  <th className="px-5 py-3 font-semibold">Contacto</th>
                  <th className="px-5 py-3 font-semibold">Rol</th>
                  <th className="px-5 py-3 font-semibold">Localidad</th>
                  <th className="px-5 py-3 text-right font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((u) => (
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
                      <RoleBadge rol={u.rol as Rol} />
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{u.direccion ?? "—"}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => openEdit(u)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        title="Editar usuario"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        title={editingUser ? "Editar Usuario" : "Nuevo Usuario"}
        description={editingUser ? "Modificá los datos del usuario" : "Completá los datos para crear un nuevo usuario"}
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleCloseDialog}>
              Cancelar
            </Button>
            {editingUser ? (
              <Button className="flex-1 gap-2" onClick={handleUpdate} disabled={!form.nombre || !form.email || updateUsuario.isPending}>
                {updateUsuario.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Guardar Cambios
              </Button>
            ) : (
              <Button className="flex-1 gap-2" onClick={handleCreate} disabled={!form.nombre || !form.email}>
                <Save className="h-4 w-4" />
                Crear Usuario
              </Button>
            )}
          </div>
        }
      >
        <div className="flex flex-col gap-5">


          <div className="flex flex-col gap-2">
            <Label htmlFor="u-name">Nombre completo</Label>
            <Input id="u-name" placeholder="Ej: Juan Pérez" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="u-email">Email</Label>
            <Input id="u-email" type="email" placeholder="ejemplo@mail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="u-phone">Teléfono</Label>
            <Input id="u-phone" placeholder="+54 11 1234-5678" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="u-address">Dirección / Localidad</Label>
            <Input id="u-address" placeholder="Ej: Av. Siempre Viva 123" value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Rol</Label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(roles || {}).map(([key, opt]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setForm({ ...form, rol: key as UserRole })}
                  className={cn(
                    "rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors",
                    form.rol === key
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:bg-secondary",
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {isCoachRole(form.rol) && (
            <>
              <div className="border-t border-border pt-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Datos del {form.rol === "PROFESOR" ? "profesor" : "entrenador"}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="u-specialty">Especialidad</Label>
                <Input id="u-specialty" placeholder="Ej: Iniciación infantil" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} />
              </div>

              <div className="flex flex-col gap-2">
                <Label>Certificación (PNG)</Label>
                <label
                  htmlFor="u-cert-file"
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg border border-dashed px-4 py-3 transition-colors",
                    form.certification ? "border-primary bg-primary/5" : "border-input hover:border-muted-foreground",
                  )}
                >
                  {form.certification ? (
                    <FileImage className="h-5 w-5 text-primary" />
                  ) : (
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className={cn("text-sm", form.certification ? "font-medium text-foreground" : "text-muted-foreground")}>
                    {form.certification || "Hacé clic para subir el certificado"}
                  </span>
                </label>
                <input
                  id="u-cert-file"
                  type="file"
                  accept=".png,image/png"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) setForm({ ...form, certification: file.name })
                  }}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.certified}
                  onClick={() => setForm({ ...form, certified: !form.certified })}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
                    form.certified ? "bg-primary" : "bg-input",
                  )}
                >
                  <span className={cn("inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform", form.certified ? "translate-x-5" : "translate-x-0")} />
                </button>
                <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  {form.certified ? <ShieldCheck className="h-4 w-4 text-primary" /> : <ShieldAlert className="h-4 w-4 text-destructive" />}
                  {form.certified ? "Certificado" : "Sin certificar"}
                </span>
              </div>
            </>
          )}
        </div>
      </Dialog>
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

function RoleBadge({ rol }: { rol: Rol }) {
  const styles: Record<string, string> = {
    1: "bg-destructive/10 text-destructive",
    2: "bg-primary/10 text-primary",
    3: "bg-secondary text-muted-foreground",

  }
  const labels: Record<string, string> = {
    3: "Admin",
    2: "Empleado",
    1: "Cliente",
    PROFESOR: "Profesor",
    ENTRENADOR: "Entrenador",
  }
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", styles[rol] ?? "bg-secondary text-muted-foreground")}>
      {labels[rol] ?? rol}
    </span>
  )
}
