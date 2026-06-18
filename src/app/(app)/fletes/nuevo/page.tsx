"use client";

import { useState } from "react";
import {
  Package, MapPin, ArrowRight, Weight, Box, Calendar, Clock, FileText, Building2,
  Send, Zap,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, estadoFleteMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { empresas, soles } from "@/lib/data";

const tiposCarga = [
  "Perecederos refrigerados",
  "Granos y cereales",
  "Insumos / fertilizantes",
  "Café y cacao",
  "Carga seca general",
  "Mercadería peligrosa",
];

const empresasAprobadas = empresas.filter((e) => e.estado === "aprobado");

export default function NuevoFletePage() {
  const [empresaId, setEmpresaId] = useState(empresasAprobadas[0]?.id ?? "");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [tipoCarga, setTipoCarga] = useState("");
  const [peso, setPeso] = useState("");
  const [volumen, setVolumen] = useState("");
  const [precio, setPrecio] = useState("");
  const [fechaCarga, setFechaCarga] = useState("");
  const [fechaEntrega, setFechaEntrega] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [urgente, setUrgente] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);

  const empresaSel = empresas.find((e) => e.id === empresaId);
  const codigoGenerado = "FL-2026-0413";

  const limpiar = () => {
    setOrigen(""); setDestino(""); setTipoCarga(""); setPeso(""); setVolumen("");
    setPrecio(""); setFechaCarga(""); setFechaEntrega(""); setObservaciones(""); setUrgente(false);
    setOpenSuccess(false);
  };

  const inputCls =
    "w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
  const labelCls = "mb-1 block text-xs font-medium text-graphite-600";

  return (
    <>
      <PageHeader
        title="Publicar flete"
        subtitle="Difunde tu carga a la red de transportistas validados. El primero que acepta, se lo lleva."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Bolsa de fletes", href: "/marketplace" }, { label: "Publicar flete" }]}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Formulario */}
        <div className="space-y-5 lg:col-span-2">
          <Card className="animate-fade-in">
            <CardHeader title="Datos de la empresa y ruta" />
            <div className="space-y-4 p-5">
              <div>
                <label className={labelCls}>Empresa publicadora</label>
                <select value={empresaId} onChange={(e) => setEmpresaId(e.target.value)} className={inputCls}>
                  {empresasAprobadas.map((e) => <option key={e.id} value={e.id}>{e.nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Origen</label>
                  <input value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="Ej. Ica" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Destino</label>
                  <input value={destino} onChange={(e) => setDestino(e.target.value)} placeholder="Ej. Lima (Mercado Mayorista)" className={inputCls} />
                </div>
              </div>
            </div>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader title="Detalle de la carga" />
            <div className="space-y-4 p-5">
              <div>
                <label className={labelCls}>Tipo de carga</label>
                <select value={tipoCarga} onChange={(e) => setTipoCarga(e.target.value)} className={inputCls}>
                  <option value="">Selecciona un tipo…</option>
                  {tiposCarga.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className={labelCls}>Peso (ton)</label>
                  <input type="number" value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="Ej. 28" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Volumen</label>
                  <input value={volumen} onChange={(e) => setVolumen(e.target.value)} placeholder="Ej. 12 pallets" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Precio ofrecido (S/)</label>
                  <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="Ej. 4800" className={inputCls} />
                </div>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-graphite-700">
                <input type="checkbox" checked={urgente} onChange={(e) => setUrgente(e.target.checked)} className="h-4 w-4 rounded border-graphite-300 text-brand-600 focus:ring-brand-500/30" />
                <Zap className="h-3.5 w-3.5 text-amber-500" /> Marcar como urgente
              </label>
            </div>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader title="Programación y notas" />
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Fecha y hora de carga</label>
                  <input value={fechaCarga} onChange={(e) => setFechaCarga(e.target.value)} placeholder="Ej. 19 Jun 2026, 06:00" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Fecha estimada de entrega</label>
                  <input value={fechaEntrega} onChange={(e) => setFechaEntrega(e.target.value)} placeholder="Ej. 20 Jun 2026, 04:00" className={inputCls} />
                </div>
              </div>
              <div>
                <label className={labelCls}>Observaciones</label>
                <textarea value={observaciones} onChange={(e) => setObservaciones(e.target.value)} rows={3} placeholder="Requisitos especiales, condiciones de carga, etc." className={inputCls} />
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary" href="/dashboard">Cancelar</Button>
            <Button variant="primary" onClick={() => setOpenSuccess(true)}>
              <Send className="h-4 w-4" /> Publicar flete
            </Button>
          </div>
        </div>

        {/* Vista previa */}
        <div>
          <div className="lg:sticky lg:top-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-graphite-400">Vista previa de la oferta</p>
            <Card hover className="flex flex-col p-5 animate-fade-in">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-graphite-400">{codigoGenerado}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone={estadoFleteMap.publicado.tone} dot>{estadoFleteMap.publicado.label}</Badge>
                    {urgente && <Badge tone="amber"><Zap className="h-3 w-3" /> Urgente</Badge>}
                  </div>
                </div>
                <span className="text-[11px] text-graphite-400">Ahora</span>
              </div>

              <div className="mt-4 flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <div className="text-sm font-semibold text-graphite-900">
                  {origen || "Origen"} <ArrowRight className="mx-1 inline h-3.5 w-3.5 text-graphite-400" /> {destino || "Destino"}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-graphite-600">
                <span className="inline-flex items-center gap-1.5"><Package className="h-3.5 w-3.5 text-graphite-400" /> {tipoCarga || "Tipo de carga"}</span>
                <span className="inline-flex items-center gap-1.5"><Weight className="h-3.5 w-3.5 text-graphite-400" /> {peso ? `${peso} ton` : "— ton"}</span>
                <span className="inline-flex items-center gap-1.5"><Box className="h-3.5 w-3.5 text-graphite-400" /> {volumen || "Volumen"}</span>
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-graphite-400" /> {fechaCarga || "Fecha de carga"}</span>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-graphite-500">
                <Building2 className="h-3.5 w-3.5 text-graphite-400" /> {empresaSel?.nombre || "Empresa"}
              </div>

              {observaciones && (
                <p className="mt-3 flex items-start gap-1.5 text-xs text-graphite-500">
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-graphite-400" /> {observaciones}
                </p>
              )}

              <div className="mt-4 flex items-end justify-between border-t border-graphite-100 pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-graphite-400">Precio ofrecido</p>
                  <p className="text-xl font-bold tracking-tight text-accent-600">{precio ? soles(Number(precio)) : "S/ —"}</p>
                </div>
                {fechaEntrega && <span className="inline-flex items-center gap-1 text-[11px] text-graphite-400"><Clock className="h-3.5 w-3.5" /> {fechaEntrega}</span>}
              </div>
            </Card>
            <p className="mt-3 text-xs text-graphite-400">
              Así verán tu flete los transportistas en la bolsa. Se difunde automáticamente a la red al publicar.
            </p>
          </div>
        </div>
      </div>

      <Modal
        open={openSuccess}
        onClose={() => setOpenSuccess(false)}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={limpiar}>Publicar otro</Button>
            <Button variant="primary" href="/marketplace">Ver en bolsa</Button>
          </>
        }
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-base font-semibold text-graphite-900">¡Flete publicado!</p>
          <p className="mt-1 text-sm text-graphite-500">
            Tu flete se difundió a la red de transportistas con el código
          </p>
          <p className="mt-2 inline-block rounded-lg bg-graphite-100 px-3 py-1 font-mono text-sm font-semibold text-graphite-800">{codigoGenerado}</p>
        </div>
      </Modal>
    </>
  );
}
