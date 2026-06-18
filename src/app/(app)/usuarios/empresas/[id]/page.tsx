"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Building2, Mail, Phone, MapPin, Briefcase, CalendarClock, Package,
  Star, Check, X, PauseCircle, FileText, ArrowRight,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, StatCard, Avatar, Stars, EmptyState,
  Table, Th, Td, estadoUsuarioMap, estadoDocMap, estadoFleteMap, PageHeader,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { empresas, documentos, fletes, soles } from "@/lib/data";

type Accion = "aprobar" | "suspender" | "rechazar";

const accionMeta: Record<Accion, { titulo: string; verbo: string }> = {
  aprobar: { titulo: "Empresa aprobada", verbo: "aprobó" },
  suspender: { titulo: "Empresa suspendida", verbo: "suspendió" },
  rechazar: { titulo: "Empresa rechazada", verbo: "rechazó" },
};

export default function EmpresaDetallePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const empresa = empresas.find((e) => e.id === id);

  const [modal, setModal] = useState<Accion | null>(null);
  const [docModal, setDocModal] = useState<{ tipo: "aprobar" | "rechazar"; titulo: string } | null>(null);

  if (!empresa) {
    return (
      <div className="animate-fade-in">
        <PageHeader
          title="Empresa no encontrada"
          breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios", href: "/usuarios" }, { label: "Empresas", href: "/usuarios/empresas" }]}
        />
        <EmptyState
          title="No existe la empresa solicitada"
          detail="Es posible que el registro haya sido eliminado o el enlace sea incorrecto."
          icon={<Building2 className="h-10 w-10" />}
        />
        <div className="mt-4">
          <Button href="/usuarios/empresas" variant="secondary">Volver al listado</Button>
        </div>
      </div>
    );
  }

  const em = estadoUsuarioMap[empresa.estado];
  const docsEmpresa = documentos.filter(
    (d) => d.entidadTipo === "empresa" && d.entidad.toLowerCase().includes(empresa.nombre.toLowerCase()),
  );
  const fletesEmpresa = fletes.filter((f) => f.empresaId === empresa.id);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Perfil de empresa"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios", href: "/usuarios" }, { label: "Empresas", href: "/usuarios/empresas" }, { label: empresa.nombre }]}
      />

      <Card className="mb-6 p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={empresa.nombre} color={empresa.logoColor} size={64} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-graphite-900">{empresa.nombre}</h2>
                <Badge tone={em.tone} dot>{em.label}</Badge>
              </div>
              <p className="mt-1 text-sm text-graphite-500">RUC {empresa.ruc} · {empresa.rubro}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {empresa.estado !== "aprobado" && (
              <Button onClick={() => setModal("aprobar")} variant="primary"><Check className="h-4 w-4" /> Aprobar</Button>
            )}
            {empresa.estado !== "suspendido" && (
              <Button onClick={() => setModal("suspender")} variant="secondary"><PauseCircle className="h-4 w-4" /> Suspender</Button>
            )}
            {empresa.estado !== "rechazado" && (
              <Button onClick={() => setModal("rechazar")} variant="ghost" className="text-red-600 hover:bg-red-50"><X className="h-4 w-4" /> Rechazar</Button>
            )}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader title="Datos de contacto" subtitle="Información de la empresa cargadora." />
          <dl className="divide-y divide-graphite-50">
            {[
              { icon: Mail, label: "Email", value: empresa.email },
              { icon: Phone, label: "Teléfono", value: empresa.telefono },
              { icon: MapPin, label: "Dirección", value: `${empresa.direccion}, ${empresa.ciudad}` },
              { icon: Briefcase, label: "Rubro", value: empresa.rubro },
              { icon: Building2, label: "Contacto", value: empresa.contacto },
              { icon: CalendarClock, label: "En Rumbo desde", value: empresa.desde },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="flex items-start gap-3 px-5 py-3.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-graphite-400" />
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-graphite-400">{row.label}</dt>
                    <dd className="text-sm text-graphite-700">{row.value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Card>

        <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
          <StatCard label="Fletes publicados" value={String(empresa.fletesPublicados)} icon={<Package className="h-5 w-5" />} accent="brand" />
          <StatCard label="Rating" value={empresa.rating > 0 ? empresa.rating.toFixed(1) : "—"} icon={<Star className="h-5 w-5" />} accent="amber" />
          <StatCard label="Antigüedad" value={empresa.desde} icon={<CalendarClock className="h-5 w-5" />} accent="cyan" />
          <div className="sm:col-span-3">
            <Card className="flex items-center gap-3 p-5">
              <Stars rating={empresa.rating} size={18} />
              <span className="text-sm text-graphite-500">Calificación promedio según operaciones cerradas en la plataforma.</span>
            </Card>
          </div>
        </div>
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Documentación"
          subtitle="Validación documental de la empresa."
          action={<Badge tone="gray">{docsEmpresa.length} documentos</Badge>}
        />
        <div className="p-4">
          {docsEmpresa.length === 0 ? (
            <EmptyState
              title="Sin documentos cargados"
              detail="Aún no se ha subido documentación para esta empresa."
              icon={<FileText className="h-10 w-10" />}
            />
          ) : (
            <ul className="space-y-2">
              {docsEmpresa.map((d) => {
                const dm = estadoDocMap[d.estado];
                return (
                  <li key={d.id} className="flex flex-col gap-3 rounded-xl border border-graphite-100 bg-graphite-50/40 p-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-graphite-500 ring-1 ring-graphite-200">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-graphite-900">{d.titulo}</p>
                        <p className="text-xs text-graphite-500">{d.tipo} · Subido {d.subido} · Vence {d.vence}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone={dm.tone} dot>{dm.label}</Badge>
                      <Button onClick={() => setDocModal({ tipo: "rechazar", titulo: d.titulo })} variant="secondary" size="sm"><X className="h-4 w-4" /></Button>
                      <Button onClick={() => setDocModal({ tipo: "aprobar", titulo: d.titulo })} variant="primary" size="sm"><Check className="h-4 w-4" /></Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Últimos fletes" subtitle="Fletes publicados por esta empresa." />
        {fletesEmpresa.length === 0 ? (
          <div className="p-6">
            <EmptyState title="Sin fletes" detail="Esta empresa aún no ha publicado fletes." icon={<Package className="h-10 w-10" />} />
          </div>
        ) : (
          <Table>
            <thead className="border-b border-graphite-100 bg-graphite-50/50">
              <tr>
                <Th>Código</Th>
                <Th>Ruta</Th>
                <Th>Carga</Th>
                <Th>Precio</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acción</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-50">
              {fletesEmpresa.map((f) => {
                const fm = estadoFleteMap[f.estado];
                return (
                  <tr key={f.id} className="transition hover:bg-graphite-50/50">
                    <Td className="font-medium text-graphite-900">{f.codigo}</Td>
                    <Td>{f.origen} → {f.destino}</Td>
                    <Td>{f.tipoCarga}</Td>
                    <Td className="font-semibold text-graphite-900">{soles(f.precio)}</Td>
                    <Td><Badge tone={fm.tone} dot>{fm.label}</Badge></Td>
                    <Td>
                      <div className="flex justify-end">
                        <Button href={`/fletes/${f.id}`} variant="ghost" size="sm">Ver <ArrowRight className="h-4 w-4" /></Button>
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
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal ? accionMeta[modal].titulo : ""}
        footer={<Button onClick={() => setModal(null)} variant="primary">Entendido</Button>}
      >
        {modal && (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm text-graphite-700">
              Se {accionMeta[modal].verbo} a <span className="font-semibold">{empresa.nombre}</span>.
            </p>
          </div>
        )}
      </Modal>

      <Modal
        open={!!docModal}
        onClose={() => setDocModal(null)}
        title={docModal?.tipo === "aprobar" ? "Documento aprobado" : "Documento rechazado"}
        footer={<Button onClick={() => setDocModal(null)} variant="primary">Entendido</Button>}
      >
        {docModal && (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm text-graphite-700">
              Se {docModal.tipo === "aprobar" ? "aprobó" : "rechazó"} el documento <span className="font-semibold">{docModal.titulo}</span>.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
