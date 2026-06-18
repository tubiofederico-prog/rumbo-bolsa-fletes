"use client";

import { useState } from "react";
import { PageHeader, StatCard, Card, CardHeader, Button, Badge, EmptyState } from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { auditoria as baseAud } from "@/lib/data";
import type { AuditEvent } from "@/lib/types";
import {
  History, Download, User, FileText, Package, Truck, Wallet,
  ScrollText, ShieldCheck,
} from "lucide-react";

type AudTipo = AuditEvent["tipo"];

const tipoMeta: Record<AudTipo, { label: string; icon: typeof User; bg: string; fg: string }> = {
  usuario: { label: "Usuario", icon: User, bg: "bg-brand-50", fg: "text-brand-600" },
  documento: { label: "Documento", icon: FileText, bg: "bg-amber-50", fg: "text-amber-600" },
  flete: { label: "Flete", icon: Package, bg: "bg-cyan-50", fg: "text-cyan-600" },
  viaje: { label: "Viaje", icon: Truck, bg: "bg-violet-50", fg: "text-violet-600" },
  pago: { label: "Pago", icon: Wallet, bg: "bg-accent-50", fg: "text-accent-600" },
};

const tipoTone: Record<AudTipo, string> = {
  usuario: "blue", documento: "amber", flete: "cyan", viaje: "violet", pago: "green",
};

const extra: AuditEvent[] = [
  { id: "a8", accion: "Sesión iniciada", usuario: "Admin · Carla Méndez", detalle: "Acceso desde Lima · 190.42.x.x", tipo: "usuario", fecha: "18 Jun 2026, 08:02" },
  { id: "a9", accion: "Comisión modificada", usuario: "Admin · Carla Méndez", detalle: "Comisión global 10% → 9.5%", tipo: "pago", fecha: "18 Jun 2026, 09:14" },
  { id: "a10", accion: "Flete cancelado", usuario: "Granos Andinos S.R.L.", detalle: "FL-2026-0408 cancelado por la empresa", tipo: "flete", fecha: "18 Jun 2026, 10:55" },
  { id: "a11", accion: "Viaje iniciado", usuario: "Fletes Rápidos Perú S.A.C.", detalle: "FL-2026-0409 · Trujillo → Lima", tipo: "viaje", fecha: "18 Jun 2026, 12:30" },
  { id: "a12", accion: "Documento subido", usuario: "Transportes Huascarán S.A.C.", detalle: "Revisión técnica camión GHI-905", tipo: "documento", fecha: "18 Jun 2026, 14:08" },
  { id: "a13", accion: "Usuario suspendido", usuario: "Admin · Carla Méndez", detalle: "Suspensión de chofer por incidencias reiteradas", tipo: "usuario", fecha: "17 Jun 2026, 16:22" },
];

const tipos: { key: AudTipo | "todos"; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "usuario", label: "Usuario" },
  { key: "documento", label: "Documento" },
  { key: "flete", label: "Flete" },
  { key: "viaje", label: "Viaje" },
  { key: "pago", label: "Pago" },
];

export default function AuditoriaPage() {
  const eventos: AuditEvent[] = [...extra, ...baseAud];
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [usuario, setUsuario] = useState("");
  const [tipo, setTipo] = useState<AudTipo | "todos">("todos");
  const [exportado, setExportado] = useState(false);

  const filtrados = eventos.filter((e) =>
    (tipo === "todos" || e.tipo === tipo) &&
    (usuario.trim() === "" || e.usuario.toLowerCase().includes(usuario.trim().toLowerCase()))
  );

  const inputCls = "rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <div>
      <PageHeader
        title="Auditoría"
        subtitle="Registro inmutable de toda la actividad de la plataforma"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Auditoría" }]}
        actions={<Button variant="secondary" onClick={() => setExportado(true)}><Download className="h-4 w-4" />Exportar registro</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Eventos hoy" value="6" delta="+2 vs. ayer" deltaTone="gray" icon={<History className="h-5 w-5" />} accent="brand" />
        <StatCard label="Esta semana" value="42" icon={<ScrollText className="h-5 w-5" />} accent="violet" />
        <StatCard label="Total registrados" value={String(eventos.length)} icon={<ShieldCheck className="h-5 w-5" />} accent="cyan" />
      </div>

      {/* Filtros */}
      <Card className="mt-6 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-graphite-500">Desde</label>
            <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} className={inputCls} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-graphite-500">Hasta</label>
            <input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} className={inputCls} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-graphite-500">Usuario</label>
            <input value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="Buscar usuario…" className={inputCls} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-graphite-500">Tipo de acción</label>
            <select value={tipo} onChange={(e) => setTipo(e.target.value as AudTipo | "todos")} className={inputCls}>
              {tipos.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </div>
        </div>
      </Card>

      {/* Timeline log */}
      <Card className="mt-4 animate-fade-in">
        <CardHeader title="Registro de eventos" subtitle={`${filtrados.length} evento(s)`} />
        {filtrados.length === 0 ? (
          <div className="p-6">
            <EmptyState title="Sin eventos" detail="Ningún evento coincide con los filtros aplicados." icon={<ScrollText className="h-8 w-8" />} />
          </div>
        ) : (
          <ul className="divide-y divide-graphite-50">
            {filtrados.map((e) => {
              const m = tipoMeta[e.tipo];
              const Icon = m.icon;
              return (
                <li key={e.id} className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-graphite-50/60">
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${m.bg} ${m.fg}`}>
                    <Icon className="h-4.5 w-4.5" style={{ height: 18, width: 18 }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-graphite-900">{e.accion}</p>
                      <Badge tone={tipoTone[e.tipo]}>{m.label}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-graphite-600">{e.detalle}</p>
                    <p className="mt-1 text-[11px] text-graphite-400">{e.usuario}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-graphite-400">{e.fecha}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Modal
        open={exportado}
        onClose={() => setExportado(false)}
        size="sm"
        footer={<Button onClick={() => setExportado(false)}>Listo</Button>}
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <h3 className="mt-4 text-base font-semibold text-graphite-900">Registro exportado</h3>
          <p className="mt-1 text-sm text-graphite-500">Se generó el archivo de auditoría con {filtrados.length} evento(s).</p>
        </div>
      </Modal>
    </div>
  );
}
