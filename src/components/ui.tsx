"use client";

import Link from "next/link";
import { ReactNode } from "react";

// ---------- Card ----------
export function Card({
  children, className = "", hover = false, as = "div",
}: { children: ReactNode; className?: string; hover?: boolean; as?: "div" | "section" }) {
  const Cmp = as as any;
  return (
    <Cmp
      className={`rounded-2xl border border-graphite-200/70 bg-white shadow-card transition-all duration-200 ${
        hover ? "hover:shadow-card-hover hover:-translate-y-0.5" : ""
      } ${className}`}
    >
      {children}
    </Cmp>
  );
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-graphite-100 px-5 py-4">
      <div>
        <h3 className="text-sm font-semibold text-graphite-900">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-graphite-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------- Badge ----------
const badgeTones: Record<string, string> = {
  green: "bg-accent-50 text-accent-700 ring-accent-600/20",
  blue: "bg-brand-50 text-brand-700 ring-brand-600/20",
  cyan: "bg-cyan-50 text-cyan-600 ring-cyan-600/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  red: "bg-red-50 text-red-700 ring-red-600/20",
  gray: "bg-graphite-100 text-graphite-600 ring-graphite-500/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/20",
};

export function Badge({ children, tone = "gray", dot = false }: { children: ReactNode; tone?: keyof typeof badgeTones | string; dot?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${badgeTones[tone] || badgeTones.gray}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

// Mapeo de estados a tono + etiqueta
export const estadoFleteMap: Record<string, { tone: string; label: string }> = {
  publicado: { tone: "blue", label: "Publicado" },
  tomado: { tone: "cyan", label: "Tomado" },
  en_carga: { tone: "amber", label: "En carga" },
  en_transito: { tone: "violet", label: "En tránsito" },
  entregado: { tone: "green", label: "Entregado" },
  finalizado: { tone: "gray", label: "Finalizado" },
  cancelado: { tone: "red", label: "Cancelado" },
};
export const estadoUsuarioMap: Record<string, { tone: string; label: string }> = {
  aprobado: { tone: "green", label: "Aprobado" },
  pendiente: { tone: "amber", label: "Pendiente" },
  rechazado: { tone: "red", label: "Rechazado" },
  suspendido: { tone: "gray", label: "Suspendido" },
};
export const estadoCamionMap: Record<string, { tone: string; label: string }> = {
  disponible: { tone: "green", label: "Disponible" },
  en_viaje: { tone: "violet", label: "En viaje" },
  inactivo: { tone: "gray", label: "Inactivo" },
  pendiente: { tone: "amber", label: "Pendiente" },
};
export const estadoDocMap: Record<string, { tone: string; label: string }> = {
  aprobado: { tone: "green", label: "Aprobado" },
  pendiente: { tone: "amber", label: "Pendiente" },
  vencido: { tone: "red", label: "Vencido" },
  rechazado: { tone: "red", label: "Rechazado" },
};
export const estadoPagoMap: Record<string, { tone: string; label: string }> = {
  pagado: { tone: "green", label: "Pagado" },
  procesando: { tone: "blue", label: "Procesando" },
  retenido: { tone: "amber", label: "Retenido (garantía)" },
  pendiente: { tone: "gray", label: "Pendiente" },
};
export const estadoIncidenciaMap: Record<string, { tone: string; label: string }> = {
  abierta: { tone: "red", label: "Abierta" },
  en_revision: { tone: "amber", label: "En revisión" },
  resuelta: { tone: "green", label: "Resuelta" },
};

// ---------- Button ----------
type BtnVariant = "primary" | "secondary" | "ghost" | "danger" | "dark";
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm shadow-brand-600/20",
  secondary: "bg-white text-graphite-700 ring-1 ring-inset ring-graphite-200 hover:bg-graphite-50",
  ghost: "text-graphite-600 hover:bg-graphite-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
  dark: "bg-graphite-900 text-white hover:bg-graphite-800",
};

export function Button({
  children, variant = "primary", size = "md", className = "", href, onClick, type = "button", disabled,
}: {
  children: ReactNode; variant?: BtnVariant; size?: "sm" | "md" | "lg"; className?: string;
  href?: string; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean;
}) {
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-5 py-2.5 text-sm" };
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${btnVariants[variant]} ${sizes[size]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}

// ---------- StatCard ----------
export function StatCard({
  label, value, delta, deltaTone = "green", icon, accent = "brand",
}: {
  label: string; value: string; delta?: string; deltaTone?: "green" | "red" | "gray";
  icon?: ReactNode; accent?: "brand" | "accent" | "cyan" | "violet" | "amber";
}) {
  const accents: Record<string, string> = {
    brand: "bg-brand-50 text-brand-600",
    accent: "bg-accent-50 text-accent-600",
    cyan: "bg-cyan-50 text-cyan-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };
  const deltaCls = { green: "text-accent-600", red: "text-red-600", gray: "text-graphite-500" }[deltaTone];
  return (
    <Card hover className="p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-graphite-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-graphite-900">{value}</p>
        </div>
        {icon && <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accents[accent]}`}>{icon}</div>}
      </div>
      {delta && <p className={`mt-3 text-xs font-medium ${deltaCls}`}>{delta}</p>}
    </Card>
  );
}

// ---------- ProgressBar ----------
export function ProgressBar({ value, tone = "brand" }: { value: number; tone?: "brand" | "accent" | "amber" }) {
  const tones = { brand: "bg-brand-600", accent: "bg-accent-500", amber: "bg-amber-500" };
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-graphite-100">
      <div className={`h-full rounded-full ${tones[tone]} transition-all duration-700`} style={{ width: `${value}%` }} />
    </div>
  );
}

// ---------- Avatar ----------
export function Avatar({ name, color = "#1d40f5", size = 36 }: { name: string; color?: string; size?: number }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

// ---------- Stars ----------
export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" className={i <= Math.round(rating) ? "text-amber-400" : "text-graphite-200"} fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
      <span className="ml-1 text-xs font-medium text-graphite-600">{rating > 0 ? rating.toFixed(1) : "—"}</span>
    </span>
  );
}

// ---------- PageHeader + Breadcrumbs ----------
export function PageHeader({
  title, subtitle, breadcrumbs, actions,
}: {
  title: string; subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[]; actions?: ReactNode;
}) {
  return (
    <div className="mb-6 animate-fade-in">
      {breadcrumbs && (
        <nav className="mb-2 flex items-center gap-1.5 text-xs text-graphite-500">
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {b.href ? <Link href={b.href} className="hover:text-brand-600">{b.label}</Link> : <span className="text-graphite-700">{b.label}</span>}
              {i < breadcrumbs.length - 1 && <span className="text-graphite-300">/</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-graphite-900">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-graphite-500">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

// ---------- EmptyState ----------
export function EmptyState({ title, detail, icon }: { title: string; detail?: string; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-graphite-200 bg-graphite-50/50 px-6 py-12 text-center">
      {icon && <div className="mb-3 text-graphite-300">{icon}</div>}
      <p className="text-sm font-semibold text-graphite-700">{title}</p>
      {detail && <p className="mt-1 max-w-sm text-xs text-graphite-500">{detail}</p>}
    </div>
  );
}

// ---------- Skeleton ----------
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-graphite-100 ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
}

// ---------- Table helpers ----------
export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  );
}
export function Th({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <th className={`whitespace-nowrap px-5 py-3 text-xs font-semibold uppercase tracking-wide text-graphite-500 ${className}`}>{children}</th>;
}
export function Td({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <td className={`whitespace-nowrap px-5 py-3.5 align-middle text-graphite-700 ${className}`}>{children}</td>;
}
