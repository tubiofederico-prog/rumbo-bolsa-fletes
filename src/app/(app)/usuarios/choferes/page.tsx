"use client";

import { useMemo, useState } from "react";
import { Search, Users, CheckCircle2, Clock, Ban, CreditCard } from "lucide-react";
import {
  PageHeader, Card, Button, Badge, Avatar, Stars, StatCard, EmptyState, estadoUsuarioMap,
} from "@/components/ui";
import { choferes, transportistas } from "@/lib/data";

const estadosFiltro = ["todos", "aprobado", "pendiente", "rechazado", "suspendido"] as const;

const nombreTransportista = (id: string) =>
  transportistas.find((t) => t.id === id)?.nombre ?? "Sin asignar";

export default function ChoferesPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<(typeof estadosFiltro)[number]>("todos");

  const filtrados = useMemo(() => {
    return choferes.filter((c) => {
      const q = busqueda.trim().toLowerCase();
      const matchQ =
        !q ||
        c.nombre.toLowerCase().includes(q) ||
        c.documento.toLowerCase().includes(q) ||
        c.licencia.toLowerCase().includes(q) ||
        nombreTransportista(c.transportistaId).toLowerCase().includes(q);
      const matchE = estado === "todos" || c.estado === estado;
      return matchQ && matchE;
    });
  }, [busqueda, estado]);

  const stats = {
    total: choferes.length,
    habilitados: choferes.filter((c) => c.estado === "aprobado").length,
    pendientes: choferes.filter((c) => c.estado === "pendiente").length,
    suspendidos: choferes.filter((c) => c.estado === "suspendido").length,
  };

  return (
    <div>
      <PageHeader
        title="Choferes"
        subtitle="Conductores habilitados por los transportistas de la plataforma"
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Usuarios" },
          { label: "Choferes" },
        ]}
      />

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total choferes" value={String(stats.total)} icon={<Users className="h-5 w-5" />} accent="brand" />
        <StatCard label="Habilitados" value={String(stats.habilitados)} icon={<CheckCircle2 className="h-5 w-5" />} accent="accent" />
        <StatCard label="Pendientes" value={String(stats.pendientes)} icon={<Clock className="h-5 w-5" />} accent="amber" />
        <StatCard label="Suspendidos" value={String(stats.suspendidos)} icon={<Ban className="h-5 w-5" />} accent="violet" />
      </div>

      <Card className="mb-5 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, documento, licencia o transportista…"
              className="w-full rounded-xl border border-graphite-200 bg-white py-2 pl-9 pr-3 text-sm text-graphite-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {estadosFiltro.map((e) => (
              <button
                key={e}
                onClick={() => setEstado(e)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  estado === e ? "bg-brand-600 text-white" : "bg-graphite-100 text-graphite-600 hover:bg-graphite-200"
                }`}
              >
                {e === "todos" ? "Todos" : estadoUsuarioMap[e].label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {filtrados.length === 0 ? (
        <EmptyState title="Sin resultados" detail="Ajusta los filtros de búsqueda." icon={<Users className="h-8 w-8" />} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((c) => {
            const em = estadoUsuarioMap[c.estado];
            return (
              <Card key={c.id} hover className="p-5 animate-fade-in">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={c.nombre} color={c.fotoColor} size={48} />
                    <div>
                      <p className="text-sm font-semibold text-graphite-900">{c.nombre}</p>
                      <p className="text-xs text-graphite-500">{c.documento}</p>
                    </div>
                  </div>
                  <Badge tone={em.tone} dot>{em.label}</Badge>
                </div>

                <div className="mt-4 space-y-2 border-t border-graphite-100 pt-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-graphite-500">
                      <CreditCard className="h-3.5 w-3.5" /> Licencia
                    </span>
                    <span className="font-medium text-graphite-800">{c.licencia}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-graphite-500">Categoría</span>
                    <span className="font-medium text-graphite-800">{c.categoria}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-graphite-500">Transportista</span>
                    <span className="max-w-[55%] truncate text-right font-medium text-graphite-800">
                      {nombreTransportista(c.transportistaId)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-graphite-500">Viajes</span>
                    <span className="font-medium text-graphite-800">{c.viajes}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-graphite-100 pt-3">
                  <Stars rating={c.rating} />
                  <Button variant="secondary" size="sm" href={`/usuarios/choferes/${c.id}`}>
                    Ver perfil
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
