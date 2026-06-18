"use client";

import { useState } from "react";
import {
  PageHeader, StatCard, Card, CardHeader, Badge, Button,
  Table, Th, Td, Stars,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { ActivityArea, ComisionesBar, Donut, HBar } from "@/components/charts";
import {
  actividadMensual, fletesPorTipo, demandaZonas, empresas, transportistas, soles,
} from "@/lib/data";
import { useRole } from "@/components/RoleContext";
import {
  Truck, Banknote, Building2, Users, FileDown, Package, Clock, Star, Route,
  TrendingUp,
} from "lucide-react";

const periodos = ["Últimos 6 meses", "Últimos 3 meses", "Este año", "Año anterior"];

// Series derivadas para vistas no-admin
const ingresosMensual = actividadMensual.map((m) => ({
  mes: m.mes,
  comisiones: Math.round(m.comisiones * 0.18),
}));

const rutasFrecuentes = [
  { zona: "Trujillo → Callao", valor: 84 },
  { zona: "Chiclayo → Lima", valor: 71 },
  { zona: "Ica → Arequipa", valor: 52 },
  { zona: "Lima → Piura", valor: 44 },
  { zona: "Juliaca → Lima", valor: 31 },
];

export default function ReportesPage() {
  const { role } = useRole();
  const [periodo, setPeriodo] = useState(periodos[0]);
  const [exportado, setExportado] = useState(false);

  const empresasActivas = [...empresas]
    .filter((e) => e.fletesPublicados > 0)
    .sort((a, b) => b.fletesPublicados - a.fletesPublicados);
  const transportistasActivos = [...transportistas]
    .filter((t) => t.viajesCompletados > 0)
    .sort((a, b) => b.viajesCompletados - a.viajesCompletados);

  const titulo =
    role === "empresa"
      ? "Reportes de mi operación"
      : role === "transportista"
      ? "Mis reportes y métricas"
      : "Reportes y analytics";

  return (
    <div>
      <PageHeader
        title={titulo}
        subtitle="Indicadores de desempeño y tendencias de la operación"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Reportes" }]}
        actions={
          <div className="flex items-center gap-2">
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              className="rounded-xl border border-graphite-200 bg-white px-3 py-2 text-sm font-medium text-graphite-700 outline-none focus:ring-2 focus:ring-brand-600/30"
            >
              {periodos.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <Button variant="primary" onClick={() => setExportado(true)}>
              <FileDown className="h-4 w-4" /> Exportar PDF
            </Button>
          </div>
        }
      />

      {/* ===== ADMIN ===== */}
      {role === "admin" && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Volumen total de fletes" value="1,294" delta="+8.5% vs. período anterior" accent="brand" icon={<Truck className="h-5 w-5" />} />
            <StatCard label="Comisiones" value={soles(184600)} delta="+7.3%" accent="accent" icon={<Banknote className="h-5 w-5" />} />
            <StatCard label="Empresas activas" value={String(empresasActivas.length)} delta="+5 nuevas" accent="cyan" icon={<Building2 className="h-5 w-5" />} />
            <StatCard label="Transportistas activos" value={String(transportistasActivos.length)} delta="+3 nuevos" accent="violet" icon={<Users className="h-5 w-5" />} />
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Actividad de fletes" subtitle="Volumen mensual publicado" />
              <div className="p-4"><ActivityArea data={actividadMensual} /></div>
            </Card>
            <Card className="animate-fade-in">
              <CardHeader title="Comisiones generadas" subtitle="Ingresos de la plataforma por mes" />
              <div className="p-4"><ComisionesBar data={actividadMensual} /></div>
            </Card>
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Fletes por tipo de carga" subtitle="Distribución del volumen" />
              <div className="flex items-center gap-6 p-4">
                <div className="flex-1"><Donut data={fletesPorTipo} /></div>
                <div className="space-y-2">
                  {fletesPorTipo.map((d, i) => (
                    <div key={d.tipo} className="flex items-center gap-2 text-sm">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: ["#1d40f5", "#059669", "#0891b2", "#7c3aed"][i] }} />
                      <span className="text-graphite-600">{d.tipo}</span>
                      <span className="font-semibold text-graphite-900">{d.valor}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            <Card className="animate-fade-in">
              <CardHeader title="Zonas con mayor demanda" subtitle="Índice de solicitudes de flete" />
              <div className="p-4"><HBar data={demandaZonas} /></div>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Empresas más activas" subtitle="Por fletes publicados" />
              <Table>
                <thead className="border-b border-graphite-100 bg-graphite-50/50">
                  <tr><Th>Empresa</Th><Th>Ciudad</Th><Th>Fletes</Th><Th>Rating</Th></tr>
                </thead>
                <tbody className="divide-y divide-graphite-50">
                  {empresasActivas.slice(0, 6).map((e) => (
                    <tr key={e.id} className="hover:bg-graphite-50/40">
                      <Td className="font-medium text-graphite-900">{e.nombre}</Td>
                      <Td className="text-graphite-500">{e.ciudad}</Td>
                      <Td><Badge tone="blue">{e.fletesPublicados}</Badge></Td>
                      <Td><Stars rating={e.rating} /></Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
            <Card className="animate-fade-in">
              <CardHeader title="Transportistas más activos" subtitle="Por viajes completados" />
              <Table>
                <thead className="border-b border-graphite-100 bg-graphite-50/50">
                  <tr><Th>Transportista</Th><Th>Ciudad</Th><Th>Viajes</Th><Th>Rating</Th></tr>
                </thead>
                <tbody className="divide-y divide-graphite-50">
                  {transportistasActivos.slice(0, 6).map((t) => (
                    <tr key={t.id} className="hover:bg-graphite-50/40">
                      <Td className="font-medium text-graphite-900">{t.nombre}</Td>
                      <Td className="text-graphite-500">{t.ciudad}</Td>
                      <Td><Badge tone="green">{t.viajesCompletados}</Badge></Td>
                      <Td><Stars rating={t.rating} /></Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </div>
        </>
      )}

      {/* ===== EMPRESA ===== */}
      {role === "empresa" && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Fletes publicados" value="211" delta="+9% vs. período anterior" accent="brand" icon={<Package className="h-5 w-5" />} />
            <StatCard label="Costos logísticos" value={soles(742300)} delta="+4.1%" deltaTone="red" accent="amber" icon={<Banknote className="h-5 w-5" />} />
            <StatCard label="Transportistas utilizados" value={String(transportistasActivos.length)} delta="Red activa" deltaTone="gray" accent="cyan" icon={<Users className="h-5 w-5" />} />
            <StatCard label="Tiempo promedio" value="18.4 h" delta="-1.2 h por viaje" accent="accent" icon={<Clock className="h-5 w-5" />} />
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Fletes publicados" subtitle="Tendencia mensual de tu operación" />
              <div className="p-4"><ActivityArea data={actividadMensual} /></div>
            </Card>
            <Card className="animate-fade-in">
              <CardHeader title="Fletes por tipo de carga" subtitle="Distribución de tu volumen" />
              <div className="flex items-center gap-6 p-4">
                <div className="flex-1"><Donut data={fletesPorTipo} /></div>
                <div className="space-y-2">
                  {fletesPorTipo.map((d, i) => (
                    <div key={d.tipo} className="flex items-center gap-2 text-sm">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: ["#1d40f5", "#059669", "#0891b2", "#7c3aed"][i] }} />
                      <span className="text-graphite-600">{d.tipo}</span>
                      <span className="font-semibold text-graphite-900">{d.valor}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <Card className="animate-fade-in">
            <CardHeader title="Transportistas utilizados" subtitle="Proveedores de transporte asignados a tus fletes" />
            <Table>
              <thead className="border-b border-graphite-100 bg-graphite-50/50">
                <tr><Th>Transportista</Th><Th>Ciudad</Th><Th>Viajes</Th><Th>Puntualidad</Th><Th>Rating</Th></tr>
              </thead>
              <tbody className="divide-y divide-graphite-50">
                {transportistasActivos.map((t) => (
                  <tr key={t.id} className="hover:bg-graphite-50/40">
                    <Td className="font-medium text-graphite-900">{t.nombre}</Td>
                    <Td className="text-graphite-500">{t.ciudad}</Td>
                    <Td>{t.viajesCompletados}</Td>
                    <Td>{t.puntualidad}%</Td>
                    <Td><Stars rating={t.rating} /></Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </>
      )}

      {/* ===== TRANSPORTISTA ===== */}
      {role === "transportista" && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Viajes realizados" value="312" delta="+11 este período" accent="brand" icon={<Truck className="h-5 w-5" />} />
            <StatCard label="Ingresos" value={soles(198400)} delta="+6.8% vs. período anterior" accent="accent" icon={<Banknote className="h-5 w-5" />} />
            <StatCard label="Calificación" value="4.9" delta="Líder del ranking" accent="amber" icon={<Star className="h-5 w-5" />} />
            <StatCard label="Rutas frecuentes" value="5" delta="Costa Norte y Lima" deltaTone="gray" accent="cyan" icon={<Route className="h-5 w-5" />} />
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            <Card className="animate-fade-in">
              <CardHeader title="Ingresos por mes" subtitle="Neto liquidado a tu cuenta" />
              <div className="p-4"><ComisionesBar data={ingresosMensual} /></div>
            </Card>
            <Card className="animate-fade-in">
              <CardHeader title="Rutas más frecuentes" subtitle="Viajes por corredor logístico" />
              <div className="p-4"><HBar data={rutasFrecuentes} /></div>
            </Card>
          </div>

          <Card className="animate-fade-in">
            <CardHeader title="Detalle de viajes e ingresos" subtitle="Resumen mensual de actividad" />
            <Table>
              <thead className="border-b border-graphite-100 bg-graphite-50/50">
                <tr><Th>Mes</Th><Th>Viajes</Th><Th>Ingreso neto</Th><Th>Tendencia</Th></tr>
              </thead>
              <tbody className="divide-y divide-graphite-50">
                {actividadMensual.map((m, i) => {
                  const viajesMes = Math.round(m.fletes * 0.18);
                  const ingreso = ingresosMensual[i].comisiones;
                  return (
                    <tr key={m.mes} className="hover:bg-graphite-50/40">
                      <Td className="font-medium text-graphite-900">{m.mes} 2026</Td>
                      <Td>{viajesMes}</Td>
                      <Td className="font-semibold text-accent-700">{soles(ingreso)}</Td>
                      <Td>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-600">
                          <TrendingUp className="h-3.5 w-3.5" /> al alza
                        </span>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </Card>
        </>
      )}

      {/* Modal export */}
      <Modal
        open={exportado}
        onClose={() => setExportado(false)}
        size="sm"
        footer={<Button variant="primary" onClick={() => setExportado(false)}>Entendido</Button>}
      >
        <div className="py-4 text-center">
          <SuccessCheck />
          <h3 className="mt-4 text-base font-semibold text-graphite-900">Reporte exportado</h3>
          <p className="mt-1 text-sm text-graphite-500">
            El reporte en PDF de "{periodo}" se generó correctamente y está listo para descargar.
          </p>
        </div>
      </Modal>
    </div>
  );
}
