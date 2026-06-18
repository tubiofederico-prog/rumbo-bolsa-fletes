"use client";

import { useState } from "react";
import {
  PageHeader, StatCard, Card, Badge, Button, EmptyState,
  estadoIncidenciaMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { incidencias, fletes } from "@/lib/data";
import type { Incidencia } from "@/lib/types";
import {
  AlertTriangle, Search, CheckCircle2, Flame, Plus, Eye,
} from "lucide-react";

const tiposIncidencia = ["Demora", "Problema con carga", "Problema documental", "Problema de pago", "Reclamo de empresa", "Reclamo de transportista"];

const prioTone = (p: Incidencia["prioridad"]) => (p === "alta" ? "red" : p === "media" ? "amber" : "gray");

export default function IncidenciasPage() {
  const [openCrear, setOpenCrear] = useState(false);
  const [creada, setCreada] = useState(false);
  const [detalle, setDetalle] = useState<Incidencia | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<string>("todos");
  const [filtroEstado, setFiltroEstado] = useState<string>("todos");

  const abiertas = incidencias.filter((i) => i.estado === "abierta").length;
  const enRevision = incidencias.filter((i) => i.estado === "en_revision").length;
  const resueltas = incidencias.filter((i) => i.estado === "resuelta").length;
  const altaPrio = incidencias.filter((i) => i.prioridad === "alta").length;

  const filtradas = incidencias.filter((i) =>
    (filtroTipo === "todos" || i.tipo === filtroTipo) &&
    (filtroEstado === "todos" || i.estado === filtroEstado)
  );

  return (
    <div>
      <PageHeader
        title="Incidencias"
        subtitle="Gestión de reportes y reclamos de la operación"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Incidencias" }]}
        actions={<Button onClick={() => { setCreada(false); setOpenCrear(true); }}><Plus className="h-4 w-4" />Crear incidencia</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Abiertas" value={String(abiertas)} accent="brand" icon={<AlertTriangle className="h-5 w-5" />} delta="Requieren atención" deltaTone="gray" />
        <StatCard label="En revisión" value={String(enRevision)} accent="amber" icon={<Search className="h-5 w-5" />} delta="En proceso" deltaTone="gray" />
        <StatCard label="Resueltas" value={String(resueltas)} accent="accent" icon={<CheckCircle2 className="h-5 w-5" />} delta="Cerradas" deltaTone="green" />
        <StatCard label="Alta prioridad" value={String(altaPrio)} accent="violet" icon={<Flame className="h-5 w-5" />} delta="Críticas" deltaTone="red" />
      </div>

      {/* Filtros */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div>
          <label className="mr-2 text-xs font-medium text-graphite-500">Tipo</label>
          <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)} className="rounded-xl border border-graphite-200 bg-white px-3 py-1.5 text-sm text-graphite-700 focus:border-brand-400 focus:outline-none">
            <option value="todos">Todos</option>
            {tiposIncidencia.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="mr-2 text-xs font-medium text-graphite-500">Estado</label>
          <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)} className="rounded-xl border border-graphite-200 bg-white px-3 py-1.5 text-sm text-graphite-700 focus:border-brand-400 focus:outline-none">
            <option value="todos">Todos</option>
            <option value="abierta">Abierta</option>
            <option value="en_revision">En revisión</option>
            <option value="resuelta">Resuelta</option>
          </select>
        </div>
      </div>

      {/* Lista de cards */}
      <div className="mt-4 space-y-3">
        {filtradas.length === 0 ? (
          <Card className="p-6"><EmptyState title="Sin incidencias" detail="No hay incidencias que coincidan con los filtros." icon={<AlertTriangle className="h-8 w-8" />} /></Card>
        ) : (
          filtradas.map((inc) => {
            const ei = estadoIncidenciaMap[inc.estado];
            return (
              <Card key={inc.id} hover className="animate-fade-in p-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-graphite-900">{inc.codigo}</span>
                      <Badge tone="gray">{inc.tipo}</Badge>
                      <Badge tone={prioTone(inc.prioridad)} dot>Prioridad {inc.prioridad}</Badge>
                      <Badge tone={ei.tone} dot>{ei.label}</Badge>
                    </div>
                    <p className="mt-1.5 text-sm text-graphite-600">{inc.descripcion}</p>
                    <p className="mt-1 text-xs text-graphite-400">
                      Flete <span className="font-medium text-graphite-600">{inc.fleteCodigo}</span> · {inc.reportadoPor} · {inc.fecha}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setDetalle(inc)}><Eye className="h-4 w-4" />Ver detalle</Button>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Modal crear incidencia */}
      <Modal
        open={openCrear}
        onClose={() => setOpenCrear(false)}
        title="Crear incidencia"
        subtitle="Registra un nuevo reporte de la operación"
        footer={
          creada ? (
            <Button onClick={() => setOpenCrear(false)}>Listo</Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setOpenCrear(false)}>Cancelar</Button>
              <Button onClick={() => setCreada(true)}>Guardar incidencia</Button>
            </>
          )
        }
      >
        {creada ? (
          <div className="py-4 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm font-semibold text-graphite-900">Incidencia creada</p>
            <p className="mt-1 text-xs text-graphite-500">Quedó registrada y asignada al equipo de operaciones.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-graphite-600">Tipo</label>
              <select className="mt-1 w-full rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none">
                {tiposIncidencia.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-graphite-600">Flete asociado</label>
              <select className="mt-1 w-full rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none">
                {fletes.map((f) => <option key={f.id}>{f.codigo} · {f.origen} → {f.destino}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-graphite-600">Prioridad</label>
              <select className="mt-1 w-full rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none">
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-graphite-600">Descripción</label>
              <textarea rows={4} placeholder="Describe la incidencia…" className="mt-1 w-full resize-none rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none" />
            </div>
          </div>
        )}
      </Modal>

      {/* Modal detalle */}
      <Modal
        open={!!detalle}
        onClose={() => setDetalle(null)}
        title={detalle ? `Incidencia ${detalle.codigo}` : ""}
        subtitle={detalle?.tipo}
        footer={
          detalle && detalle.estado !== "resuelta" ? (
            <>
              {detalle.estado === "abierta" && <Button variant="secondary" onClick={() => setDetalle(null)}>Marcar en revisión</Button>}
              <Button onClick={() => setDetalle(null)}>Resolver</Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => setDetalle(null)}>Cerrar</Button>
          )
        }
      >
        {detalle && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={estadoIncidenciaMap[detalle.estado].tone} dot>{estadoIncidenciaMap[detalle.estado].label}</Badge>
              <Badge tone={prioTone(detalle.prioridad)} dot>Prioridad {detalle.prioridad}</Badge>
            </div>
            <Info label="Flete asociado" value={detalle.fleteCodigo} />
            <Info label="Reportado por" value={detalle.reportadoPor} />
            <Info label="Fecha" value={detalle.fecha} />
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-graphite-500">Descripción</p>
              <p className="mt-1 text-sm text-graphite-700">{detalle.descripcion}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-graphite-50 pb-2">
      <span className="text-xs font-medium uppercase tracking-wide text-graphite-500">{label}</span>
      <span className="text-sm font-medium text-graphite-900">{value}</span>
    </div>
  );
}
