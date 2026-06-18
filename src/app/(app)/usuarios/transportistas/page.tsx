"use client";

import { useMemo, useState } from "react";
import { Search, UserPlus, Eye, CheckCircle2, Ban } from "lucide-react";
import {
  PageHeader, Card, Button, Badge, Avatar, Stars, Table, Th, Td, EmptyState, estadoUsuarioMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { transportistas } from "@/lib/data";
import type { Transportista } from "@/lib/types";

const estadosFiltro = ["todos", "aprobado", "pendiente", "rechazado", "suspendido"] as const;

export default function TransportistasPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<(typeof estadosFiltro)[number]>("todos");
  const [accion, setAccion] = useState<{ t: Transportista; tipo: "aprobar" | "suspender" } | null>(null);
  const [confirmado, setConfirmado] = useState(false);

  const filtrados = useMemo(() => {
    return transportistas.filter((t) => {
      const q = busqueda.trim().toLowerCase();
      const matchQ =
        !q ||
        t.nombre.toLowerCase().includes(q) ||
        t.ruc.includes(q) ||
        t.responsable.toLowerCase().includes(q) ||
        t.ciudad.toLowerCase().includes(q);
      const matchE = estado === "todos" || t.estado === estado;
      return matchQ && matchE;
    });
  }, [busqueda, estado]);

  const cerrarModal = () => {
    setAccion(null);
    setConfirmado(false);
  };

  return (
    <div>
      <PageHeader
        title="Transportistas"
        subtitle="Gestión de empresas de transporte registradas en la plataforma"
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Usuarios" },
          { label: "Transportistas" },
        ]}
        actions={
          <Button href="/usuarios/transportistas/nuevo">
            <UserPlus className="h-4 w-4" /> Registrar transportista
          </Button>
        }
      />

      <Card className="mb-5 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, RUC, responsable o ciudad…"
              className="w-full rounded-xl border border-graphite-200 bg-white py-2 pl-9 pr-3 text-sm text-graphite-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {estadosFiltro.map((e) => (
              <button
                key={e}
                onClick={() => setEstado(e)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                  estado === e
                    ? "bg-brand-600 text-white"
                    : "bg-graphite-100 text-graphite-600 hover:bg-graphite-200"
                }`}
              >
                {e === "todos" ? "Todos" : estadoUsuarioMap[e].label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        {filtrados.length === 0 ? (
          <div className="p-6">
            <EmptyState title="Sin resultados" detail="Ajusta los filtros o registra un nuevo transportista." />
          </div>
        ) : (
          <Table>
            <thead className="border-b border-graphite-100 bg-graphite-50/50">
              <tr>
                <Th>Transportista</Th>
                <Th>Responsable</Th>
                <Th>Ciudad</Th>
                <Th>Zonas</Th>
                <Th>Flota</Th>
                <Th>Rating</Th>
                <Th>Viajes</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acciones</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-50">
              {filtrados.map((t) => {
                const em = estadoUsuarioMap[t.estado];
                return (
                  <tr key={t.id} className="transition hover:bg-graphite-50/50">
                    <Td>
                      <div className="flex items-center gap-3">
                        <Avatar name={t.nombre} color={t.fotoColor} />
                        <div>
                          <p className="font-semibold text-graphite-900">{t.nombre}</p>
                          <p className="text-xs text-graphite-500">RUC {t.ruc}</p>
                        </div>
                      </div>
                    </Td>
                    <Td>{t.responsable}</Td>
                    <Td>{t.ciudad}</Td>
                    <Td>
                      <div className="flex flex-wrap gap-1">
                        {t.zonas.map((z) => (
                          <span key={z} className="rounded-md bg-graphite-100 px-1.5 py-0.5 text-xs text-graphite-600">
                            {z}
                          </span>
                        ))}
                      </div>
                    </Td>
                    <Td>
                      <span className="text-xs text-graphite-600">
                        {t.camiones} camiones · {t.choferes} choferes
                      </span>
                    </Td>
                    <Td><Stars rating={t.rating} /></Td>
                    <Td>{t.viajesCompletados}</Td>
                    <Td><Badge tone={em.tone} dot>{em.label}</Badge></Td>
                    <Td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button variant="secondary" size="sm" href={`/usuarios/transportistas/${t.id}`}>
                          <Eye className="h-3.5 w-3.5" /> Ver
                        </Button>
                        {t.estado === "suspendido" || t.estado === "pendiente" || t.estado === "rechazado" ? (
                          <Button variant="primary" size="sm" onClick={() => setAccion({ t, tipo: "aprobar" })}>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar
                          </Button>
                        ) : (
                          <Button variant="danger" size="sm" onClick={() => setAccion({ t, tipo: "suspender" })}>
                            <Ban className="h-3.5 w-3.5" /> Suspender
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

      <Modal
        open={!!accion}
        onClose={cerrarModal}
        title={confirmado ? undefined : accion?.tipo === "aprobar" ? "Aprobar transportista" : "Suspender transportista"}
        subtitle={confirmado ? undefined : accion?.t.nombre}
        footer={
          confirmado ? (
            <Button variant="secondary" onClick={cerrarModal}>Cerrar</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={cerrarModal}>Cancelar</Button>
              <Button
                variant={accion?.tipo === "aprobar" ? "primary" : "danger"}
                onClick={() => setConfirmado(true)}
              >
                {accion?.tipo === "aprobar" ? "Confirmar aprobación" : "Confirmar suspensión"}
              </Button>
            </>
          )
        }
      >
        {confirmado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm font-semibold text-graphite-900">
              {accion?.tipo === "aprobar" ? "Transportista aprobado" : "Transportista suspendido"}
            </p>
            <p className="mt-1 text-sm text-graphite-500">
              Se notificó al responsable y se actualizó el estado en la plataforma.
            </p>
          </div>
        ) : (
          <p className="text-sm text-graphite-600">
            {accion?.tipo === "aprobar"
              ? "El transportista podrá tomar fletes y operar en la plataforma. Verifica que su documentación esté completa."
              : "El transportista no podrá tomar nuevos fletes mientras esté suspendido. Esta acción es reversible."}
          </p>
        )}
      </Modal>
    </div>
  );
}
