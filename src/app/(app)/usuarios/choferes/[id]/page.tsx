"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  User, CreditCard, Phone, Building2, Truck, Star, FileText, CheckCircle2, Ban,
} from "lucide-react";
import {
  PageHeader, Card, CardHeader, Button, Badge, Avatar, Stars, StatCard, Table, Th, Td, EmptyState,
  estadoUsuarioMap, estadoDocMap, estadoFleteMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { choferes, transportistas, documentos } from "@/lib/data";

const historial = [
  { ruta: "Virú → Callao", fecha: "12 Jun 2026", estado: "finalizado", calificacion: 5 },
  { ruta: "Trujillo → Lima", fecha: "08 Jun 2026", estado: "finalizado", calificacion: 5 },
  { ruta: "Chiclayo → Lima", fecha: "02 Jun 2026", estado: "finalizado", calificacion: 4 },
  { ruta: "Ica → Arequipa", fecha: "27 May 2026", estado: "entregado", calificacion: 5 },
  { ruta: "Lima → Sullana", fecha: "21 May 2026", estado: "cancelado", calificacion: 0 },
];

export default function ChoferDetallePage() {
  const params = useParams();
  const id = String(params.id);
  const chofer = useMemo(() => choferes.find((c) => c.id === id), [id]);

  const [accion, setAccion] = useState<"habilitar" | "suspender" | null>(null);
  const [confirmado, setConfirmado] = useState(false);

  if (!chofer) {
    return (
      <div>
        <PageHeader
          title="Chofer no encontrado"
          breadcrumbs={[
            { label: "Inicio", href: "/dashboard" },
            { label: "Choferes", href: "/usuarios/choferes" },
            { label: "Detalle" },
          ]}
        />
        <EmptyState
          title="No existe este chofer"
          detail="El registro que buscas no está disponible o fue eliminado."
          icon={<User className="h-8 w-8" />}
        />
        <div className="mt-4">
          <Button variant="secondary" href="/usuarios/choferes">Volver al listado</Button>
        </div>
      </div>
    );
  }

  const c = chofer;
  const em = estadoUsuarioMap[c.estado];
  const transportista = transportistas.find((t) => t.id === c.transportistaId);
  const docs = documentos.filter((d) => d.entidadTipo === "chofer" && d.entidad === c.nombre);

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
        title={c.nombre}
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Choferes", href: "/usuarios/choferes" },
          { label: c.nombre },
        ]}
      />

      <Card className="mb-5 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={c.nombre} color={c.fotoColor} size={64} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-graphite-900">{c.nombre}</h2>
                <Badge tone={em.tone} dot>{em.label}</Badge>
              </div>
              <p className="mt-0.5 text-sm text-graphite-500">{c.documento}</p>
              <div className="mt-1.5"><Stars rating={c.rating} /></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {c.estado === "aprobado" ? (
              <Button variant="danger" onClick={() => setAccion("suspender")}>
                <Ban className="h-4 w-4" /> Suspender
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setAccion("habilitar")}>
                <CheckCircle2 className="h-4 w-4" /> Habilitar
              </Button>
            )}
          </div>
        </div>
      </Card>

      <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Datos del chofer" />
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            {dato(<CreditCard className="h-4 w-4" />, "Licencia", c.licencia)}
            {dato(<Truck className="h-4 w-4" />, "Categoría", c.categoria)}
            {dato(<Phone className="h-4 w-4" />, "Teléfono", c.telefono)}
            {dato(
              <Building2 className="h-4 w-4" />,
              "Transportista",
              transportista ? (
                <a href={`/usuarios/transportistas/${transportista.id}`} className="text-brand-600 hover:underline">
                  {transportista.nombre}
                </a>
              ) : (
                "Sin asignar"
              ),
            )}
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-4">
          <StatCard label="Viajes" value={String(c.viajes)} icon={<Truck className="h-5 w-5" />} accent="brand" />
          <StatCard label="Rating" value={c.rating > 0 ? c.rating.toFixed(1) : "—"} icon={<Star className="h-5 w-5" />} accent="amber" />
        </div>
      </div>

      <Card className="mb-5">
        <CardHeader title="Documentación" subtitle="Habilitaciones del conductor" />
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

      <Card>
        <CardHeader title="Historial de viajes" subtitle="Últimas operaciones del conductor" />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr>
              <Th>Ruta</Th>
              <Th>Fecha</Th>
              <Th>Estado</Th>
              <Th>Calificación</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {historial.map((h, i) => {
              const fm = estadoFleteMap[h.estado];
              return (
                <tr key={i} className="transition hover:bg-graphite-50/50">
                  <Td><span className="font-medium text-graphite-900">{h.ruta}</span></Td>
                  <Td>{h.fecha}</Td>
                  <Td><Badge tone={fm.tone}>{fm.label}</Badge></Td>
                  <Td>{h.calificacion > 0 ? <Stars rating={h.calificacion} size={12} /> : <span className="text-xs text-graphite-400">—</span>}</Td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card>

      <Modal
        open={!!accion}
        onClose={cerrar}
        title={confirmado ? undefined : accion === "habilitar" ? "Habilitar chofer" : "Suspender chofer"}
        subtitle={confirmado ? undefined : c.nombre}
        footer={
          confirmado ? (
            <Button variant="secondary" onClick={cerrar}>Cerrar</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={cerrar}>Cancelar</Button>
              <Button variant={accion === "habilitar" ? "primary" : "danger"} onClick={() => setConfirmado(true)}>
                {accion === "habilitar" ? "Confirmar habilitación" : "Confirmar suspensión"}
              </Button>
            </>
          )
        }
      >
        {confirmado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm font-semibold text-graphite-900">
              {accion === "habilitar" ? "Chofer habilitado" : "Chofer suspendido"}
            </p>
            <p className="mt-1 text-sm text-graphite-500">Estado de habilitación actualizado.</p>
          </div>
        ) : (
          <p className="text-sm text-graphite-600">
            {accion === "habilitar"
              ? "El chofer podrá ser asignado a viajes. Verifica que su licencia y documentación estén vigentes."
              : "El chofer no podrá ser asignado a nuevos viajes mientras esté suspendido."}
          </p>
        )}
      </Modal>
    </div>
  );
}
