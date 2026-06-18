"use client";

import { useState } from "react";
import {
  PageHeader, Card, Badge, Button, EmptyState,
  estadoFleteMap,
} from "@/components/ui";
import { MapMock } from "@/components/MapMock";
import { viajes, soles } from "@/lib/data";
import type { Viaje } from "@/lib/types";
import {
  Truck, MapPin, Clock, Package, CheckCircle2, Circle, Loader2, Radio, ArrowRight,
} from "lucide-react";

// Viajes activos extra (mismo shape) para enriquecer el mapa en vivo
const activosExtra: Viaje[] = [
  {
    id: "v8", fleteId: "f10", fleteCodigo: "FL-2026-0403", empresaNombre: "Insumos Agro Perú S.A.C.",
    transportistaNombre: "Logística Andina E.I.R.L.", chofer: "Marco Antonio Quispe", camion: "VWX-052 · Volvo FH",
    origen: "Lima", destino: "Ica", estado: "en_transito", progreso: 44,
    inicio: "20 Jun 2026, 10:00", etaEntrega: "20 Jun 2026, 16:00", precio: 1400,
    eventos: [
      { hora: "20 Jun, 09:40", titulo: "Flete tomado", detalle: "Asignado a Logística Andina", estado: "completo" },
      { hora: "20 Jun, 10:10", titulo: "Cargado", detalle: "Semillas certificadas", estado: "completo" },
      { hora: "20 Jun, 13:00", titulo: "En tránsito", detalle: "Paso por Cañete", estado: "actual" },
      { hora: "20 Jun, 16:00", titulo: "Entrega estimada", detalle: "Almacén de Ica", estado: "pendiente" },
    ],
  },
];

// Solo viajes en curso (en_carga / en_transito)
const viajesActivos: Viaje[] = [...viajes, ...activosExtra].filter((v) =>
  ["en_carga", "en_transito"].includes(v.estado)
);

// Coordenadas de mapa asignadas por viaje (origen, posición actual, destino)
const coords: Record<string, { origen: { x: number; y: number }; destino: { x: number; y: number } }> = {
  v1: { origen: { x: 30, y: 78 }, destino: { x: 22, y: 14 } },
  v2: { origen: { x: 24, y: 26 }, destino: { x: 36, y: 70 } },
  v8: { origen: { x: 40, y: 60 }, destino: { x: 52, y: 84 } },
};

const fallbackCoords = { origen: { x: 20, y: 80 }, destino: { x: 80, y: 20 } };

type Filtro = "todos" | "en_transito" | "en_carga";

const filtros: { key: Filtro; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "en_transito", label: "En tránsito" },
  { key: "en_carga", label: "En carga" },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function TrackingPage() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = viajesActivos.filter((v) => filtro === "todos" || v.estado === filtro);
  const [selId, setSelId] = useState<string>(lista[0]?.id ?? viajesActivos[0]?.id ?? "");

  const seleccionado = viajesActivos.find((v) => v.id === selId);

  // Puntos del mapa: origen + camión (moving) + destino por viaje listado
  const puntos = lista.flatMap((v) => {
    const c = coords[v.id] ?? fallbackCoords;
    const camionPos = {
      x: lerp(c.origen.x, c.destino.x, v.progreso / 100),
      y: lerp(c.origen.y, c.destino.y, v.progreso / 100),
    };
    const activo = v.id === selId;
    const camionTone: "amber" | "accent" = v.estado === "en_carga" ? "amber" : "accent";
    return [
      { x: c.origen.x, y: c.origen.y, label: v.origen, tone: "brand" as const },
      { x: camionPos.x, y: camionPos.y, label: `${v.camion.split(" · ")[0]}${activo ? " ●" : ""}`, tone: camionTone, moving: true },
      { x: c.destino.x, y: c.destino.y, label: v.destino, tone: "accent" as const },
    ];
  });

  const rutas = lista.map((v) => {
    const c = coords[v.id] ?? fallbackCoords;
    return { from: c.origen, to: c.destino };
  });

  return (
    <div>
      <PageHeader
        title="Tracking y mapa en vivo"
        subtitle="Seguimiento en tiempo real de la flota en operación"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Tracking" }]}
        actions={<Badge tone="green" dot><span className="inline-flex items-center gap-1"><Radio className="h-3 w-3" />En vivo</span></Badge>}
      />

      {/* Chips de filtro */}
      <div className="mb-4 inline-flex flex-wrap gap-1 rounded-2xl bg-graphite-100 p-1">
        {filtros.map((f) => (
          <button
            key={f.key}
            onClick={() => setFiltro(f.key)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-all ${
              filtro === f.key ? "bg-white text-graphite-900 shadow-sm" : "text-graphite-500 hover:text-graphite-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Panel lateral lista */}
        <Card className="animate-fade-in lg:col-span-1">
          <div className="border-b border-graphite-100 px-5 py-4">
            <h3 className="text-sm font-semibold text-graphite-900">Viajes activos</h3>
            <p className="mt-0.5 text-xs text-graphite-500">{lista.length} en operación</p>
          </div>
          <div className="max-h-[520px] space-y-2 overflow-y-auto p-3">
            {lista.length === 0 ? (
              <div className="p-3"><EmptyState title="Sin viajes activos" detail="No hay viajes en este filtro." icon={<Truck className="h-7 w-7" />} /></div>
            ) : (
              lista.map((v) => {
                const est = estadoFleteMap[v.estado];
                const activo = v.id === selId;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelId(v.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-all ${
                      activo ? "border-brand-400 bg-brand-50/50 shadow-sm" : "border-graphite-200/70 hover:border-graphite-300 hover:bg-graphite-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-graphite-900">{v.fleteCodigo}</span>
                      <Badge tone={est.tone} dot>{est.label}</Badge>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-graphite-600">
                      <span>{v.origen}</span>
                      <ArrowRight className="h-3 w-3 text-graphite-400" />
                      <span>{v.destino}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-graphite-400">{v.transportistaNombre} · {v.progreso}%</p>
                  </button>
                );
              })
            )}
          </div>
        </Card>

        {/* Área principal mapa */}
        <div className="lg:col-span-2">
          <Card className="animate-fade-in">
            <div className="p-5">
              <MapMock height={520} puntos={puntos} rutas={rutas} />
            </div>
          </Card>
        </div>
      </div>

      {/* Panel de detalle del viaje seleccionado */}
      {seleccionado && (
        <Card className="mt-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-graphite-100 px-5 py-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-graphite-900">{seleccionado.fleteCodigo}</h3>
                <Badge tone={estadoFleteMap[seleccionado.estado].tone} dot>{estadoFleteMap[seleccionado.estado].label}</Badge>
              </div>
              <p className="mt-0.5 text-xs text-graphite-500">{seleccionado.empresaNombre}</p>
            </div>
            <Button href={`/viajes/${seleccionado.id}`} variant="secondary" size="sm">Ver viaje completo<ArrowRight className="h-4 w-4" /></Button>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-2">
            {/* Datos rápidos */}
            <div className="grid grid-cols-2 gap-4">
              <Detalle icon={MapPin} label="Ubicación actual" value={seleccionado.estado === "en_carga" ? `${seleccionado.origen} (cargando)` : `En ruta · ${seleccionado.progreso}% recorrido`} />
              <Detalle icon={Package} label="Estado de carga" value={seleccionado.estado === "en_carga" ? "Cargando mercadería" : "Carga a bordo"} />
              <Detalle icon={Clock} label="ETA entrega" value={seleccionado.etaEntrega} />
              <Detalle icon={Truck} label="Camión / chofer" value={`${seleccionado.camion.split(" · ")[0]} · ${seleccionado.chofer}`} />
              <Detalle icon={MapPin} label="Destino" value={seleccionado.destino} />
              <Detalle icon={Package} label="Valor del flete" value={soles(seleccionado.precio)} />
            </div>

            {/* Mini timeline de seguimiento */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-graphite-500">Seguimiento</p>
              <ol className="relative space-y-4 border-l border-graphite-200 pl-6">
                {seleccionado.eventos.map((e, i) => (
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
                    <p className={`text-sm font-medium ${e.estado === "pendiente" ? "text-graphite-400" : "text-graphite-900"}`}>{e.titulo}</p>
                    <p className="text-xs text-graphite-500">{e.detalle} · {e.hora}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function Detalle({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-graphite-100 text-graphite-500">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-graphite-500">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-graphite-900">{value}</p>
      </div>
    </div>
  );
}
