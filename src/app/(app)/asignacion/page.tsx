"use client";

import { useState, useEffect, useRef } from "react";
import {
  Zap, Radio, Search, CheckCircle2, Truck, RotateCcw, Loader2, MapPin, ArrowRight,
  Bell, Trophy, Ban, Sparkles,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, Avatar, Stars,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { transportistas } from "@/lib/data";

type EstadoSim = "espera" | "alerta" | "evaluando" | "ganador" | "perdedor";

const pasos = [
  { icon: Radio, title: "1. Difusión instantánea", detalle: "Al publicar, el flete llega a toda la red de transportistas validados de la zona." },
  { icon: Bell, title: "2. Alerta a transportistas", detalle: "Cada flota recibe una notificación con la ruta, carga y tarifa ofrecida." },
  { icon: Zap, title: "3. El primero gana", detalle: "El primer transportista validado que acepta se queda el viaje. Sin llamadas ni planillas." },
  { icon: Truck, title: "4. Asignación automática", detalle: "El flete se bloquea para el resto y arranca la coordinación de la carga." },
];

const candidatos = transportistas.filter((t) => t.estado === "aprobado").slice(0, 5);

const estadoLabel: Record<EstadoSim, { tone: string; label: string }> = {
  espera: { tone: "gray", label: "En espera" },
  alerta: { tone: "blue", label: "Recibiendo alerta…" },
  evaluando: { tone: "amber", label: "Evaluando…" },
  ganador: { tone: "green", label: "✓ Tomó el flete" },
  perdedor: { tone: "gray", label: "Flete ya asignado" },
};

export default function AsignacionPage() {
  const [estados, setEstados] = useState<Record<string, EstadoSim>>(
    () => Object.fromEntries(candidatos.map((t) => [t.id, "espera"])) as Record<string, EstadoSim>
  );
  const [corriendo, setCorriendo] = useState(false);
  const [ganadorId, setGanadorId] = useState<string | null>(null);
  const [openSuccess, setOpenSuccess] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const limpiarTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => () => limpiarTimers(), []);

  const reset = () => {
    limpiarTimers();
    setCorriendo(false);
    setGanadorId(null);
    setOpenSuccess(false);
    setEstados(Object.fromEntries(candidatos.map((t) => [t.id, "espera"])) as Record<string, EstadoSim>);
  };

  const set = (id: string, e: EstadoSim) => setEstados((prev) => ({ ...prev, [id]: e }));

  const simular = () => {
    if (corriendo) return;
    limpiarTimers();
    setGanadorId(null);
    setOpenSuccess(false);
    setCorriendo(true);
    setEstados(Object.fromEntries(candidatos.map((t) => [t.id, "espera"])) as Record<string, EstadoSim>);

    // el ganador será el segundo candidato (mejor reflejo de "el primero que acepta")
    const ganador = candidatos[1] ?? candidatos[0];

    // fase alerta escalonada
    candidatos.forEach((t, i) => {
      timers.current.push(setTimeout(() => set(t.id, "alerta"), 300 + i * 280));
    });
    // fase evaluando
    candidatos.forEach((t, i) => {
      timers.current.push(setTimeout(() => set(t.id, "evaluando"), 1900 + i * 200));
    });
    // resolución
    timers.current.push(
      setTimeout(() => {
        candidatos.forEach((t) => set(t.id, t.id === ganador.id ? "ganador" : "perdedor"));
        setGanadorId(ganador.id);
        setCorriendo(false);
      }, 3400)
    );
    timers.current.push(setTimeout(() => setOpenSuccess(true), 4000));
  };

  const ganador = ganadorId ? candidatos.find((t) => t.id === ganadorId) : null;

  return (
    <>
      <PageHeader
        title="Asignación automática"
        subtitle="El primer transportista validado que acepta se queda el viaje. Sin llamadas, sin planillas, sin demoras."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Asignación automática" }]}
      />

      {/* Hero */}
      <Card className="mb-5 overflow-hidden animate-fade-in">
        <div className="relative bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white sm:p-8">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Motor de asignación Rumbo
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">Como pedir un Uber, pero para tu carga.</h2>
            <p className="mt-2 text-sm text-white/80">
              Publicas el flete y se difunde al instante a toda la red de transportistas habilitados. El primero que lo
              toma se lo lleva, y el resto ve el flete como ya asignado. Cero coordinación manual.
            </p>
          </div>
          <Truck className="absolute -right-4 -bottom-6 h-40 w-40 text-white/10" />
        </div>
      </Card>

      {/* Pasos */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pasos.map((p, i) => {
          const Icon = p.icon;
          return (
            <Card key={i} hover className="p-5 animate-fade-in">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-semibold text-graphite-900">{p.title}</p>
              <p className="mt-1 text-xs text-graphite-500">{p.detalle}</p>
            </Card>
          );
        })}
      </div>

      {/* Simulación */}
      <Card className="animate-fade-in">
        <CardHeader
          title="Simulación en vivo"
          subtitle="Difunde un flete de ejemplo y observa cómo la red responde en tiempo real"
          action={
            ganador ? (
              <Button variant="secondary" size="sm" onClick={reset}><RotateCcw className="h-4 w-4" /> Reiniciar</Button>
            ) : undefined
          }
        />
        <div className="p-5">
          {/* Flete de ejemplo */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-graphite-200 bg-graphite-50/50 p-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-graphite-400">FL-2026-0414</span>
                <Badge tone="amber"><Zap className="h-3 w-3" /> Urgente</Badge>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-graphite-900">
                <MapPin className="h-4 w-4 text-brand-600" /> Espárrago · Ica
                <ArrowRight className="h-3.5 w-3.5 text-graphite-400" /> Lima
              </p>
              <p className="mt-0.5 text-xs text-graphite-500">Carga completa · 18 ton</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wide text-graphite-400">Tarifa</p>
                <p className="text-xl font-bold text-accent-600">S/ 2,200</p>
              </div>
              <Button variant="primary" onClick={simular} disabled={corriendo}>
                {corriendo ? <Loader2 className="h-4 w-4 animate-spin" /> : <Radio className="h-4 w-4" />}
                {corriendo ? "Difundiendo…" : "Difundir a la red y simular"}
              </Button>
            </div>
          </div>

          {/* Lista de transportistas */}
          <div className="mt-5 space-y-2.5">
            {candidatos.map((t) => {
              const e = estados[t.id];
              const meta = estadoLabel[e];
              const esGanador = e === "ganador";
              return (
                <div
                  key={t.id}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 transition-all duration-300 ${
                    esGanador
                      ? "border-accent-300 bg-accent-50/60 shadow-sm"
                      : e === "perdedor"
                      ? "border-graphite-100 bg-graphite-50/40 opacity-60"
                      : "border-graphite-200 bg-white"
                  } ${e === "alerta" ? "animate-pulse" : ""}`}
                >
                  <Avatar name={t.nombre} color={t.fotoColor} size={40} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-graphite-900">{t.nombre}</p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-graphite-500">
                      <span>{t.ciudad}</span>
                      <span className="text-graphite-300">·</span>
                      <Stars rating={t.rating} size={11} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {e === "alerta" && <Bell className="h-4 w-4 text-brand-500" />}
                    {e === "evaluando" && <Search className="h-4 w-4 animate-pulse text-amber-500" />}
                    {esGanador && <Trophy className="h-4 w-4 text-accent-600" />}
                    {e === "perdedor" && <Ban className="h-4 w-4 text-graphite-400" />}
                    <Badge tone={meta.tone} dot={e === "alerta" || e === "evaluando"}>{meta.label}</Badge>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Banner de éxito */}
          {ganador && (
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-accent-50 p-4 ring-1 ring-inset ring-accent-600/20 animate-fade-in">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-accent-600" />
              <div>
                <p className="text-sm font-semibold text-accent-800">Flete tomado por {ganador.nombre}</p>
                <p className="text-xs text-accent-700/80">El flete FL-2026-0414 quedó asignado automáticamente. El resto de la red ve la oferta como cerrada.</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Modal
        open={openSuccess}
        onClose={() => setOpenSuccess(false)}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={reset}><RotateCcw className="h-4 w-4" /> Reiniciar simulación</Button>
            <Button variant="primary" onClick={() => setOpenSuccess(false)}>Entendido</Button>
          </>
        }
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-base font-semibold text-graphite-900">Asignación completada</p>
          <p className="mt-1 text-sm text-graphite-500">
            {ganador ? `${ganador.nombre} tomó el flete FL-2026-0414 en segundos.` : "Flete asignado."} Así de rápido funciona Rumbo.
          </p>
        </div>
      </Modal>
    </>
  );
}
