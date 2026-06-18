"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  MapPin, ArrowRight, Package, Weight, Box, Route, Calendar, Clock, FileText,
  Building2, Truck, PackageSearch, CheckCircle2, Circle, Loader2, Navigation,
  TriangleAlert, XCircle, Zap,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, EmptyState, Avatar, Stars,
  estadoFleteMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { MapMock } from "@/components/MapMock";
import { useRole } from "@/components/RoleContext";
import { fletes, empresas, transportistas, soles } from "@/lib/data";
import type { EstadoFlete } from "@/lib/types";

// rank operativo: cada paso del timeline tiene un peso ordenado.
const pasos: { label: string; rank: number }[] = [
  { label: "Publicado", rank: 0 },
  { label: "Tomado", rank: 1 },
  { label: "En camino a carga", rank: 2 },
  { label: "Cargado", rank: 3 },
  { label: "En tránsito", rank: 4 },
  { label: "Entregado", rank: 5 },
  { label: "Finalizado", rank: 6 },
];

// mapea el estado del flete al rank "actual" alcanzado en el timeline.
const rankEstado: Record<EstadoFlete, number> = {
  publicado: 0,
  tomado: 1,
  en_carga: 3,
  en_transito: 4,
  entregado: 5,
  finalizado: 6,
  cancelado: -1,
};

export default function DetalleFletePage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { role } = useRole();
  const flete = fletes.find((f) => f.id === id);

  const [tomarOpen, setTomarOpen] = useState(false);
  const [tomado, setTomado] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelado, setCancelado] = useState(false);
  const [incidOpen, setIncidOpen] = useState(false);
  const [incidEnviada, setIncidEnviada] = useState(false);
  const [incidTipo, setIncidTipo] = useState("Demora");
  const [incidDesc, setIncidDesc] = useState("");

  if (!flete) {
    return (
      <>
        <PageHeader
          title="Flete no encontrado"
          breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Bolsa de fletes", href: "/marketplace" }, { label: "Detalle" }]}
        />
        <EmptyState
          icon={<PackageSearch className="h-10 w-10" />}
          title="No encontramos este flete"
          detail="Es posible que el flete haya sido retirado de la bolsa o que el enlace no sea válido."
        />
        <div className="mt-4">
          <Button variant="primary" href="/marketplace"><ArrowRight className="h-4 w-4" /> Volver a la bolsa</Button>
        </div>
      </>
    );
  }

  const empresa = empresas.find((e) => e.id === flete.empresaId);
  const transp = flete.transportistaId ? transportistas.find((t) => t.id === flete.transportistaId) : null;
  const est = estadoFleteMap[flete.estado];

  // rank actual alcanzado por el flete
  const rankActual = rankEstado[flete.estado];

  const pasoEstado = (rank: number): "completo" | "actual" | "pendiente" => {
    if (flete.estado === "cancelado") return "pendiente";
    if (rank < rankActual) return "completo";
    if (rank === rankActual) return flete.estado === "finalizado" ? "completo" : "actual";
    return "pendiente";
  };

  // puntos del mapa
  const enTransito = flete.estado === "en_transito";
  const puntos = [
    { x: 22, y: 70, label: flete.origen, tone: "brand" as const },
    ...(enTransito ? [{ x: 55, y: 45, label: "Camión en ruta", tone: "amber" as const, moving: true }] : []),
    { x: 80, y: 28, label: flete.destino, tone: "accent" as const },
  ];

  return (
    <>
      <PageHeader
        title={`Flete ${flete.codigo}`}
        subtitle={`${flete.origen} → ${flete.destino}`}
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Bolsa de fletes", href: "/marketplace" }, { label: flete.codigo }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" href="/tracking"><Navigation className="h-4 w-4" /> Ver tracking</Button>
            <Button variant="ghost" onClick={() => { setIncidEnviada(false); setIncidOpen(true); }}>
              <TriangleAlert className="h-4 w-4" /> Reportar incidencia
            </Button>
            {(role === "empresa" || role === "admin") && !cancelado && flete.estado !== "cancelado" && (
              <Button variant="danger" onClick={() => setCancelOpen(true)}><XCircle className="h-4 w-4" /> Cancelar flete</Button>
            )}
            {role === "transportista" && flete.estado === "publicado" && !tomado && (
              <Button variant="primary" onClick={() => setTomarOpen(true)}><Truck className="h-4 w-4" /> Tomar flete</Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Columna izquierda — info */}
        <div className="space-y-5 lg:col-span-2">
          <Card className="animate-fade-in">
            <CardHeader
              title="Información del flete"
              action={
                <div className="flex items-center gap-1.5">
                  <Badge tone={est.tone} dot>{est.label}</Badge>
                  {flete.urgente && <Badge tone="amber"><Zap className="h-3 w-3" /> Urgente</Badge>}
                </div>
              }
            />
            <div className="p-5">
              <div className="flex items-center gap-3 rounded-xl bg-graphite-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-graphite-900">
                  <MapPin className="h-4 w-4 text-brand-600" /> {flete.origen}
                </div>
                <ArrowRight className="h-4 w-4 text-graphite-400" />
                <div className="flex items-center gap-2 text-sm font-semibold text-graphite-900">
                  <MapPin className="h-4 w-4 text-accent-600" /> {flete.destino}
                </div>
                <span className="ml-auto text-xs text-graphite-500">{flete.distanciaKm} km</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                <Dato icon={<Package className="h-4 w-4" />} label="Tipo de carga" value={flete.tipoCarga} />
                <Dato icon={<Weight className="h-4 w-4" />} label="Peso" value={`${flete.pesoTon} ton`} />
                <Dato icon={<Box className="h-4 w-4" />} label="Volumen" value={flete.volumen} />
                <Dato icon={<Route className="h-4 w-4" />} label="Distancia" value={`${flete.distanciaKm} km`} />
                <Dato icon={<Calendar className="h-4 w-4" />} label="Fecha de carga" value={flete.fechaCarga} />
                <Dato icon={<Clock className="h-4 w-4" />} label="Entrega estimada" value={flete.fechaEntrega} />
              </div>

              <div className="mt-5 rounded-xl border border-graphite-100 bg-graphite-50/50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-graphite-500">
                  <FileText className="h-3.5 w-3.5" /> Observaciones
                </p>
                <p className="mt-1.5 text-sm text-graphite-700">{flete.observaciones || "Sin observaciones."}</p>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-graphite-100 pt-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-graphite-400">Precio ofrecido</p>
                  <p className="text-3xl font-bold tracking-tight text-accent-600">{soles(flete.precio)}</p>
                </div>
                <p className="text-xs text-graphite-400">{flete.publicadoHace}</p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Empresa publicadora" />
              <div className="flex items-center gap-3 p-5">
                <Avatar name={flete.empresaNombre} color={empresa?.logoColor} size={44} />
                <div>
                  <p className="text-sm font-semibold text-graphite-900">{flete.empresaNombre}</p>
                  {empresa && <p className="text-xs text-graphite-500">{empresa.rubro} · {empresa.ciudad}</p>}
                  {empresa && <div className="mt-1"><Stars rating={empresa.rating} /></div>}
                </div>
              </div>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader title="Transportista asignado" />
              <div className="flex items-center gap-3 p-5">
                {transp ? (
                  <>
                    <Avatar name={transp.nombre} color={transp.fotoColor} size={44} />
                    <div>
                      <p className="text-sm font-semibold text-graphite-900">{transp.nombre}</p>
                      <p className="text-xs text-graphite-500">{transp.responsable} · {transp.ciudad}</p>
                      <div className="mt-1"><Stars rating={transp.rating} /></div>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-graphite-400">Aún sin asignar. Disponible para tomar en la bolsa.</p>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Columna derecha — timeline + mapa */}
        <div className="space-y-5">
          <Card className="animate-fade-in">
            <CardHeader title="Estado operativo" subtitle="Avance del flete en tiempo real" />
            <div className="p-5">
              {flete.estado === "cancelado" && (
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 ring-1 ring-inset ring-red-600/20">
                  <XCircle className="h-4 w-4" /> Flete cancelado
                </div>
              )}
              <ol className="relative space-y-1">
                {pasos.map((p, i) => {
                  const st = pasoEstado(p.rank);
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        {st === "completo" ? (
                          <CheckCircle2 className="h-5 w-5 text-accent-500" />
                        ) : st === "actual" ? (
                          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-graphite-300" />
                        )}
                        {i < pasos.length - 1 && <span className={`my-0.5 h-6 w-0.5 ${st === "completo" ? "bg-accent-400" : "bg-graphite-200"}`} />}
                      </div>
                      <span className={`pt-0.5 text-sm ${st === "actual" ? "font-semibold text-brand-700" : st === "completo" ? "text-graphite-700" : "text-graphite-400"}`}>
                        {p.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>

          <Card className="overflow-hidden animate-fade-in">
            <CardHeader title="Mapa operativo" />
            <div className="p-3">
              <MapMock
                height={260}
                puntos={puntos}
                rutas={[{ from: { x: 22, y: 70 }, to: { x: 80, y: 28 } }]}
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Modal tomar flete */}
      <Modal
        open={tomarOpen}
        onClose={() => setTomarOpen(false)}
        title={tomado ? undefined : "Confirmar toma de flete"}
        subtitle={tomado ? undefined : `${flete.codigo} · ${flete.origen} → ${flete.destino}`}
        size="sm"
        footer={
          tomado ? (
            <>
              <Button variant="secondary" href="/marketplace">Volver a la bolsa</Button>
              <Button variant="primary" href="/tracking">Ver tracking</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setTomarOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setTomado(true)}><Truck className="h-4 w-4" /> Confirmar y tomar</Button>
            </>
          )
        }
      >
        {tomado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">¡Flete tomado!</p>
            <p className="mt-1 text-sm text-graphite-500">
              El flete {flete.codigo} quedó asignado a tu flota. Coordina la carga en {flete.origen} para el {flete.fechaCarga}.
            </p>
          </div>
        ) : (
          <p className="text-sm text-graphite-600">
            Estás por tomar este flete por <span className="font-semibold text-accent-600">{soles(flete.precio)}</span>.
            Recuerda que el primero que confirma se queda con el viaje. ¿Deseas continuar?
          </p>
        )}
      </Modal>

      {/* Modal cancelar */}
      <Modal
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title={cancelado ? undefined : "Cancelar flete"}
        size="sm"
        footer={
          cancelado ? (
            <Button variant="primary" onClick={() => setCancelOpen(false)}>Entendido</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setCancelOpen(false)}>Volver</Button>
              <Button variant="danger" onClick={() => setCancelado(true)}><XCircle className="h-4 w-4" /> Sí, cancelar flete</Button>
            </>
          )
        }
      >
        {cancelado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">Flete cancelado</p>
            <p className="mt-1 text-sm text-graphite-500">El flete {flete.codigo} fue retirado de la bolsa y se notificó a las partes.</p>
          </div>
        ) : (
          <p className="text-sm text-graphite-600">
            ¿Seguro que deseas cancelar el flete <span className="font-semibold text-graphite-900">{flete.codigo}</span>?
            Esta acción notificará al transportista y removerá la oferta de la bolsa.
          </p>
        )}
      </Modal>

      {/* Modal incidencia */}
      <Modal
        open={incidOpen}
        onClose={() => setIncidOpen(false)}
        title={incidEnviada ? undefined : "Reportar incidencia"}
        subtitle={incidEnviada ? undefined : flete.codigo}
        size="sm"
        footer={
          incidEnviada ? (
            <Button variant="primary" onClick={() => setIncidOpen(false)}>Cerrar</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setIncidOpen(false)}>Cancelar</Button>
              <Button variant="primary" onClick={() => setIncidEnviada(true)} disabled={!incidDesc.trim()}>
                <TriangleAlert className="h-4 w-4" /> Enviar reporte
              </Button>
            </>
          )
        }
      >
        {incidEnviada ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">Incidencia registrada</p>
            <p className="mt-1 text-sm text-graphite-500">Nuestro equipo de operaciones revisará el caso del flete {flete.codigo}.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-graphite-600">Tipo de incidencia</label>
              <select
                value={incidTipo}
                onChange={(e) => setIncidTipo(e.target.value)}
                className="w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                <option>Demora</option>
                <option>Problema con carga</option>
                <option>Problema documental</option>
                <option>Problema de pago</option>
                <option>Otro</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-graphite-600">Descripción</label>
              <textarea
                value={incidDesc}
                onChange={(e) => setIncidDesc(e.target.value)}
                rows={3}
                placeholder="Describe brevemente lo ocurrido…"
                className="w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          </div>
        )}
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
