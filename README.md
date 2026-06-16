# GolAhora - Frontend de Reserva de Canchas Deportivas

Plataforma moderna para reservas de canchas deportivas construida con Next.js, TypeScript y Tailwind CSS.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 15 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + Tailwind Merge
- **UI Components**: Shadcn/UI
- **Gestión de Estado**: TanStack Query (React Query)
- **Formularios**: React Hook Form + Zod (validación)
- **HTTP Client**: Axios con interceptores
- **Gráficos**: Recharts
- **Iconos**: Lucide React
- **Notificaciones**: Sonner
- **Auth**: JWT con Next Auth

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
├── components/            
│   ├── ui/               # Componentes base reutilizables
│   └── common/           # Componentes comunes (Navbar, Sidebar, etc)
├── features/             # Features/módulos por dominio
│   ├── auth/            # Autenticación
│   ├── canchas/         # Gestión de canchas
│   ├── reservas/        # Gestión de reservas
│   ├── usuarios/        # Gestión de usuarios
│   ├── pagos/           # Gestión de pagos
│   └── dashboard/       # Dashboards
├── services/            # Servicios de API
├── hooks/               # Custom hooks
├── lib/                 # Utilidades y helpers
│   └── utils/          # Funciones de utilidad
├── types/               # Tipos TypeScript
├── providers/           # Context providers
├── store/               # State management
├── middleware/          # Middleware (protección de rutas)
└── constants/           # Constantes de la app
```

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repo-url>
cd golahorafront
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
```

Editar `.env.local` con:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

## 🚀 Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🏗️ Build para Producción

```bash
npm run build
npm start
```

## 📋 Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Compila para producción
- `npm start` - Inicia servidor de producción
- `npm run lint` - Ejecuta ESLint
- `npm run type-check` - Verifica tipos TypeScript

## 🔐 Autenticación

### Roles del Sistema
- **ADMIN**: Acceso total al sistema
- **EMPLEADO**: Gestión operativa de canchas y reservas
- **CLIENTE**: Reservas y consulta de canchas

### Flujo de Autenticación
1. Login con JWT
2. Token almacenado en localStorage
3. Refresh token automático
4. Redirección según rol después del login

## 📱 Responsivo

La aplicación está optimizada para:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)

## 🎨 Temas y Colores

Paleta profesional deportiva:
- Primary: Azul cielo (#0ea5e9)
- Secondary: Púrpura (#a855f7)
- Utiliza Tailwind CSS para consistencia

## 🚦 Características Principales

### Cliente
- ✅ Registro e login
- ✅ Explorar canchas
- ✅ Wizard de 4 pasos para reservar
- ✅ Gestión de mis reservas
- ✅ Perfil de usuario

### Empleado
- ✅ Dashboard operativo
- ✅ Gestión de usuarios
- ✅ Gestión de canchas
- ✅ Gestión de reservas
- ✅ Gestión de horarios
- ✅ Gestión de pagos

### Admin
- ✅ Dashboard ejecutivo
- ✅ Métricas KPI
- ✅ Gráficos de rendimiento

## 🔄 Integración con API

Todos los servicios están centralizados en:
- `src/services/api.ts` - Cliente HTTP con interceptores
- `src/features/*/services/` - Servicios específicos por dominio

### Ejemplo de uso:

```typescript
import { canchasService } from "@/features/canchas/services/canchaSService";

const canchas = await canchasService.getAll(1, 10);
```

## 📦 Componentes Reutilizables

### Componentes UI
- Button
- Input
- Card
- Modal/Dialog
- Table
- Pagination
- Loading Skeleton
- Toast Notifications
- Empty State

### Componentes Feature
- DataTable
- SearchBar
- Filters
- Sidebar
- Navbar
- DashboardCard
- CalendarSelector
- TimeSelector
- ConfirmDialog

## 🎯 Próximos Pasos

1. Implementar componentes UI detallados
2. Crear páginas de features (auth, canchas, reservas, etc)
3. Integrar con API real
4. Implementar manejo de errores global
5. Optimizar rendimiento
6. Tests E2E

## 📝 Notas

- Asegurar que el backend API está ejecutándose en el puerto correcto
- Las rutas protegidas redirigen a login si no está autenticado
- Los tokens JWT se almacenan en localStorage
- Implementar HTTPS en producción

## 📞 Soporte

Para reportar issues o sugerencias, abrir un issue en el repositorio.

---

**Última actualización**: Junio 2024
**Versión**: 0.1.0
