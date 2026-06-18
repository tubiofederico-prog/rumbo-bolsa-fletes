"use client";

import { useState } from "react";
import {
  Building2, Truck, ContactRound, ArrowRight, ShieldCheck, Clock, Check, X,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, StatCard, PageHeader, Avatar, EmptyState,
  estadoUsuarioMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { empresas, transportistas, choferes } from "@/lib/data";

type Pendiente = {
  id: string;
  nombre: string;
  detalle: string;
  tipo: "Empresa" | "Transportista" | "Chofer";
  href: string;
  color: string;
};

const accesos = [
  {
    href: "/usuarios/empresas",
    titulo: "Empresas",
    descripcion: "Cargadores que publican fletes en la plataforma.",
    icon: Building2,
    accent: "brand" as const,
    iconCls: "bg-brand-50 text-brand-600",
    conteo: empresas.length,
  },
  {
    href: "/usuarios/transportistas",
    titulo: "Transportistas",
    descripcion: "Empresas de transporte con flota y choferes habilitados.",
    icon: Truck,
    accent: "accent" as const,
    iconCls: "bg-accent-50 text-accent-600",
    conteo: transportistas.length,
  },
  {
    href: "/usuarios/choferes",
    titulo: "Choferes",
    descripcion: "Conductores habilitados vinculados a transportistas.",
    icon: ContactRound,
    accent: "cyan" as const,
    iconCls: "bg-cyan-50 text-cyan-600",
    conteo: choferes.length,
  },
];

export default function UsuariosPage() {
  const pendientes: Pendiente[] = [
    ...empresas
      .filter((e) => e.estado === "pendiente")
      .map<Pendiente>((e) => ({
        id: e.id, nombre: e.nombre, detalle: `Empresa · ${e.rubro} · ${e.ciudad}`,
        tipo: "Empresa", href: `/usuarios/empresas/${e.id}`, color: e.logoColor,
      })),
    ...transportistas
      .filter((t) => t.estado === "pendiente")
      .map<Pendiente>((t) => ({
        id: t.id, nombre: t.nombre, detalle: `Transportista · ${t.ciudad} · ${t.responsable}`,
        tipo: "Transportista", href: "/usuarios/transportistas", color: t.fotoColor,
      })),
    ...choferes
      .filter((c) => c.estado === "pendiente")
      .map<Pendiente>((c) => ({
        id: c.id, nombre: c.nombre, detalle: `Chofer · ${c.licencia} · ${c.categoria}`,
        tipo: "Chofer", href: "/usuarios/choferes", color: c.fotoColor,
      })),
  ];

  const totalPendientes =
    empresas.filter((e) => e.estado === "pendiente").length +
    transportistas.filter((t) => t.estado === "pendiente").length +
    choferes.filter((c) => c.estado === "pendiente").length;

  const [accion, setAccion] = useState<{ tipo: "aprobar" | "rechazar"; nombre: string } | null>(null);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Gestión de usuarios"
        subtitle="Administra empresas cargadoras, transportistas y choferes de la plataforma."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios" }]}
        actions={<Button href="/usuarios/empresas/nueva" variant="primary">Registrar empresa</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Empresas registradas" value={String(empresas.length)} delta={`${empresas.filter((e) => e.estado === "aprobado").length} aprobadas`} deltaTone="green" icon={<Building2 className="h-5 w-5" />} accent="brand" />
        <StatCard label="Transportistas" value={String(transportistas.length)} delta={`${transportistas.filter((t) => t.estado === "aprobado").length} aprobados`} deltaTone="green" icon={<Truck className="h-5 w-5" />} accent="accent" />
        <StatCard label="Choferes" value={String(choferes.length)} delta={`${choferes.filter((c) => c.estado === "aprobado").length} habilitados`} deltaTone="green" icon={<ContactRound className="h-5 w-5" />} accent="cyan" />
        <StatCard label="Pendientes de validación" value={String(totalPendientes)} delta="Requieren revisión" deltaTone="gray" icon={<Clock className="h-5 w-5" />} accent="amber" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {accesos.map((a) => {
          const Icon = a.icon;
          return (
            <Card key={a.href} hover className="flex flex-col p-6">
              <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${a.iconCls}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-bold tracking-tight text-graphite-900">{a.conteo}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-graphite-900">{a.titulo}</h3>
              <p className="mt-1 flex-1 text-sm text-graphite-500">{a.descripcion}</p>
              <Button href={a.href} variant="secondary" className="mt-4 w-full">
                Ver {a.titulo.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Pendientes de aprobación"
          subtitle="Altas que esperan validación documental y de identidad."
          action={<Badge tone="amber" dot>{totalPendientes} pendientes</Badge>}
        />
        <div className="p-4">
          {pendientes.length === 0 ? (
            <EmptyState
              title="Sin pendientes"
              detail="Todas las altas fueron revisadas."
              icon={<ShieldCheck className="h-10 w-10" />}
            />
          ) : (
            <ul className="space-y-2">
              {pendientes.map((p) => (
                <li
                  key={`${p.tipo}-${p.id}`}
                  className="flex flex-col gap-3 rounded-xl border border-graphite-100 bg-graphite-50/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={p.nombre} color={p.color} size={40} />
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold text-graphite-900">
                        {p.nombre}
                        <Badge tone="gray">{p.tipo}</Badge>
                      </p>
                      <p className="text-xs text-graphite-500">{p.detalle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button href={p.href} variant="ghost" size="sm">Ver</Button>
                    <Button onClick={() => setAccion({ tipo: "rechazar", nombre: p.nombre })} variant="secondary" size="sm">
                      <X className="h-4 w-4" /> Rechazar
                    </Button>
                    <Button onClick={() => setAccion({ tipo: "aprobar", nombre: p.nombre })} variant="primary" size="sm">
                      <Check className="h-4 w-4" /> Aprobar
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      <Modal
        open={!!accion}
        onClose={() => setAccion(null)}
        title={accion?.tipo === "aprobar" ? "Usuario aprobado" : "Usuario rechazado"}
        footer={<Button onClick={() => setAccion(null)} variant="primary">Entendido</Button>}
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-sm text-graphite-700">
            {accion?.tipo === "aprobar"
              ? <>Se aprobó a <span className="font-semibold">{accion?.nombre}</span>. Ya puede operar en la plataforma.</>
              : <>Se rechazó la solicitud de <span className="font-semibold">{accion?.nombre}</span>. Se notificó al solicitante.</>}
          </p>
        </div>
      </Modal>
    </div>
  );
}
