"use client";

import { useState } from "react";
import { PageHeader, Card, Badge, Button } from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import {
  Rocket, Info, CreditCard, ShieldPlus, Network, Smartphone,
  FileText, Boxes, Lightbulb, Layers, Target, Sparkles, Send,
} from "lucide-react";

const estadoTone: Record<string, string> = {
  Planificado: "blue",
  "En diseño": "violet",
  Investigación: "amber",
};

const fases = [
  {
    periodo: "Q3 2026",
    items: [
      { icon: Boxes, titulo: "Expansión a otros rubros", estado: "En diseño", desc: "Llevar la bolsa de fletes inteligente más allá del agro: construcción, minería y retail." },
      { icon: CreditCard, titulo: "Tarjeta de flota Rumbo", estado: "Planificado", desc: "Tarjeta para combustible y peajes con control de gastos por viaje y conciliación automática." },
    ],
  },
  {
    periodo: "Q4 2026",
    items: [
      { icon: ShieldPlus, titulo: "Servicios complementarios", estado: "Investigación", desc: "Seguros de carga on-demand y financiamiento de capital de trabajo para transportistas." },
      { icon: Smartphone, titulo: "App nativa para choferes", estado: "En diseño", desc: "Aplicación móvil con navegación, evidencia de entrega y comunicación en ruta." },
    ],
  },
  {
    periodo: "2027",
    items: [
      { icon: FileText, titulo: "Integración SUNAT", estado: "Investigación", desc: "Facturación electrónica y guías de remisión electrónicas integradas al cierre de cada flete." },
      { icon: Network, titulo: "Ecosistema integral de transporte", estado: "Investigación", desc: "Marketplace abierto que conecta cargadores, flotas, talleres y servicios logísticos." },
    ],
  },
];

const pilares = [
  { icon: Layers, titulo: "Plataforma única", desc: "Un solo lugar para publicar, asignar, rastrear y liquidar fletes de extremo a extremo." },
  { icon: Target, titulo: "Eficiencia operativa", desc: "Reducir tiempos muertos y kilómetros vacíos con asignación inteligente y data en tiempo real." },
  { icon: ShieldPlus, titulo: "Confianza y cumplimiento", desc: "Validación documental, antifraude y trazabilidad total de cada operación." },
  { icon: Sparkles, titulo: "Crecimiento del transportista", desc: "Acceso a financiamiento, seguros y herramientas que profesionalizan la flota." },
];

export default function RoadmapPage() {
  const [open, setOpen] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({ titulo: "", detalle: "" });

  const enviar = () => {
    setOpen(false);
    setEnviado(true);
    setForm({ titulo: "", detalle: "" });
  };

  const inputCls = "w-full rounded-xl border border-graphite-200 px-3 py-2 text-sm text-graphite-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <div>
      <PageHeader
        title="Roadmap / Expansión"
        subtitle="Hacia dónde va Rumbo"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Roadmap" }]}
        actions={<Button onClick={() => setOpen(true)}><Lightbulb className="h-4 w-4" />Sugerir funcionalidad</Button>}
      />

      {/* Hero */}
      <Card className="relative overflow-hidden border-brand-100 bg-gradient-to-br from-brand-50 via-white to-cyan-50 p-8 animate-fade-in">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-200/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
            <Rocket className="h-3.5 w-3.5" /> Visión 2026–2027
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-graphite-900">
            Un ecosistema integral de transporte para el agro y más allá
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-graphite-600">
            Rumbo nace como la bolsa de fletes inteligente del agro peruano. La hoja de ruta amplía la plataforma hacia un
            ecosistema completo: medios de pago para flota, seguros, financiamiento e integraciones que profesionalizan
            cada eslabón del transporte de carga.
          </p>
        </div>
      </Card>

      {/* Banner */}
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <Info className="h-4 w-4 shrink-0" />
        Módulo en desarrollo — vista referencial, no funcional.
      </div>

      {/* Timeline */}
      <div className="mt-8 space-y-8">
        {fases.map((fase) => (
          <div key={fase.periodo} className="relative">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-graphite-900 px-3 py-1 text-xs font-bold text-white">{fase.periodo}</span>
              <div className="h-px flex-1 bg-graphite-100" />
              <Badge tone="gray">Próximamente</Badge>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {fase.items.map((it) => {
                const Icon = it.icon;
                return (
                  <Card key={it.titulo} hover className="p-5 animate-fade-in">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-graphite-900">{it.titulo}</h3>
                          <Badge tone={estadoTone[it.estado]} dot>{it.estado}</Badge>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-graphite-500">{it.desc}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Visión */}
      <div className="mt-10">
        <h2 className="text-lg font-bold tracking-tight text-graphite-900">Nuestra visión</h2>
        <p className="mt-1 text-sm text-graphite-500">Los pilares que guían cada decisión de producto.</p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilares.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.titulo} hover className="p-5 animate-fade-in">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-graphite-900">{p.titulo}</h3>
                <p className="mt-1 text-xs leading-relaxed text-graphite-500">{p.desc}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Modal sugerencia */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Sugerir funcionalidad"
        subtitle="Tu idea puede entrar en el próximo trimestre"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={enviar} disabled={!form.titulo.trim()}><Send className="h-4 w-4" />Enviar sugerencia</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-graphite-700">Funcionalidad propuesta</label>
            <input value={form.titulo} onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))} placeholder="Ej. Cotización automática por ruta" className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-graphite-700">Descripción</label>
            <textarea value={form.detalle} onChange={(e) => setForm((f) => ({ ...f, detalle: e.target.value }))} rows={4} placeholder="Contanos cómo te ayudaría en tu operación…" className={inputCls} />
          </div>
        </div>
      </Modal>

      <Modal open={enviado} onClose={() => setEnviado(false)} size="sm" footer={<Button onClick={() => setEnviado(false)}>Cerrar</Button>}>
        <div className="py-2 text-center">
          <SuccessCheck />
          <h3 className="mt-4 text-base font-semibold text-graphite-900">¡Gracias por tu idea!</h3>
          <p className="mt-1 text-sm text-graphite-500">Tu sugerencia fue registrada y será evaluada por el equipo de producto.</p>
        </div>
      </Modal>
    </div>
  );
}
