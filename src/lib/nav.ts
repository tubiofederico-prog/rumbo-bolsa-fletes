import type { Role } from "./types";

export interface NavItem {
  label: string;
  href: string;
  icon: string; // lucide icon name
  roles: Role[];
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

const A: Role[] = ["admin"];
const ALL: Role[] = ["admin", "empresa", "transportista"];

export const navGroups: NavGroup[] = [
  {
    title: "Operación",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard", roles: ALL },
      { label: "Bolsa de fletes", href: "/marketplace", icon: "PackageSearch", roles: ALL },
      { label: "Publicar flete", href: "/fletes/nuevo", icon: "Plus", roles: ["admin", "empresa"] },
      { label: "Asignación automática", href: "/asignacion", icon: "Zap", roles: ALL },
      { label: "Viajes", href: "/viajes", icon: "Truck", roles: ALL },
      { label: "Tracking en vivo", href: "/tracking", icon: "MapPin", roles: ALL },
      { label: "Incidencias", href: "/incidencias", icon: "TriangleAlert", roles: ALL, badge: "2" },
    ],
  },
  {
    title: "Red & Flota",
    items: [
      { label: "Empresas", href: "/usuarios/empresas", icon: "Building2", roles: A },
      { label: "Transportistas", href: "/usuarios/transportistas", icon: "Users", roles: A },
      { label: "Choferes", href: "/usuarios/choferes", icon: "ContactRound", roles: ["admin", "transportista"] },
      { label: "Flota", href: "/flota", icon: "Container", roles: ["admin", "transportista"] },
      { label: "Gestión documental", href: "/documentos", icon: "FileCheck", roles: ALL },
      { label: "Reputación", href: "/reputacion", icon: "Star", roles: ALL },
    ],
  },
  {
    title: "Finanzas & Análisis",
    items: [
      { label: "Pagos y comisiones", href: "/pagos", icon: "Wallet", roles: ALL },
      { label: "Reportes", href: "/reportes", icon: "BarChart3", roles: ALL },
      { label: "Auditoría", href: "/auditoria", icon: "ScrollText", roles: A },
    ],
  },
  {
    title: "Plataforma",
    items: [
      { label: "Configuración", href: "/configuracion", icon: "Settings", roles: A },
      { label: "Notificaciones", href: "/notificaciones", icon: "Bell", roles: ALL },
      { label: "Roadmap", href: "/roadmap", icon: "Rocket", roles: ALL },
    ],
  },
];

export function navForRole(role: Role): NavGroup[] {
  return navGroups
    .map((g) => ({ ...g, items: g.items.filter((i) => i.roles.includes(role)) }))
    .filter((g) => g.items.length > 0);
}
