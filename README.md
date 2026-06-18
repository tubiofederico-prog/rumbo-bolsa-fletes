# Rumbo — Bolsa de Fletes Inteligente

Prototipo visual B2B premium tipo **"Uber de camiones / bolsa de fletes"** orientado al sector agroindustrial. Conecta empresas generadoras de carga con transportistas validados que toman fletes en tiempo real, reemplazando la operación basada en WhatsApp, planillas y coordinación manual.

> **Prototipo 100% visual** — sin backend, sin base de datos y sin autenticación real. Todos los datos son mockeados y todas las pantallas son navegables.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (gráficos)
- **lucide-react** (iconografía)

## Roles

Selector de perfil en la barra superior (persiste en `localStorage`):

- **Administrador de plataforma** — supervisa toda la operación.
- **Empresa generadora de carga** — publica y rastrea fletes.
- **Transportista** — toma fletes y gestiona su flota.

El dashboard y la navegación se adaptan al rol activo.

## Módulos (26 rutas)

Landing/login, dashboards por rol, bolsa de fletes (marketplace), publicación y detalle de flete, asignación automática (simulada), viajes, tracking en vivo, incidencias, gestión de usuarios (empresas, transportistas, choferes con alta y perfiles), flota, gestión documental, reputación, pagos y comisiones, reportes y analytics, notificaciones, configuración, auditoría y roadmap.

## Cómo correrlo

```bash
npm install
npm run dev
# http://localhost:3000
```

Build de producción:

```bash
npm run build && npm start
```

## Estructura

```
src/
├── app/
│   ├── page.tsx            # Landing / selector de rol
│   └── (app)/              # App con sidebar + topbar (AppShell)
│       ├── dashboard/      # Dashboard adaptativo por rol
│       ├── marketplace/    # Bolsa de fletes
│       ├── fletes/         # Publicar / detalle
│       ├── viajes/, tracking/, incidencias/
│       ├── usuarios/       # Empresas, transportistas, choferes
│       ├── flota/, documentos/, reputacion/
│       ├── pagos/, reportes/, auditoria/
│       └── configuracion/, notificaciones/, roadmap/
├── components/             # Design system (ui, Modal, charts, MapMock, Sidebar, Topbar)
└── lib/                    # data.ts (mock), types.ts, nav.ts
```

---

© 2026 Rumbo · Prototipo visual de demostración.
