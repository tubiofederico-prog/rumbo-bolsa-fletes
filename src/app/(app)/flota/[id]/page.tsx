"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Truck, TruckIcon, ArrowRight, MapPin, Calendar, Weight, Wrench, Hash,
  Building2, User, CreditCard, FileText, CheckCircle2, XCircle, TriangleAlert,
  RefreshCw, UserPlus, PackageSearch, Phone, Eye,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, EmptyState, Avatar, Stars,
  Table, Th, Td, estadoCamionMap, estadoDocMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { camiones, transportistas, choferes, documentos } from "@/lib/data";
import type { EstadoCamion } from "@/lib/types";

const inputCls =
  "w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const historialMock = [
  { codigo: "FL-2026-0398", ruta: "Trujillo → Callao", fecha: "10 Jun 2026", estado: "Finalizado", tone: "gray" },
  { codigo: "FL-2026-0381", ruta: "Lima → Ica", fecha: "02 Jun 2026", estado: "Finalizado", tone: "gray" },
  { codigo: "FL-2026-0365", ruta: "Chiclayo → Lima", fecha: "24 May 2026", estado: "Finalizado", tone: "gray" },
  { codigo: "FL-2026-0349", ruta: "Ica → Arequipa", fecha: "15 May 2026", estado: "Finalizado", tone: "gray" },
  { codigo: "FL-2026-0412", ruta: "Virú → Callao", fecha: "19 Jun 2026", estado: "En curso", tone: "violet" },
];

export default function DetalleCamionPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const camion = camiones.find((c) => c.id === id);

  const [estadoOpen, setEstadoOpen] = useState(false);
  const [estadoGuardado, setEstadoGuardado] = useState(false);
  const [nuevoEstado, setNuevoEstado] = useState<EstadoCamion>(camion?.estado ?? "disponible");

  const [asignarOpen, setAsignarOpen] = useState(false);
  const [asignado, setAsignado] = useState(false);
  const [choferSel, setChoferSel] = useState("");

  const [docModal, setDocModal] = useState<{ titulo: string } | null>(null);
  const [accionDoc, setAccionDoc] = useState<{ titulo: string; tipo: "aprobar" | "rechazar" } | null>(null);

  if (!camion) {
    return (
      <>
        <PageHeader
          title="Camión no encontrado"
          breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Flota", href: "/flota" }, { label: "Detalle" }]}
        />
        <EmptyState
          icon={<PackageSearch className="h-10 w-10" />}
          title="No encontramos este camión"
          detail="Es posible que haya sido dado de baja o que el enlace no sea válido."
        />
        <div className="mt-4">
          <Button variant="primary" href="/flota"><ArrowRight className="h-4 w-4" /> Volver a la flota</Button>
        </div>
      </>
    );
  }

  const est = estadoCamionMap[camion.estado];
  const transp = transportistas.find((t) => t.id === camion.transportistaId);
  const chofer = camion.choferId ? choferes.find((c) => c.id === camion.choferId) : null;
  const choferesDisponibles = choferes.filter((c) => c.estado === "aprobado");

  // documentos del vehículo: por entidadTipo camion y que incluyan la matrícula;
  // si no hay coincidencias, mostramos un set representativo de docs de camiones.
  const docsCamion = (() => {
    const propios = documentos.filter(
      (d) => d.entidadTipo === "camion" && d.entidad.includes(camion.matricula),
    );
    return propios.length > 0
      ? propios
      : documentos.filter((d) => d.entidadTipo === "camion").slice(0, 3);
  })();

  return (
    <>
      <PageHeader
        title={`Camión ${camion.matricula}`}
        subtitle={camion.tipo}
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Flota", href: "/flota" }, { label: camion.matricula }]}
        actions={
          <Button variant="secondary" onClick={() => { setEstadoGuardado(false); setNuevoEstado(camion.estado); setEstadoOpen(true); }}>
            <RefreshCw className="h-4 w-4" /> Cambiar estado
          </Button>
        }
      />

      {/* Encabezado con matrícula grande */}
      <Card className="mb-5 animate-fade-in p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Truck className="h-8 w-8" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-graphite-900">{camion.matricula}</p>
            <p className="text-sm text-graphite-500">{camion.tipo} · {camion.marca} {camion.anio}</p>
          </div>
          <div className="ml-auto">
            <Badge tone={est.tone} dot>{est.label}</Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Ficha técnica */}
        <Card className="animate-fade-in">
          <CardHeader title="Ficha técnica" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 p-5">
            <Dato icon={<Hash className="h-4 w-4" />} label="Matrícula" value={camion.matricula} />
            <Dato icon={<TruckIcon className="h-4 w-4" />} label="Tipo" value={camion.tipo} />
            <Dato icon={<Wrench className="h-4 w-4" />} label="Marca" value={camion.marca} />
            <Dato icon={<Calendar className="h-4 w-4" />} label="Año" value={String(camion.anio)} />
            <Dato icon={<Weight className="h-4 w-4" />} label="Capacidad" value={`${camion.capacidadTon} ton`} />
            <Dato icon={<MapPin className="h-4 w-4" />} label="Ubicación actual" value={camion.ubicacion} />
          </div>
        </Card>

        {/* Chofer asignado */}
        <Card className="animate-fade-in">
          <CardHeader
            title="Chofer asignado"
            action={
              chofer ? undefined : (
                <Button variant="secondary" size="sm" onClick={() => { setAsignado(false); setChoferSel(""); setAsignarOpen(true); }}>
                  <UserPlus className="h-4 w-4" /> Asignar
                </Button>
              )
            }
          />
          <div className="p-5">
            {chofer ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar name={chofer.nombre} color={chofer.fotoColor} size={44} />
                  <div>
                    <p className="text-sm font-semibold text-graphite-900">{chofer.nombre}</p>
                    <p className="text-xs text-graphite-500">{chofer.documento}</p>
                    <div className="mt-1"><Stars rating={chofer.rating} /></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 border-t border-graphite-100 pt-3 text-xs text-graphite-600">
                  <span className="inline-flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5 text-graphite-400" /> Licencia {chofer.licencia} · {chofer.categoria}</span>
                  <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-graphite-400" /> {chofer.telefono}</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 py-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-graphite-100 text-graphite-400">
                  <User className="h-6 w-6" />
                </div>
                <p className="text-sm text-graphite-500">Sin chofer asignado</p>
                <Button variant="primary" size="sm" onClick={() => { setAsignado(false); setChoferSel(""); setAsignarOpen(true); }}>
                  <UserPlus className="h-4 w-4" /> Asignar chofer
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Transportista propietario */}
        <Card className="animate-fade-in">
          <CardHeader title="Transportista propietario" />
          <div className="p-5">
            {transp ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar name={transp.nombre} color={transp.fotoColor} size={44} />
                  <div>
                    <p className="text-sm font-semibold text-graphite-900">{transp.nombre}</p>
                    <p className="text-xs text-graphite-500">{transp.responsable} · {transp.ciudad}</p>
                    <div className="mt-1"><Stars rating={transp.rating} /></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 border-t border-graphite-100 pt-3 text-xs text-graphite-600">
                  <span className="inline-flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5 text-graphite-400" /> RUC {transp.ruc}</span>
                  <span className="inline-flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-graphite-400" /> {transp.camiones} camiones · {transp.viajesCompletados} viajes</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-graphite-400">Sin transportista asociado.</p>
            )}
          </div>
        </Card>
      </div>

      {/* Documentación del vehículo */}
      <Card className="mt-5 animate-fade-in">
        <CardHeader title="Documentación del vehículo" subtitle="Habilitaciones, seguros y revisiones técnicas" />
        <div className="space-y-3 p-5">
          {docsCamion.map((d) => {
            const dEst = estadoDocMap[d.estado];
            const vencido = d.estado === "vencido";
            return (
              <div key={d.id} className={`flex flex-wrap items-center gap-4 rounded-xl border p-4 ${vencido ? "border-red-200 bg-red-50/50" : "border-graphite-100 bg-graphite-50/40"}`}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-inset ring-graphite-200">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-graphite-900">{d.titulo}</p>
                  <p className="text-xs text-graphite-500">{d.tipo} · {d.entidad}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={dEst.tone} dot>{dEst.label}</Badge>
                  <span className={`text-xs ${vencido ? "font-semibold text-red-600" : "text-graphite-500"}`}>Vence: {d.vence}</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setDocModal({ titulo: d.titulo })}>
                    <Eye className="h-3.5 w-3.5" /> Ver
                  </Button>
                  {d.estado === "pendiente" && (
                    <>
                      <Button variant="secondary" size="sm" onClick={() => setAccionDoc({ titulo: d.titulo, tipo: "aprobar" })}>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setAccionDoc({ titulo: d.titulo, tipo: "rechazar" })}>
                        <XCircle className="h-3.5 w-3.5" /> Rechazar
                      </Button>
                    </>
                  )}
                </div>
                {vencido && (
                  <div className="flex w-full items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20">
                    <TriangleAlert className="h-4 w-4" /> Documento vencido. El camión queda bloqueado para tomar fletes hasta regularizar.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Historial operativo */}
      <Card className="mt-5 animate-fade-in">
        <CardHeader title="Historial operativo" subtitle="Últimos viajes realizados por el vehículo" />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr>
              <Th>Flete</Th>
              <Th>Ruta</Th>
              <Th>Fecha</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {historialMock.map((h) => (
              <tr key={h.codigo} className="transition-colors hover:bg-graphite-50/50">
                <Td className="font-medium text-graphite-900">{h.codigo}</Td>
                <Td>{h.ruta}</Td>
                <Td>{h.fecha}</Td>
                <Td><Badge tone={h.tone}>{h.estado}</Badge></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Modal cambiar estado */}
      <Modal
        open={estadoOpen}
        onClose={() => setEstadoOpen(false)}
        title={estadoGuardado ? undefined : "Cambiar estado del camión"}
        subtitle={estadoGuardado ? undefined : camion.matricula}
        size="sm"
        footer={
          estadoGuardado ? (
            <Button variant="primary" onClick={() => setEstadoOpen(false)}>Entendido</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setEstadoOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setEstadoGuardado(true)}><CheckCircle2 className="h-4 w-4" /> Guardar estado</Button>
            </>
          )
        }
      >
        {estadoGuardado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">Estado actualizado</p>
            <p className="mt-1 text-sm text-graphite-500">El camión {camion.matricula} ahora figura como {estadoCamionMap[nuevoEstado].label}.</p>
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-xs font-medium text-graphite-600">Nuevo estado</label>
            <select value={nuevoEstado} onChange={(e) => setNuevoEstado(e.target.value as EstadoCamion)} className={inputCls}>
              {Object.entries(estadoCamionMap).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>
        )}
      </Modal>

      {/* Modal asignar chofer */}
      <Modal
        open={asignarOpen}
        onClose={() => setAsignarOpen(false)}
        title={asignado ? undefined : "Asignar chofer"}
        subtitle={asignado ? undefined : `Camión ${camion.matricula}`}
        size="sm"
        footer={
          asignado ? (
            <Button variant="primary" onClick={() => setAsignarOpen(false)}>Entendido</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setAsignarOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setAsignado(true)} disabled={!choferSel}>
                <UserPlus className="h-4 w-4" /> Asignar chofer
              </Button>
            </>
          )
        }
      >
        {asignado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">Chofer asignado</p>
            <p className="mt-1 text-sm text-graphite-500">
              {choferes.find((c) => c.id === choferSel)?.nombre} quedó asignado al camión {camion.matricula}.
            </p>
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-xs font-medium text-graphite-600">Chofer</label>
            <select value={choferSel} onChange={(e) => setChoferSel(e.target.value)} className={inputCls}>
              <option value="">Selecciona un chofer…</option>
              {choferesDisponibles.map((c) => <option key={c.id} value={c.id}>{c.nombre} · {c.licencia}</option>)}
            </select>
          </div>
        )}
      </Modal>

      {/* Modal acción documento (aprobar/rechazar) */}
      <Modal
        open={!!accionDoc}
        onClose={() => setAccionDoc(null)}
        size="sm"
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-base font-semibold text-graphite-900">
            Documento {accionDoc?.tipo === "aprobar" ? "aprobado" : "rechazado"}
          </p>
          <p className="mt-1 text-sm text-graphite-500">
            {accionDoc?.titulo} fue {accionDoc?.tipo === "aprobar" ? "aprobado" : "rechazado"} y se notificó al transportista.
          </p>
          <div className="mt-4">
            <Button variant="primary" onClick={() => setAccionDoc(null)}>Cerrar</Button>
          </div>
        </div>
      </Modal>

      {/* Modal ver documento */}
      <Modal
        open={!!docModal}
        onClose={() => setDocModal(null)}
        title={docModal?.titulo}
        subtitle="Vista previa del documento"
        size="md"
        footer={<Button variant="primary" onClick={() => setDocModal(null)}>Cerrar</Button>}
      >
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-graphite-200 bg-graphite-50/50 px-6 py-12 text-center">
          <FileText className="mb-3 h-12 w-12 text-graphite-300" />
          <p className="text-sm font-semibold text-graphite-700">{docModal?.titulo}</p>
          <p className="mt-1 text-xs text-graphite-500">Documento digitalizado · Camión {camion.matricula}</p>
          <p className="mt-3 text-xs text-graphite-400">Vista previa simulada (prototipo)</p>
        </div>
      </Modal>
    </>
  );
}

function Dato({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-graphite-400">
        <span className="text-graphite-400">{icon}</span> {label}
      </p>
      <p className="mt-1 text-sm font-medium text-graphite-800">{value}</p>
    </div>
  );
}
