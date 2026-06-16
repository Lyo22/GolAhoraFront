# AGENT.md - Frontend Sistema de Reserva de Canchas

## Objetivo

Desarrollar únicamente el frontend de una plataforma moderna de reservas de canchas deportivas.

El backend ya existe y expone una API REST.

La aplicación debe consumir la API existente y enfocarse en:

* Experiencia de usuario.
* Diseño moderno.
* Responsive Design.
* Gestión de estados.
* Autenticación JWT.
* Dashboards.
* Visualización de datos.

No generar backend ni base de datos.

---

# Stack Tecnológico Obligatorio

* NextJS
* TypeScript
* TailwindCSS
* Tailwind-merge
* tw-animate-css
* Shadcn/UI
* React Query (TanStack Query)
* Axios
* React Hook Form
* Zod

* Recharts
* Lucide Icons

---

# Diseño UI/UX

Inspiración visual:

* Airbnb
* Booking
* Stripe Dashboard
* Linear
* Vercel

Características:

* Diseño moderno
* Espaciados amplios
* Cards elegantes
* Animaciones suaves
* Skeleton Loaders
* Estados vacíos
* Toast Notifications
* Mobile First
* Responsive

Utilizar una paleta profesional deportiva.

---

# Roles del Sistema

## Cliente

### Acceso

* Registro
* Login
* Recuperación de contraseña

### Funcionalidades

#### Inicio

Mostrar:

* Próximas reservas
* Canchas destacadas
* Promociones
* Accesos rápidos

#### Explorar Canchas

Grid de tarjetas.

Cada tarjeta debe mostrar:

* Imagen
* Nombre
* Tipo
* Precio por hora
* Disponibilidad

Botón:

"Reservar"

---

### Flujo de Reserva

Implementar wizard de 4 pasos.

#### Paso 1

Seleccionar cancha.

#### Paso 2

Seleccionar fecha.

Calendario moderno.

#### Paso 3

Seleccionar horario.

Mostrar únicamente horarios disponibles.

#### Paso 4

Confirmación.

Mostrar resumen:

* Cancha
* Fecha
* Horario
* Precio

Botón:

Confirmar Reserva

---

### Mis Reservas

Tabla responsive.

Filtros:

* Pendientes
* Confirmadas
* Canceladas
* Finalizadas

Acciones:

* Ver detalle
* Cancelar reserva

---

### Perfil

* Datos personales
* Cambio de contraseña
* Historial de actividad

---

# Empleado

Crear panel administrativo operativo.

Sidebar fija.

Opciones:

* Dashboard
* Usuarios
* Canchas
* Reservas
* Horarios
* Pagos

---

## Gestión de Usuarios

Tabla con:

* Nombre
* Email
* Rol
* Estado

Acciones:

* Crear
* Editar
* Eliminar
* Buscar
* Filtrar

---

## Gestión de Canchas

Vista tipo dashboard.

Acciones:

* Crear cancha
* Editar cancha
* Eliminar cancha
* Cambiar estado

---

## Gestión de Reservas

Tabla avanzada.

Filtros:

* Fecha
* Estado
* Cancha

Acciones:

* Crear
* Editar
* Cancelar
* Consultar

---

## Gestión de Horarios

CRUD completo.

Calendario visual.

---

## Gestión de Pagos

Tabla con:

* Cliente
* Reserva
* Fecha
* Estado
* Monto

Acciones:

* Consultar
* Registrar
* Anular

---

# Administrador

Dashboard ejecutivo.

---

## Dashboard Principal

Mostrar métricas mediante cards.

### KPIs

* Reservas del día
* Reservas del mes
* Ingresos mensuales
* Clientes activos
* Tasa de ocupación

---

## Gráficos

Utilizar Recharts.

### Gráfico 1

Reservas por día.

### Gráfico 2

Ingresos mensuales.

### Gráfico 3

Ocupación por cancha.

### Gráfico 4

Métodos de pago.

---

# Arquitectura Frontend

## Estructura

src/

app/

components/

features/

services/

hooks/

lib/

types/

providers/

store/

---

## Features

features/

auth/

reservas/

usuarios/

canchas/

pagos/

dashboard/

---

# Consumo API

Toda comunicación debe realizarse mediante:

services/api.ts

Utilizar:

* Axios
* Interceptors
* Refresh Token
* Manejo global de errores

---

# Autenticación

Implementar:

* JWT Authentication
* Protected Routes
* Role Based Access

Roles:

* ADMIN
* EMPLEADO
* CLIENTE

Redireccionar según rol después del login.

---

# Componentes Reutilizables

Crear:

* DataTable
* SearchBar
* Filters
* Pagination
* Sidebar
* Navbar
* DashboardCard
* LoadingSkeleton
* ConfirmDialog
* EmptyState
* CalendarSelector
* TimeSelector

---

# Experiencia de Usuario

Implementar:

* Skeleton Loading
* Error Boundaries
* Toast Notifications
* Optimistic Updates
* Loading States
* Empty States
* Confirmaciones antes de eliminar

---

# Entregable Esperado

Generar una aplicación frontend completa, moderna y profesional, lista para conectarse a una API REST existente.

La experiencia debe ser similar a una combinación entre Booking, Airbnb y Stripe Dashboard.

Priorizar:

1. Diseño moderno.
2. Excelente UX.
3. Componentes reutilizables.
4. Código escalable.
5. Responsive Design.
6. Accesibilidad.
7. Rendimiento.
