"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, StatCard, Card, Button, EmptyState } from "@/components/ui";
import { notificaciones as baseNotis } from "@/lib/data";
import type { Notificacion } from "@/lib/types";
import {
  Bell, BellRing, Package, Truck, Activity, FileText, AlertTriangle,
  Wallet, Check, CheckCheck, Inbox, ChevronRight,
} from "lucide-react";

type Tipo = Notificacion["tipo"];

const tipoMeta: Record<Tipo, { label: string; icon: typeof Bell; bg: string; fg: string; ring: string }> = {
  flete: { label: "Flete", icon: Package, bg: "bg-brand-50", fg: "text-brand-600", ring: "ring-brand-600/20" },
  tomado: { label: "Tomado", icon: Truck, bg: "bg-cyan-50", fg: "text-cyan-600", ring: "ring-cyan-600/20" },
  estado: { label: "Estado", icon: Activity, bg: "bg-violet-50", fg: "text-violet-600", ring: "ring-violet-600/20" },
  documento: { label: "Documento", icon: FileText, bg: "bg-amber-50", fg: "text-amber-600", ring: "ring-amber-600/20" },
  incidencia: { label: "Incidencia", icon: AlertTriangle, bg: "bg-red-50", fg: "text-red-600", ring: "ring-red-600/20" },
  pago: { label: "Pago", icon: Wallet, bg: "bg-accent-50", fg: "text-accent-600", ring: "ring-accent-600/20" },
};

const rutaPorTipo: Record<Tipo, string> = {
  flete: "/marketplace",
  tomado: "/viajes",
  estado: "/tracking",
  documento: "/usuarios",
  incidencia: "/incidencias",
  pago: "/asignacion",
};

const extra: Notificacion[] = [
  { id: "n7", tipo: "flete", titulo: "Flete urgente publicado", detalle: "Café verde · Jaén → Paita · S/ 5,400 · Urgente", hace: "Hace 8 min", leida: false },
  { id: "n8", tipo: "estado", titulo: "Entrega confirmada", detalle: "FL-2026-0407 entregado en Callao · firma OK", hace: "Hace 1 h", leida: false },
  { id: "n9", tipo: "documento", titulo: "SOAT por vencer", detalle: "SOAT del camión DEF-318 vence en 7 días", hace: "Hace 4 h", leida: true },
  { id: "n10", tipo: "tomado", titulo: "Contraoferta recibida", detalle: "Logística Andina ofertó S/ 4,200 por FL-2026-0411", hace: "Hace 7 h", leida: false },
  { id: "n11", tipo: "pago", titulo: "Comisión liquidada", detalle: "FL-2026-0401 · comisión S/ 520 acreditada", hace: "Hace 2 días", leida: true },
];

const chips: { key: Tipo | "todas"; label: string }[] = [
  { key: "todas", label: "Todas" },
  { key: "flete", label: "Fletes" },
  { key: "tomado", label: "Tomados" },
  { key: "estado", label: "Estados" },
  { key: "documento", label: "Documentos" },
  { key: "incidencia", label: "Incidencias" },
  { key: "pago", label: "Pagos" },
];

export default function NotificacionesPage() {
  const router = useRouter();
  const [items, setItems] = useState<Notificacion[]>([...baseNotis, ...extra]);
  const [filtro, setFiltro] = useState<Tipo | "todas">("todas");

  const noLeidas = items.filter((n) => !n.leida).length;
  const hoy = items.filter((n) => n.hace.includes("min") || n.hace.includes("h")).length;

  const visibles = items.filter((n) => filtro === "todas" || n.tipo === filtro);

  const marcarTodas = () => setItems((prev) => prev.map((n) => ({ ...n, leida: true })));
  const marcarUna = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, leida: true } : n)));

  const abrir = (n: Notificacion) => {
    marcarUna(n.id);
    router.push(rutaPorTipo[n.tipo]);
  };

  return (
    <div>
      <PageHeader
        title="Centro de notificaciones"
        subtitle="Toda la actividad de tu operación en un solo lugar"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Notificaciones" }]}
        actions={
          <Button variant="secondary" onClick={marcarTodas} disabled={noLeidas === 0}>
            <CheckCheck className="h-4 w-4" />Marcar todas como leídas
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total" value={String(items.length)} icon={<Bell className="h-5 w-5" />} accent="brand" />
        <StatCard label="No leídas" value={String(noLeidas)} delta={noLeidas > 0 ? "Requieren atención" : "Todo al día"} deltaTone={noLeidas > 0 ? "red" : "green"} icon={<BellRing className="h-5 w-5" />} accent="amber" />
        <StatCard label="Hoy" value={String(hoy)} icon={<Activity className="h-5 w-5" />} accent="cyan" />
      </div>

      {/* Push demostrativo */}
      <div className="mt-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-graphite-500">Notificaciones push</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[items.find((n) => n.tipo === "flete"), items.find((n) => n.tipo === "incidencia")].filter(Boolean).map((n, i) => {
            const m = tipoMeta[(n as Notificacion).tipo];
            const Icon = m.icon;
            return (
              <Card key={i} className="flex items-start gap-3 border-l-4 border-l-brand-500 p-4 shadow-card-hover animate-fade-in">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${m.bg} ${m.fg}`}><Icon className="h-5 w-5" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-graphite-900">Rumbo</p>
                    <span className="text-[10px] text-graphite-400">ahora</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm font-medium text-graphite-800">{(n as Notificacion).titulo}</p>
                  <p className="truncate text-xs text-graphite-500">{(n as Notificacion).detalle}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.key}
            onClick={() => setFiltro(c.key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              filtro === c.key
                ? "bg-graphite-900 text-white"
                : "bg-white text-graphite-600 ring-1 ring-inset ring-graphite-200 hover:bg-graphite-50"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Feed */}
      <Card className="mt-4 animate-fade-in">
        {visibles.length === 0 ? (
          <div className="p-6">
            <EmptyState title="Sin notificaciones" detail="No hay notificaciones para este filtro." icon={<Inbox className="h-8 w-8" />} />
          </div>
        ) : (
          <ul className="divide-y divide-graphite-50">
            {visibles.map((n) => {
              const m = tipoMeta[n.tipo];
              const Icon = m.icon;
              return (
                <li
                  key={n.id}
                  className={`group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-graphite-50/60 ${n.leida ? "" : "bg-brand-50/30"}`}
                >
                  <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${m.bg} ${m.fg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <button onClick={() => abrir(n)} className="min-w-0 flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className={`truncate text-sm ${n.leida ? "font-medium text-graphite-700" : "font-semibold text-graphite-900"}`}>{n.titulo}</p>
                      {!n.leida && <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" />}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-graphite-500">{n.detalle}</p>
                    <p className="mt-1 text-[11px] text-graphite-400">{n.hace}</p>
                  </button>
                  <div className="flex shrink-0 items-center gap-1">
                    {!n.leida && (
                      <Button variant="ghost" size="sm" onClick={() => marcarUna(n.id)}>
                        <Check className="h-3.5 w-3.5" />Marcar leída
                      </Button>
                    )}
                    <button onClick={() => abrir(n)} className="rounded-lg p-1.5 text-graphite-400 opacity-0 transition-opacity hover:bg-graphite-100 hover:text-graphite-700 group-hover:opacity-100">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
