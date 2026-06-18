"use client";

import { useState } from "react";
import {
  PageHeader, StatCard, Card, CardHeader, Badge, Button,
  Table, Th, Td, estadoPagoMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { pagos, soles } from "@/lib/data";
import { useRole } from "@/components/RoleContext";
import type { Pago } from "@/lib/types";
import {
  Wallet, Percent, Clock, CheckCircle2, ShieldCheck, Eye, Download, Banknote,
} from "lucide-react";

const filtros: { key: string; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "pendiente", label: "Pendientes" },
  { key: "procesando", label: "Procesando" },
  { key: "retenido", label: "Retenidos" },
  { key: "pagado", label: "Pagados" },
];

function lineaTiempo(p: Pago): { titulo: string; detalle: string; done: boolean }[] {
  const base = [
    { titulo: "Flete entregado", detalle: "Carga recibida conforme por la empresa", done: true },
    { titulo: "Fondos retenidos", detalle: "Rumbo asegura el cobro del transportista", done: p.estado !== "pendiente" },
    { titulo: "Liquidación en proceso", detalle: "Validación y descuento de comisión", done: p.estado === "procesando" || p.estado === "pagado" },
    { titulo: "Pago liberado", detalle: `Neto transferido al transportista`, done: p.estado === "pagado" },
  ];
  return base;
}

export default function PagosPage() {
  const { role } = useRole();
  const [filtro, setFiltro] = useState("todos");
  const [detalle, setDetalle] = useState<Pago | null>(null);
  const [exportado, setExportado] = useState(false);

  const totalFacturado = pagos.reduce((s, p) => s + p.monto, 0);
  const totalComisiones = pagos.reduce((s, p) => s + p.comision, 0);
  const totalPendiente = pagos
    .filter((p) => p.estado === "pendiente" || p.estado === "procesando")
    .reduce((s, p) => s + p.monto, 0);
  const totalPagado = pagos.filter((p) => p.estado === "pagado").reduce((s, p) => s + p.monto, 0);

  const filtrados = pagos.filter((p) => filtro === "todos" || p.estado === filtro);

  // Liquidaciones agrupadas por transportista
  const porTransportista = Object.values(
    pagos.reduce<Record<string, { transportista: string; monto: number; comision: number; neto: number; ops: number }>>(
      (acc, p) => {
        const k = p.transportista;
        if (!acc[k]) acc[k] = { transportista: k, monto: 0, comision: 0, neto: 0, ops: 0 };
        acc[k].monto += p.monto;
        acc[k].comision += p.comision;
        acc[k].neto += p.monto - p.comision;
        acc[k].ops += 1;
        return acc;
      },
      {}
    )
  ).sort((a, b) => b.monto - a.monto);

  const titulo =
    role === "transportista"
      ? "Mis cobros y liquidaciones"
      : role === "empresa"
      ? "Pagos de mis fletes"
      : "Pagos y comisiones";
  const subtitulo =
    role === "transportista"
      ? "Cobro asegurado por Rumbo en cada flete entregado"
      : role === "empresa"
      ? "Operaciones facturadas y estado de liquidación"
      : "Facturación, comisiones y liquidaciones de la plataforma";

  return (
    <div>
      <PageHeader
        title={titulo}
        subtitle={subtitulo}
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Pagos" }]}
        actions={
          <Button variant="secondary" onClick={() => setExportado(true)}>
            <Download className="h-4 w-4" /> Exportar
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total facturado" value={soles(totalFacturado)} delta="+12% vs. mes anterior" accent="brand" icon={<Wallet className="h-5 w-5" />} />
        <StatCard label="Comisiones generadas" value={soles(totalComisiones)} delta="Comisión Rumbo 10%" deltaTone="gray" accent="accent" icon={<Percent className="h-5 w-5" />} />
        <StatCard label="Pagos pendientes" value={soles(totalPendiente)} delta="En proceso de liquidación" deltaTone="gray" accent="amber" icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Pagado" value={soles(totalPagado)} delta="Liberado a transportistas" accent="cyan" icon={<CheckCircle2 className="h-5 w-5" />} />
      </div>

      {/* Garantía de cobro */}
      <Card className="mb-6 overflow-hidden animate-fade-in">
        <div className="flex flex-col gap-4 bg-gradient-to-br from-accent-500 to-accent-600 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Garantía de cobro Rumbo</h3>
              <p className="mt-1 max-w-2xl text-sm text-white/85">
                Cuando un flete se entrega conforme, el transportista tiene{" "}
                <strong>cobro asegurado</strong>. Rumbo retiene los fondos de la empresa al momento
                de tomar el flete y libera el neto automáticamente. Sin riesgo de impago, sin
                cobranzas, sin demoras.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium">
            <Banknote className="h-4 w-4" /> 100% de fletes liquidados
          </div>
        </div>
      </Card>

      {/* Filtro por estado */}
      <div className="mb-4 flex flex-wrap gap-2">
        {filtros.map((f) => (
          <button
            key={f.key}
            onClick={() => setFiltro(f.key)}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all ${
              filtro === f.key
                ? "bg-brand-600 text-white shadow-sm shadow-brand-600/20"
                : "bg-white text-graphite-600 ring-1 ring-inset ring-graphite-200 hover:bg-graphite-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Tabla operaciones */}
      <Card className="mb-8 animate-fade-in">
        <CardHeader title="Operaciones" subtitle={`${filtrados.length} pago(s)`} />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr>
              <Th>Flete</Th>
              <Th>Transportista</Th>
              <Th>Empresa</Th>
              <Th>Monto bruto</Th>
              <Th>Comisión (10%)</Th>
              <Th>Neto transportista</Th>
              <Th>Estado</Th>
              <Th>Fecha</Th>
              <Th />
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {filtrados.map((p) => (
              <tr key={p.id} className="hover:bg-graphite-50/40">
                <Td className="font-medium text-graphite-900">{p.fleteCodigo}</Td>
                <Td>{p.transportista}</Td>
                <Td>{p.empresa}</Td>
                <Td className="font-medium">{soles(p.monto)}</Td>
                <Td className="text-graphite-500">- {soles(p.comision)}</Td>
                <Td className="font-semibold text-accent-700">{soles(p.monto - p.comision)}</Td>
                <Td>
                  <Badge tone={estadoPagoMap[p.estado].tone} dot>
                    {estadoPagoMap[p.estado].label}
                  </Badge>
                </Td>
                <Td className="text-graphite-500">{p.fecha}</Td>
                <Td>
                  <Button variant="ghost" size="sm" onClick={() => setDetalle(p)}>
                    <Eye className="h-4 w-4" /> Ver detalle
                  </Button>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Liquidaciones por transportista */}
      <Card className="animate-fade-in">
        <CardHeader title="Liquidaciones por transportista" subtitle="Montos acumulados por proveedor de transporte" />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr>
              <Th>Transportista</Th>
              <Th>Operaciones</Th>
              <Th>Bruto</Th>
              <Th>Comisión Rumbo</Th>
              <Th>Neto liquidado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {porTransportista.map((t) => (
              <tr key={t.transportista} className="hover:bg-graphite-50/40">
                <Td className="font-medium text-graphite-900">{t.transportista}</Td>
                <Td><Badge tone="blue">{t.ops}</Badge></Td>
                <Td>{soles(t.monto)}</Td>
                <Td className="text-graphite-500">- {soles(t.comision)}</Td>
                <Td className="font-semibold text-accent-700">{soles(t.neto)}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/* Modal detalle */}
      <Modal
        open={!!detalle}
        onClose={() => setDetalle(null)}
        title={detalle ? `Detalle de pago · ${detalle.fleteCodigo}` : ""}
        subtitle={detalle ? `${detalle.transportista} · ${detalle.empresa}` : ""}
        size="md"
        footer={
          <Button variant="secondary" onClick={() => setDetalle(null)}>Cerrar</Button>
        }
      >
        {detalle && (
          <div className="space-y-5">
            <div className="rounded-xl border border-graphite-100 bg-graphite-50/40 p-4">
              <div className="flex items-center justify-between py-1 text-sm">
                <span className="text-graphite-600">Monto bruto</span>
                <span className="font-medium text-graphite-900">{soles(detalle.monto)}</span>
              </div>
              <div className="flex items-center justify-between py-1 text-sm">
                <span className="text-graphite-600">Comisión Rumbo (10%)</span>
                <span className="font-medium text-red-600">- {soles(detalle.comision)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-graphite-200 pt-2 text-sm">
                <span className="font-semibold text-graphite-900">Neto al transportista</span>
                <span className="text-base font-bold text-accent-700">{soles(detalle.monto - detalle.comision)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-graphite-600">Estado actual</span>
              <Badge tone={estadoPagoMap[detalle.estado].tone} dot>
                {estadoPagoMap[detalle.estado].label}
              </Badge>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-graphite-500">
                Línea de tiempo del pago
              </p>
              <ol className="relative ml-1 space-y-4 border-l border-graphite-200 pl-5">
                {lineaTiempo(detalle).map((e, i) => (
                  <li key={i} className="relative">
                    <span
                      className={`absolute -left-[26px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white ${
                        e.done ? "bg-accent-500" : "bg-graphite-200"
                      }`}
                    >
                      {e.done && <CheckCircle2 className="h-3 w-3 text-white" />}
                    </span>
                    <p className={`text-sm font-medium ${e.done ? "text-graphite-900" : "text-graphite-400"}`}>
                      {e.titulo}
                    </p>
                    <p className="text-xs text-graphite-500">{e.detalle}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal export */}
      <Modal
        open={exportado}
        onClose={() => setExportado(false)}
        size="sm"
        footer={<Button variant="primary" onClick={() => setExportado(false)}>Entendido</Button>}
      >
        <div className="py-4 text-center">
          <SuccessCheck />
          <h3 className="mt-4 text-base font-semibold text-graphite-900">Reporte generado</h3>
          <p className="mt-1 text-sm text-graphite-500">
            El reporte de pagos y comisiones se generó correctamente y está listo para descargar.
          </p>
        </div>
      </Modal>
    </div>
  );
}
