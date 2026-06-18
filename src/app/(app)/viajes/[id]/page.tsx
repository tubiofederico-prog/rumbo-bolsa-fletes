"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  PageHeader, Card, CardHeader, Badge, Button, EmptyState,
  estadoFleteMap, estadoIncidenciaMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { MapMock } from "@/components/MapMock";
import { viajes as viajesBase, incidencias, soles } from "@/lib/data";
import type { Viaje, EstadoFlete } from "@/lib/types";
import {
  Truck, Building2, User, MapPin, Clock, DollarSign, RefreshCw,
  AlertTriangle, ArrowRight, CheckCircle2, Circle, Loader2, FileWarning,
} from "lucide-react";

// Mismos viajes extra definidos en la lista (mismo shape) para resolución por id
const viajesExtra: Viaje[] = [
  {
    id: "v4", fleteId: "f2", fleteCodigo: "FL-2026-0411", empresaNombre: "Agroindustrias del Valle S.A.C.",
    transportistaNombre: "Fletes Rápidos Perú S.A.C.", chofer: "José Manuel Torres", camion: "PQR-113 · Isuzu Forward",
    origen: "Ica", destino: "Lima (Mercado Mayorista)", estado: "tomado", progreso: 0,
    inicio: "19 Jun 2026, 14:00", etaEntrega: "19 Jun 2026, 22:00", precio: 2200,
    eventos: [
      { hora: "19 Jun, 12:10", titulo: "Flete tomado", detalle: "Asignado a Fletes Rápidos Perú", estado: "actual" },
      { hora: "19 Jun, 14:00", titulo: "Carga programada", detalle: "Planta de Ica", estado: "pendiente" },
      { hora: "19 Jun, 22:00", titulo: "Entrega estimada", detalle: "Mercado Mayorista Lima", estado: "pendiente" },
    ],
  },
  {
    id: "v5", fleteId: "f5", fleteCodigo: "FL-2026-0408", empresaNombre: "Café Altomayo Trading",
    transportistaNombre: "Carga Segura del Norte", chofer: "Pedro Ramírez Soto", camion: "JKL-221 · Mercedes Actros",
    origen: "Moyobamba, San Martín", destino: "Paita (Puerto)", estado: "tomado", progreso: 0,
    inicio: "21 Jun 2026, 07:00", etaEntrega: "22 Jun 2026, 18:00", precio: 5200,
    eventos: [
      { hora: "19 Jun, 15:00", titulo: "Flete tomado", detalle: "Asignado a Carga Segura del Norte", estado: "actual" },
      { hora: "21 Jun, 07:00", titulo: "Carga programada", detalle: "Moyobamba", estado: "pendiente" },
      { hora: "22 Jun, 18:00", titulo: "Entrega estimada", detalle: "Puerto de Paita", estado: "pendiente" },
    ],
  },
  {
    id: "v6", fleteId: "f7", fleteCodigo: "FL-2026-0406", empresaNombre: "Granos Andinos S.R.L.",
    transportistaNombre: "Logística Andina E.I.R.L.", chofer: "Marco Antonio Quispe", camion: "GHI-905 · Hyundai HD",
    origen: "Juliaca", destino: "Lima", estado: "finalizado", progreso: 100,
    inicio: "16 Jun 2026, 06:00", etaEntrega: "17 Jun 2026, 20:00", precio: 4600,
    eventos: [
      { hora: "15 Jun, 22:00", titulo: "Flete tomado", detalle: "Asignado a Logística Andina", estado: "completo" },
      { hora: "16 Jun, 06:00", titulo: "Cargado", detalle: "440 sacos de quinua", estado: "completo" },
      { hora: "17 Jun, 19:40", titulo: "Entregado", detalle: "Recepción conforme en Lima", estado: "completo" },
      { hora: "17 Jun, 21:00", titulo: "Finalizado", detalle: "Pago liquidado", estado: "completo" },
    ],
  },
  {
    id: "v7", fleteId: "f9", fleteCodigo: "FL-2026-0404", empresaNombre: "Molinera Norteña E.I.R.L.",
    transportistaNombre: "Carga Segura del Norte", chofer: "Pedro Ramírez Soto", camion: "JKL-221 · Mercedes Actros",
    origen: "Lambayeque", destino: "Trujillo", estado: "cancelado", progreso: 0,
    inicio: "18 Jun 2026, 09:00", etaEntrega: "18 Jun 2026, 15:00", precio: 1800,
    eventos: [
      { hora: "17 Jun, 16:00", titulo: "Flete tomado", detalle: "Asignado a Carga Segura del Norte", estado: "completo" },
      { hora: "17 Jun, 18:20", titulo: "Cancelado", detalle: "Cambio de programación de la empresa", estado: "completo" },
    ],
  },
];

const todosViajes: Viaje[] = [...viajesBase, ...viajesExtra];

// Estados siguientes posibles (flujo visual)
const siguientesEstados: Record<EstadoFlete, EstadoFlete[]> = {
  publicado: ["tomado", "cancelado"],
  tomado: ["en_carga", "cancelado"],
  en_carga: ["en_transito", "cancelado"],
  en_transito: ["entregado"],
  entregado: ["finalizado"],
  finalizado: [],
  cancelado: [],
};

const tiposIncidencia = ["Demora", "Problema con carga", "Problema documental", "Problema de pago", "Reclamo de empresa", "Reclamo de transportista"];

export default function ViajeDetallePage() {
  const params = useParams();
  const id = String(params.id);
  const viaje = todosViajes.find((v) => v.id === id);

  const [openEstado, setOpenEstado] = useState(false);
  const [openIncidencia, setOpenIncidencia] = useState(false);
  const [enviadaInc, setEnviadaInc] = useState(false);

  if (!viaje) {
    return (
      <div>
        <PageHeader
          title="Viaje no encontrado"
          breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Viajes", href: "/viajes" }, { label: "Detalle" }]}
        />
        <EmptyState
          title="No encontramos este viaje"
          detail="El viaje que buscas no existe o fue removido del seguimiento."
          icon={<Truck className="h-8 w-8" />}
        />
        <div className="mt-4">
          <Button href="/viajes" variant="secondary"><ArrowRight className="h-4 w-4 rotate-180" />Volver a viajes</Button>
        </div>
      </div>
    );
  }

  const est = estadoFleteMap[viaje.estado];
  const incsAsociadas = incidencias.filter((i) => i.fleteCodigo === viaje.fleteCodigo);
  const proximos = siguientesEstados[viaje.estado];

  const datos = [
    { icon: Building2, label: "Empresa", value: viaje.empresaNombre },
    { icon: Truck, label: "Transportista", value: viaje.transportistaNombre },
    { icon: User, label: "Chofer", value: viaje.chofer },
    { icon: Truck, label: "Camión", value: viaje.camion },
    { icon: MapPin, label: "Ruta", value: `${viaje.origen} → ${viaje.destino}` },
    { icon: Clock, label: "Inicio", value: viaje.inicio },
    { icon: Clock, label: "ETA entrega", value: viaje.etaEntrega },
    { icon: DollarSign, label: "Precio del flete", value: soles(viaje.precio) },
  ];

  return (
    <div>
      <PageHeader
        title={`Viaje ${viaje.fleteCodigo}`}
        subtitle={`${viaje.origen} → ${viaje.destino}`}
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Viajes", href: "/viajes" }, { label: viaje.fleteCodigo }]}
        actions={
          <>
            <Badge tone={est.tone} dot>{est.label}</Badge>
            <Button onClick={() => setOpenEstado(true)}><RefreshCw className="h-4 w-4" />Actualizar estado</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Datos del viaje */}
        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader title="Datos del viaje" subtitle="Información operativa y de partes involucradas" />
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 p-5 sm:grid-cols-2">
            {datos.map((d) => (
              <div key={d.label} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-graphite-100 text-graphite-500">
                  <d.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-graphite-500">{d.label}</p>
                  <p className="mt-0.5 text-sm font-medium text-graphite-900">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Timeline */}
        <Card className="animate-fade-in">
          <CardHeader title="Línea de tiempo" subtitle="Eventos del viaje" />
          <div className="p-5">
            <ol className="relative space-y-5 border-l border-graphite-200 pl-6">
              {viaje.eventos.map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full bg-white">
                    {e.estado === "completo" ? (
                      <CheckCircle2 className="h-5 w-5 text-accent-500" />
                    ) : e.estado === "actual" ? (
                      <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-graphite-300" />
                    )}
                  </span>
                  <p className={`text-sm font-semibold ${e.estado === "pendiente" ? "text-graphite-400" : "text-graphite-900"}`}>{e.titulo}</p>
                  <p className="text-xs text-graphite-500">{e.detalle}</p>
                  <p className="mt-0.5 text-[11px] text-graphite-400">{e.hora}</p>
                </li>
              ))}
            </ol>
          </div>
        </Card>
      </div>

      {/* Mapa */}
      <Card className="mt-6 animate-fade-in">
        <CardHeader title="Ubicación en mapa" subtitle="Posición simulada del camión sobre la ruta" />
        <div className="p-5">
          <MapMock
            height={280}
            rutas={[{ from: { x: 18, y: 72 }, to: { x: 82, y: 26 } }]}
            puntos={[
              { x: 18, y: 72, label: viaje.origen, tone: "brand" },
              { x: 18 + (82 - 18) * (viaje.progreso / 100), y: 72 + (26 - 72) * (viaje.progreso / 100), label: viaje.camion.split(" · ")[0], tone: "amber", moving: viaje.estado === "en_transito" || viaje.estado === "en_carga" },
              { x: 82, y: 26, label: viaje.destino, tone: "accent" },
            ]}
          />
        </div>
      </Card>

      {/* Incidencias asociadas */}
      <Card className="mt-6 animate-fade-in">
        <CardHeader
          title="Incidencias asociadas"
          subtitle={`${incsAsociadas.length} incidencia(s) vinculada(s) a este flete`}
          action={<Button variant="secondary" size="sm" onClick={() => { setEnviadaInc(false); setOpenIncidencia(true); }}><AlertTriangle className="h-4 w-4" />Reportar incidencia</Button>}
        />
        <div className="p-5">
          {incsAsociadas.length === 0 ? (
            <EmptyState title="Sin incidencias" detail="Este viaje no tiene incidencias reportadas." icon={<FileWarning className="h-7 w-7" />} />
          ) : (
            <div className="space-y-3">
              {incsAsociadas.map((inc) => {
                const ei = estadoIncidenciaMap[inc.estado];
                const prioTone = inc.prioridad === "alta" ? "red" : inc.prioridad === "media" ? "amber" : "gray";
                return (
                  <div key={inc.id} className="flex items-start justify-between gap-4 rounded-xl border border-graphite-200/70 bg-white p-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-graphite-900">{inc.codigo}</span>
                        <Badge tone="gray">{inc.tipo}</Badge>
                        <Badge tone={prioTone}>Prioridad {inc.prioridad}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-graphite-600">{inc.descripcion}</p>
                      <p className="mt-1 text-xs text-graphite-400">{inc.reportadoPor} · {inc.fecha}</p>
                    </div>
                    <Badge tone={ei.tone} dot>{ei.label}</Badge>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Card>

      {/* Modal actualizar estado */}
      <Modal
        open={openEstado}
        onClose={() => setOpenEstado(false)}
        title="Actualizar estado del viaje"
        subtitle={`Estado actual: ${est.label}`}
        footer={<Button variant="secondary" onClick={() => setOpenEstado(false)}>Cerrar</Button>}
      >
        {proximos.length === 0 ? (
          <EmptyState title="Sin transiciones disponibles" detail="Este viaje está en un estado final." />
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-graphite-500">Selecciona el nuevo estado para este viaje:</p>
            {proximos.map((s) => {
              const m = estadoFleteMap[s];
              return (
                <button
                  key={s}
                  onClick={() => setOpenEstado(false)}
                  className="flex w-full items-center justify-between rounded-xl border border-graphite-200 px-4 py-3 text-left transition-colors hover:border-brand-400 hover:bg-brand-50/40"
                >
                  <span className="text-sm font-medium text-graphite-800">Marcar como {m.label}</span>
                  <Badge tone={m.tone} dot>{m.label}</Badge>
                </button>
              );
            })}
          </div>
        )}
      </Modal>

      {/* Modal reportar incidencia */}
      <Modal
        open={openIncidencia}
        onClose={() => setOpenIncidencia(false)}
        title="Reportar incidencia"
        subtitle={`Flete ${viaje.fleteCodigo}`}
        footer={
          enviadaInc ? (
            <Button onClick={() => setOpenIncidencia(false)}>Listo</Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setOpenIncidencia(false)}>Cancelar</Button>
              <Button onClick={() => setEnviadaInc(true)}>Reportar incidencia</Button>
            </>
          )
        }
      >
        {enviadaInc ? (
          <div className="py-4 text-center">
            <SuccessCheck />
            <p className="mt-4 text-sm font-semibold text-graphite-900">Incidencia registrada</p>
            <p className="mt-1 text-xs text-graphite-500">El equipo de operaciones la revisará a la brevedad.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-graphite-600">Tipo de incidencia</label>
              <select className="mt-1 w-full rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none">
                {tiposIncidencia.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-graphite-600">Descripción</label>
              <textarea rows={4} placeholder="Describe lo ocurrido…" className="mt-1 w-full resize-none rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-400 focus:outline-none" />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
