"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  Truck, Users, ShieldAlert, CheckCircle2, Ban, FileText, Mail, Phone, MapPin, Calendar, User,
} from "lucide-react";
import {
  PageHeader, Card, CardHeader, Button, Badge, Avatar, Stars, StatCard, Table, Th, Td, EmptyState,
  estadoUsuarioMap, estadoCamionMap, estadoDocMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { transportistas, camiones, choferes, documentos } from "@/lib/data";

export default function TransportistaDetallePage() {
  const params = useParams();
  const id = String(params.id);
  const transportista = useMemo(() => transportistas.find((t) => t.id === id), [id]);

  const [accion, setAccion] = useState<"aprobar" | "suspender" | null>(null);
  const [confirmado, setConfirmado] = useState(false);

  if (!transportista) {
    return (
      <div>
        <PageHeader
          title="Transportista no encontrado"
          breadcrumbs={[
            { label: "Inicio", href: "/dashboard" },
            { label: "Transportistas", href: "/usuarios/transportistas" },
            { label: "Detalle" },
          ]}
        />
        <EmptyState
          title="No existe este transportista"
          detail="El registro que buscas no está disponible o fue eliminado."
          icon={<Truck className="h-8 w-8" />}
        />
        <div className="mt-4">
          <Button variant="secondary" href="/usuarios/transportistas">Volver al listado</Button>
        </div>
      </div>
    );
  }

  const t = transportista;
  const em = estadoUsuarioMap[t.estado];
  const flota = camiones.filter((c) => c.transportistaId === t.id);
  const conductores = choferes.filter((c) => c.transportistaId === t.id);
  const docs = documentos.filter((d) => d.entidadTipo === "transportista" && d.entidad === t.nombre);

  const cerrar = () => {
    setAccion(null);
    setConfirmado(false);
  };

  const dato = (icon: React.ReactNode, label: string, value: React.ReactNode) => (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-graphite-400">{icon}</div>
      <div>
        <p className="text-xs text-graphite-500">{label}</p>
        <p className="text-sm font-medium text-graphite-800">{value}</p>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader
        title={t.nombre}
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Transportistas", href: "/usuarios/transportistas" },
          { label: t.nombre },
        ]}
      />

      <Card className="mb-5 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={t.nombre} color={t.fotoColor} size={64} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-graphite-900">{t.nombre}</h2>
                <Badge tone={em.tone} dot>{em.label}</Badge>
              </div>
              <p className="mt-0.5 text-sm text-graphite-500">RUC {t.ruc}</p>
              <div className="mt-1.5"><Stars rating={t.rating} /></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {t.estado === "aprobado" ? (
              <Button variant="danger" onClick={() => setAccion("suspender")}>
                <Ban className="h-4 w-4" /> Suspender
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setAccion("aprobar")}>
                <CheckCircle2 className="h-4 w-4" /> Aprobar
              </Button>
            )}
          </div>
        </div>
      </Card>

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Viajes completados" value={String(t.viajesCompletados)} icon={<Truck className="h-5 w-5" />} accent="brand" />
        <StatCard label="Puntualidad" value={`${t.puntualidad}%`} icon={<Calendar className="h-5 w-5" />} accent="accent" />
        <StatCard label="Cumplimiento" value={`${t.cumplimiento}%`} icon={<CheckCircle2 className="h-5 w-5" />} accent="cyan" />
        <StatCard label="Incidencias" value={String(t.incidencias)} icon={<ShieldAlert className="h-5 w-5" />} accent="amber" />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader title="Datos del transportista" />
          <div className="grid grid-cols-1 gap-4 p-5">
            {dato(<User className="h-4 w-4" />, "Responsable", t.responsable)}
            {dato(<Mail className="h-4 w-4" />, "Email", t.email)}
            {dato(<Phone className="h-4 w-4" />, "Teléfono", t.telefono)}
            {dato(<MapPin className="h-4 w-4" />, "Ciudad", t.ciudad)}
            {dato(<Calendar className="h-4 w-4" />, "Cliente desde", t.desde)}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-graphite-400"><MapPin className="h-4 w-4" /></div>
              <div>
                <p className="text-xs text-graphite-500">Zonas de operación</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {t.zonas.map((z) => (
                    <span key={z} className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                      {z}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="Flota asociada" subtitle={`${flota.length} unidades registradas`} />
          {flota.length === 0 ? (
            <div className="p-5"><EmptyState title="Sin camiones asociados" /></div>
          ) : (
            <Table>
              <thead className="border-b border-graphite-100 bg-graphite-50/50">
                <tr>
                  <Th>Matrícula</Th>
                  <Th>Tipo</Th>
                  <Th>Capacidad</Th>
                  <Th>Estado</Th>
                  <Th></Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite-50">
                {flota.map((c) => {
                  const cm = estadoCamionMap[c.estado];
                  return (
                    <tr key={c.id} className="transition hover:bg-graphite-50/50">
                      <Td><span className="font-semibold text-graphite-900">{c.matricula}</span></Td>
                      <Td>{c.tipo}</Td>
                      <Td>{c.capacidadTon} t</Td>
                      <Td><Badge tone={cm.tone} dot>{cm.label}</Badge></Td>
                      <Td className="text-right">
                        <Button variant="ghost" size="sm" href={`/flota/${c.id}`}>Ver</Button>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Card>
      </div>

      <Card className="mb-5">
        <CardHeader title="Choferes" subtitle={`${conductores.length} conductores asociados`} />
        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {conductores.length === 0 ? (
            <div className="col-span-full"><EmptyState title="Sin choferes asociados" /></div>
          ) : (
            conductores.map((c) => {
              const cm = estadoUsuarioMap[c.estado];
              return (
                <div key={c.id} className="flex items-center gap-3 rounded-xl border border-graphite-200/70 p-3">
                  <Avatar name={c.nombre} color={c.fotoColor} size={44} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-graphite-900">{c.nombre}</p>
                    <p className="text-xs text-graphite-500">Licencia {c.licencia}</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <Stars rating={c.rating} size={12} />
                      <Badge tone={cm.tone}>{cm.label}</Badge>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>

      <Card>
        <CardHeader title="Documentación" subtitle="Habilitaciones y seguros vigentes" />
        {docs.length === 0 ? (
          <div className="p-5"><EmptyState title="Sin documentación registrada" /></div>
        ) : (
          <div className="divide-y divide-graphite-50">
            {docs.map((d) => {
              const dm = estadoDocMap[d.estado];
              return (
                <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-graphite-100 text-graphite-500">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-graphite-900">{d.titulo}</p>
                      <p className="text-xs text-graphite-500">{d.tipo} · Vence: {d.vence}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={dm.tone} dot>{dm.label}</Badge>
                    <Button variant="secondary" size="sm">Aprobar</Button>
                    <Button variant="ghost" size="sm">Rechazar</Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Modal
        open={!!accion}
        onClose={cerrar}
        title={confirmado ? undefined : accion === "aprobar" ? "Aprobar transportista" : "Suspender transportista"}
        subtitle={confirmado ? undefined : t.nombre}
        footer={
          confirmado ? (
            <Button variant="secondary" onClick={cerrar}>Cerrar</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={cerrar}>Cancelar</Button>
              <Button variant={accion === "aprobar" ? "primary" : "danger"} onClick={() => setConfirmado(true)}>
                {accion === "aprobar" ? "Confirmar aprobación" : "Confirmar suspensión"}
              </Button>
            </>
          )
        }
      >
        {confirmado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm font-semibold text-graphite-900">
              {accion === "aprobar" ? "Transportista aprobado" : "Transportista suspendido"}
            </p>
            <p className="mt-1 text-sm text-graphite-500">Estado actualizado en la plataforma.</p>
          </div>
        ) : (
          <p className="text-sm text-graphite-600">
            {accion === "aprobar"
              ? "El transportista podrá tomar fletes y operar en la plataforma."
              : "El transportista no podrá tomar nuevos fletes mientras esté suspendido."}
          </p>
        )}
      </Modal>
    </div>
  );
}
