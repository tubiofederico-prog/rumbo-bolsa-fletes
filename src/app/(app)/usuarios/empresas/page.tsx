"use client";

import { useState, useMemo } from "react";
import {
  Search, Building2, Eye, Check, X, PauseCircle, Plus,
} from "lucide-react";
import {
  Card, Badge, Button, PageHeader, Avatar, Stars, EmptyState,
  Table, Th, Td, estadoUsuarioMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { empresas } from "@/lib/data";
import type { Empresa, EstadoUsuario } from "@/lib/types";

const filtros: { value: EstadoUsuario | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "aprobado", label: "Aprobados" },
  { value: "pendiente", label: "Pendientes" },
  { value: "rechazado", label: "Rechazados" },
  { value: "suspendido", label: "Suspendidos" },
];

type Accion = "aprobar" | "rechazar" | "suspender";

const accionMeta: Record<Accion, { titulo: string; verbo: string }> = {
  aprobar: { titulo: "Empresa aprobada", verbo: "aprobó" },
  rechazar: { titulo: "Empresa rechazada", verbo: "rechazó" },
  suspender: { titulo: "Empresa suspendida", verbo: "suspendió" },
};

export default function EmpresasPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoUsuario | "todos">("todos");
  const [modal, setModal] = useState<{ accion: Accion; empresa: Empresa } | null>(null);

  const resultados = useMemo<Empresa[]>(() => {
    const txt = busqueda.trim().toLowerCase();
    return empresas.filter((e) => {
      if (estado !== "todos" && e.estado !== estado) return false;
      if (txt) {
        const hay = `${e.nombre} ${e.ruc} ${e.rubro} ${e.ciudad} ${e.contacto}`.toLowerCase();
        if (!hay.includes(txt)) return false;
      }
      return true;
    });
  }, [busqueda, estado]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Empresas"
        subtitle="Cargadores registrados que publican fletes en Rumbo."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios", href: "/usuarios" }, { label: "Empresas" }]}
        actions={<Button href="/usuarios/empresas/nueva" variant="primary"><Plus className="h-4 w-4" /> Registrar empresa</Button>}
      />

      <Card className="mb-4 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, RUC, rubro o ciudad…"
              className="w-full rounded-xl border border-graphite-200 bg-white py-2 pl-9 pr-3 text-sm text-graphite-700 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {filtros.map((f) => (
              <button
                key={f.value}
                onClick={() => setEstado(f.value)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  estado === f.value
                    ? "bg-graphite-900 text-white"
                    : "bg-graphite-100 text-graphite-600 hover:bg-graphite-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        {resultados.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="Sin resultados"
              detail="Ajusta la búsqueda o el filtro de estado."
              icon={<Building2 className="h-10 w-10" />}
            />
          </div>
        ) : (
          <Table>
            <thead className="border-b border-graphite-100 bg-graphite-50/50">
              <tr>
                <Th>Empresa</Th>
                <Th>Rubro</Th>
                <Th>Ciudad</Th>
                <Th>Fletes</Th>
                <Th>Rating</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acciones</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-50">
              {resultados.map((e) => {
                const em = estadoUsuarioMap[e.estado];
                return (
                  <tr key={e.id} className="transition hover:bg-graphite-50/50">
                    <Td>
                      <div className="flex items-center gap-3">
                        <Avatar name={e.nombre} color={e.logoColor} size={36} />
                        <div>
                          <p className="font-semibold text-graphite-900">{e.nombre}</p>
                          <p className="text-xs text-graphite-500">RUC {e.ruc}</p>
                        </div>
                      </div>
                    </Td>
                    <Td>{e.rubro}</Td>
                    <Td>{e.ciudad}</Td>
                    <Td>{e.fletesPublicados}</Td>
                    <Td><Stars rating={e.rating} /></Td>
                    <Td><Badge tone={em.tone} dot>{em.label}</Badge></Td>
                    <Td>
                      <div className="flex items-center justify-end gap-1">
                        <Button href={`/usuarios/empresas/${e.id}`} variant="ghost" size="sm" className="!px-2" >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {e.estado !== "aprobado" && (
                          <Button onClick={() => setModal({ accion: "aprobar", empresa: e })} variant="ghost" size="sm" className="!px-2 text-accent-600 hover:bg-accent-50">
                            <Check className="h-4 w-4" />
                          </Button>
                        )}
                        {e.estado !== "rechazado" && (
                          <Button onClick={() => setModal({ accion: "rechazar", empresa: e })} variant="ghost" size="sm" className="!px-2 text-red-600 hover:bg-red-50">
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                        {e.estado !== "suspendido" && (
                          <Button onClick={() => setModal({ accion: "suspender", empresa: e })} variant="ghost" size="sm" className="!px-2 text-amber-600 hover:bg-amber-50">
                            <PauseCircle className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>

      <p className="mt-3 px-1 text-xs text-graphite-500">
        Mostrando {resultados.length} de {empresas.length} empresas.
      </p>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal ? accionMeta[modal.accion].titulo : ""}
        footer={
          <>
            <Button onClick={() => setModal(null)} variant="secondary">Cerrar</Button>
            {modal && (
              <Button href={`/usuarios/empresas/${modal.empresa.id}`} variant="primary">Ver detalle</Button>
            )}
          </>
        }
      >
        {modal && (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm text-graphite-700">
              Se {accionMeta[modal.accion].verbo} a <span className="font-semibold">{modal.empresa.nombre}</span>.
            </p>
            <p className="mt-1 text-xs text-graphite-500">
              {modal.accion === "aprobar" && "La empresa ya puede publicar fletes en la plataforma."}
              {modal.accion === "rechazar" && "Se notificó al solicitante el motivo del rechazo."}
              {modal.accion === "suspender" && "Su operación quedó pausada hasta nueva revisión."}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
