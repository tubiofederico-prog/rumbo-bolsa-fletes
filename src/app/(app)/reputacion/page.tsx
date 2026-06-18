"use client";

import {
  PageHeader, Card, CardHeader, Badge, Button, Avatar, Stars, ProgressBar,
  Table, Th, Td,
} from "@/components/ui";
import { transportistas } from "@/lib/data";
import {
  ShieldCheck, Trophy, Medal, Award, Star, CheckCircle2, Clock, AlertTriangle,
  TrendingUp, Quote,
} from "lucide-react";

const ranking = [...transportistas]
  .filter((t) => t.rating > 0)
  .sort((a, b) => b.rating - a.rating);

const podio = ranking.slice(0, 3);
const resto = ranking.slice(3);

const medallas = [
  { icon: Trophy, color: "#ca8a04", bg: "bg-amber-50", ring: "ring-amber-200", label: "1.º" },
  { icon: Medal, color: "#94a3b8", bg: "bg-graphite-50", ring: "ring-graphite-200", label: "2.º" },
  { icon: Award, color: "#b45309", bg: "bg-amber-50/60", ring: "ring-amber-100", label: "3.º" },
];

const reseñas = [
  {
    empresa: "Frutícola Pacífico S.A.",
    color: "#0891b2",
    rating: 5,
    fecha: "16 Jun 2026",
    texto:
      "Cadena de frío impecable en la ruta Virú → Callao. El camión llegó antes de la ventana de exportación y la documentación estaba al día. Cero observaciones.",
  },
  {
    empresa: "Molinera Norteña E.I.R.L.",
    color: "#059669",
    rating: 5,
    fecha: "11 Jun 2026",
    texto:
      "Pesaje conforme en origen y destino, sin mermas. Comunicación constante del chofer durante todo el trayecto Chiclayo → Lima.",
  },
  {
    empresa: "Insumos Agro Perú S.A.C.",
    color: "#7c3aed",
    rating: 4,
    fecha: "04 Jun 2026",
    texto:
      "Buen servicio en general. Hubo una demora menor por bloqueo de vía que reportaron de inmediato. Resolución muy profesional.",
  },
  {
    empresa: "Agroindustrias del Valle S.A.C.",
    color: "#1d40f5",
    rating: 5,
    fecha: "28 May 2026",
    texto:
      "Transportista de confianza. Lo asignamos para nuestras cargas perecederas más sensibles. Puntualidad y trato excelente.",
  },
];

export default function ReputacionPage() {
  const top1 = podio[0];

  return (
    <div>
      <PageHeader
        title="Reputación y confianza"
        subtitle="Score de desempeño que prioriza a los mejores transportistas del agro"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Reputación" }]}
      />

      {/* Hero */}
      <Card className="mb-6 overflow-hidden animate-fade-in">
        <div className="relative grid gap-6 bg-gradient-to-br from-brand-600 to-brand-700 px-6 py-7 text-white sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="h-3.5 w-3.5" /> Score Rumbo
            </div>
            <h2 className="text-xl font-bold tracking-tight">Reputación que se gana en la ruta</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85">
              Cada viaje suma. El <strong>Score Rumbo</strong> combina puntualidad, cumplimiento de
              entrega, calificación de las empresas e historial de incidencias para construir un
              ranking transparente. Mejor score significa más visibilidad, prioridad en la
              asignación automática y acceso a fletes premium.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-1">
            <div className="rounded-xl bg-white/10 px-4 py-3">
              <p className="text-2xl font-bold">{ranking.length}</p>
              <p className="text-xs text-white/75">Transportistas calificados</p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-3">
              <p className="text-2xl font-bold">
                {(ranking.reduce((s, t) => s + t.rating, 0) / ranking.length).toFixed(1)}
              </p>
              <p className="text-xs text-white/75">Rating promedio</p>
            </div>
          </div>
        </div>
        <div className="grid divide-graphite-100 px-6 py-4 text-sm sm:grid-cols-4 sm:divide-x">
          {[
            { icon: Clock, label: "Puntualidad", desc: "Entregas dentro de la ventana" },
            { icon: CheckCircle2, label: "Cumplimiento", desc: "Carga entregada conforme" },
            { icon: Star, label: "Calificación", desc: "Valoración de las empresas" },
            { icon: AlertTriangle, label: "Incidencias", desc: "Penaliza el score" },
          ].map((f) => (
            <div key={f.label} className="flex items-start gap-3 px-2 py-1">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <f.icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="font-semibold text-graphite-900">{f.label}</p>
                <p className="text-xs text-graphite-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Podio */}
      <h3 className="mb-3 text-sm font-semibold text-graphite-900">Podio de transportistas</h3>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {podio.map((t, i) => {
          const m = medallas[i];
          return (
            <Card
              key={t.id}
              hover
              className={`relative p-5 ring-1 ${m.ring} animate-fade-in ${i === 0 ? "sm:-mt-2 sm:shadow-card-hover" : ""}`}
            >
              <div className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full ${m.bg}`}>
                <m.icon className="h-5 w-5" style={{ color: m.color }} />
              </div>
              <Avatar name={t.nombre} color={t.fotoColor} size={52} />
              <p className="mt-3 text-sm font-semibold text-graphite-900">{t.nombre}</p>
              <p className="text-xs text-graphite-500">{t.ciudad}</p>
              <div className="mt-3">
                <Stars rating={t.rating} size={16} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-graphite-100 pt-3 text-center">
                <div>
                  <p className="text-sm font-bold text-graphite-900">{t.viajesCompletados}</p>
                  <p className="text-[11px] text-graphite-500">Viajes</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-graphite-900">{t.puntualidad}%</p>
                  <p className="text-[11px] text-graphite-500">Puntual</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-graphite-900">{t.cumplimiento}%</p>
                  <p className="text-[11px] text-graphite-500">Cumple</p>
                </div>
              </div>
              <Badge tone={i === 0 ? "amber" : "gray"} dot>
                {m.label} lugar
              </Badge>
            </Card>
          );
        })}
      </div>

      {/* Tabla del resto */}
      <Card className="mb-8 animate-fade-in">
        <CardHeader title="Ranking completo" subtitle="Resto de transportistas calificados" />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr>
              <Th>#</Th>
              <Th>Transportista</Th>
              <Th>Calificación</Th>
              <Th>Viajes</Th>
              <Th>Puntualidad</Th>
              <Th>Cumplimiento</Th>
              <Th>Incidencias</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {resto.map((t, i) => (
              <tr key={t.id} className="hover:bg-graphite-50/40">
                <Td className="font-semibold text-graphite-500">{i + 4}</Td>
                <Td>
                  <div className="flex items-center gap-3">
                    <Avatar name={t.nombre} color={t.fotoColor} size={32} />
                    <div>
                      <p className="font-medium text-graphite-900">{t.nombre}</p>
                      <p className="text-xs text-graphite-500">{t.ciudad}</p>
                    </div>
                  </div>
                </Td>
                <Td><Stars rating={t.rating} /></Td>
                <Td>{t.viajesCompletados}</Td>
                <Td>{t.puntualidad}%</Td>
                <Td>{t.cumplimiento}%</Td>
                <Td>
                  <Badge tone={t.incidencias <= 3 ? "green" : t.incidencias <= 5 ? "amber" : "red"}>
                    {t.incidencias}
                  </Badge>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Perfil destacado #1 */}
      {top1 && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="animate-fade-in lg:col-span-1">
            <CardHeader title="Perfil destacado" subtitle="Líder del ranking" action={<Trophy className="h-5 w-5 text-amber-500" />} />
            <div className="flex flex-col items-center px-5 py-6 text-center">
              <Avatar name={top1.nombre} color={top1.fotoColor} size={80} />
              <p className="mt-4 text-base font-semibold text-graphite-900">{top1.nombre}</p>
              <p className="text-sm text-graphite-500">{top1.responsable} · {top1.ciudad}</p>
              <div className="mt-3 scale-110">
                <Stars rating={top1.rating} size={18} />
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {top1.zonas.map((z) => (
                  <Badge key={z} tone="blue">{z}</Badge>
                ))}
              </div>
            </div>
            <div className="space-y-4 border-t border-graphite-100 px-5 py-5">
              {[
                { label: "Puntualidad", value: top1.puntualidad, tone: "brand" as const },
                { label: "Cumplimiento de entrega", value: top1.cumplimiento, tone: "accent" as const },
                {
                  label: "Viajes completados",
                  value: Math.min(100, Math.round((top1.viajesCompletados / 312) * 100)),
                  display: `${top1.viajesCompletados}`,
                  tone: "brand" as const,
                },
                { label: "Tiempo en plataforma sin quejas", value: 96, display: "96%", tone: "accent" as const },
              ].map((b) => (
                <div key={b.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-graphite-700">{b.label}</span>
                    <span className="font-semibold text-graphite-900">{b.display ?? `${b.value}%`}</span>
                  </div>
                  <ProgressBar value={b.value} tone={b.tone} />
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-xl bg-accent-50 px-3 py-2.5 text-xs text-accent-700">
                <TrendingUp className="h-4 w-4 shrink-0" />
                Desde {top1.desde} · {top1.incidencias} incidencias en {top1.viajesCompletados} viajes
              </div>
              <Button variant="primary" className="w-full" href="/usuarios/transportistas/t1">
                Ver perfil completo
              </Button>
            </div>
          </Card>

          {/* Reseñas */}
          <Card className="animate-fade-in lg:col-span-2">
            <CardHeader
              title="Reseñas de empresas"
              subtitle={`Valoraciones verificadas sobre ${top1.nombre}`}
            />
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {reseñas.map((r, i) => (
                <div key={i} className="rounded-xl border border-graphite-100 bg-graphite-50/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.empresa} color={r.color} size={36} />
                      <div>
                        <p className="text-sm font-medium text-graphite-900">{r.empresa}</p>
                        <p className="text-xs text-graphite-500">{r.fecha}</p>
                      </div>
                    </div>
                    <Quote className="h-4 w-4 shrink-0 text-graphite-300" />
                  </div>
                  <div className="mt-2">
                    <Stars rating={r.rating} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-600">{r.texto}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
