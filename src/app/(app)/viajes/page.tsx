"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PageHeader, StatCard, Card, Badge, Button, ProgressBar, EmptyState,
  Table, Th, Td, estadoFleteMap,
} from "@/components/ui";
import { viajes as viajesBase, soles } from "@/lib/data";
import type { Viaje } from "@/lib/types";
import { Truck, CalendarClock, CheckCircle2, XCircle, ArrowRight, Route } from "lucide-react";

// Viajes extra locales para llenar las pestañas (mismo shape Viaje)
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

type Tab = "activos" | "programados" | "finalizados" | "cancelados";

const tabs: { key: Tab; label: string; estados: Viaje["estado"][] }[] = [
  { key: "activos", label: "Activos", estados: ["en_carga", "en_transito"] },
  { key: "programados", label: "Programados", estados: ["tomado"] },
  { key: "finalizados", label: "Finalizados", estados: ["entregado", "finalizado"] },
  { key: "cancelados", label: "Cancelados", estados: ["cancelado"] },
];

export default function ViajesPage() {
  const [tab, setTab] = useState<Tab>("activos");

  const enCurso = todosViajes.filter((v) => ["en_carga", "en_transito"].includes(v.estado)).length;
  const programados = todosViajes.filter((v) => v.estado === "tomado").length;
  const finalizados = todosViajes.filter((v) => ["entregado", "finalizado"].includes(v.estado)).length;
  const cancelados = todosViajes.filter((v) => v.estado === "cancelado").length;

  const activeTab = tabs.find((t) => t.key === tab)!;
  const filtrados = todosViajes.filter((v) => activeTab.estados.includes(v.estado));

  const count = (t: Tab) => {
    const def = tabs.find((x) => x.key === t)!;
    return todosViajes.filter((v) => def.estados.includes(v.estado)).length;
  };

  return (
    <div>
      <PageHeader
        title="Gestión de viajes"
        subtitle="Seguimiento operativo de todos los fletes en ejecución"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Viajes" }]}
        actions={<Button href="/tracking" variant="secondary"><Route className="h-4 w-4" />Mapa en vivo</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="En curso" value={String(enCurso)} accent="violet" icon={<Truck className="h-5 w-5" />} delta="Operando ahora" deltaTone="gray" />
        <StatCard label="Programados" value={String(programados)} accent="cyan" icon={<CalendarClock className="h-5 w-5" />} delta="Por iniciar" deltaTone="gray" />
        <StatCard label="Finalizados" value={String(finalizados)} accent="accent" icon={<CheckCircle2 className="h-5 w-5" />} delta="Entregados conformes" deltaTone="green" />
        <StatCard label="Cancelados" value={String(cancelados)} accent="amber" icon={<XCircle className="h-5 w-5" />} delta="Histórico" deltaTone="gray" />
      </div>

      {/* Segmented control */}
      <div className="mt-6 inline-flex flex-wrap gap-1 rounded-2xl bg-graphite-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-all ${
              tab === t.key ? "bg-white text-graphite-900 shadow-sm" : "text-graphite-500 hover:text-graphite-700"
            }`}
          >
            {t.label}
            <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${tab === t.key ? "bg-brand-50 text-brand-600" : "bg-graphite-200 text-graphite-500"}`}>{count(t.key)}</span>
          </button>
        ))}
      </div>

      <Card className="mt-4 animate-fade-in">
        {filtrados.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="Sin viajes en esta categoría"
              detail="No hay viajes que coincidan con el estado seleccionado."
              icon={<Truck className="h-8 w-8" />}
            />
          </div>
        ) : (
          <Table>
            <thead className="border-b border-graphite-100 bg-graphite-50/50">
              <tr>
                <Th>Código</Th>
                <Th>Ruta</Th>
                <Th>Transportista</Th>
                <Th>Chofer</Th>
                <Th>Camión</Th>
                <Th>Estado</Th>
                <Th className="w-40">Progreso</Th>
                <Th>ETA entrega</Th>
                <Th className="text-right">Precio</Th>
                <Th />
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-50">
              {filtrados.map((v) => {
                const est = estadoFleteMap[v.estado];
                return (
                  <tr key={v.id} className="transition-colors hover:bg-graphite-50/60">
                    <Td><span className="font-semibold text-graphite-900">{v.fleteCodigo}</span></Td>
                    <Td>
                      <div className="flex items-center gap-1.5 text-graphite-700">
                        <span>{v.origen}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-graphite-400" />
                        <span>{v.destino}</span>
                      </div>
                    </Td>
                    <Td>{v.transportistaNombre}</Td>
                    <Td>{v.chofer}</Td>
                    <Td><span className="text-xs text-graphite-500">{v.camion}</span></Td>
                    <Td><Badge tone={est.tone} dot>{est.label}</Badge></Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <div className="w-24"><ProgressBar value={v.progreso} tone={v.estado === "cancelado" ? "amber" : v.progreso === 100 ? "accent" : "brand"} /></div>
                        <span className="text-xs font-medium text-graphite-600">{v.progreso}%</span>
                      </div>
                    </Td>
                    <Td><span className="text-xs text-graphite-600">{v.etaEntrega}</span></Td>
                    <Td className="text-right font-semibold text-graphite-900">{soles(v.precio)}</Td>
                    <Td className="text-right">
                      <Link href={`/viajes/${v.id}`} className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700">
                        Ver detalle <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}
