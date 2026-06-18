"use client";

import { useState } from "react";
import { PageHeader, Card, CardHeader, Badge, Button, Table, Th, Td } from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { soles } from "@/lib/data";
import {
  Percent, SlidersHorizontal, Boxes, MapPin, ShieldCheck, Users,
  Save, Plus, X, Check,
} from "lucide-react";

const secciones = [
  { key: "comisiones", label: "Comisiones", icon: Percent },
  { key: "operativos", label: "Parámetros operativos", icon: SlidersHorizontal },
  { key: "carga", label: "Tipos de carga", icon: Boxes },
  { key: "zonas", label: "Zonas de operación", icon: MapPin },
  { key: "reglas", label: "Reglas de validación", icon: ShieldCheck },
  { key: "roles", label: "Roles y permisos", icon: Users },
] as const;

type SeccionKey = (typeof secciones)[number]["key"];

function Switch({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${on ? "bg-brand-600" : "bg-graphite-200"}`}
    >
      <span className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${on ? "translate-x-6" : "translate-x-1"}`} style={{ height: 18, width: 18 }} />
    </button>
  );
}

function FieldRow({ title, detail, children }: { title: string; detail?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-sm font-medium text-graphite-800">{title}</p>
        {detail && <p className="mt-0.5 text-xs text-graphite-500">{detail}</p>}
      </div>
      {children}
    </div>
  );
}

export default function ConfiguracionPage() {
  const [seccion, setSeccion] = useState<SeccionKey>("comisiones");
  const [guardado, setGuardado] = useState(false);

  // Comisiones
  const [comision, setComision] = useState(10);
  const baseEjemplo = 4000;
  const montoComision = (baseEjemplo * comision) / 100;

  // Operativos
  const [tiempoAcept, setTiempoAcept] = useState(30);
  const [radioKm, setRadioKm] = useState(50);
  const [autoasignar, setAutoasignar] = useState(true);
  const [contraofertas, setContraofertas] = useState(true);
  const [retencionGarantia, setRetencionGarantia] = useState(false);

  // Tipos de carga
  const [tipos, setTipos] = useState<string[]>([
    "Perecederos refrigerados", "Granos", "Insumos/fertilizantes", "Café/cacao", "Maquinaria agrícola",
  ]);
  const [nuevoTipo, setNuevoTipo] = useState("");

  // Zonas
  const [zonas, setZonas] = useState([
    { nombre: "Costa Norte", activo: true },
    { nombre: "Lima", activo: true },
    { nombre: "Costa Sur", activo: true },
    { nombre: "Sierra Sur", activo: false },
    { nombre: "Selva Alta", activo: false },
  ]);

  // Reglas
  const [reglas, setReglas] = useState([
    { nombre: "Exigir SOAT vigente", on: true },
    { nombre: "Exigir revisión técnica vigente", on: true },
    { nombre: "Exigir licencia A-IIIb", on: true },
    { nombre: "Exigir póliza de carga", on: false },
    { nombre: "Validar RUC activo en SUNAT", on: true },
    { nombre: "Bloquear documentos vencidos", on: true },
  ]);

  // Roles
  const permisos = ["Publicar fletes", "Tomar fletes", "Ver pagos", "Gestionar usuarios", "Configurar plataforma", "Ver auditoría"];
  const matriz: Record<string, boolean[]> = {
    Admin: [true, true, true, true, true, true],
    Empresa: [true, false, true, false, false, false],
    Transportista: [false, true, true, false, false, false],
  };

  const agregarTipo = () => {
    const t = nuevoTipo.trim();
    if (t && !tipos.includes(t)) setTipos((p) => [...p, t]);
    setNuevoTipo("");
  };

  const inputCls = "w-28 rounded-xl border border-graphite-200 px-3 py-1.5 text-right text-sm text-graphite-800 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <div>
      <PageHeader
        title="Configuración de plataforma"
        subtitle="Reglas de negocio, parámetros operativos y permisos"
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Configuración" }]}
        actions={<Button onClick={() => setGuardado(true)}><Save className="h-4 w-4" />Guardar cambios</Button>}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        {/* Nav vertical */}
        <Card className="h-fit p-2">
          <nav className="flex flex-col gap-1">
            {secciones.map((s) => {
              const Icon = s.icon;
              const active = seccion === s.key;
              return (
                <button
                  key={s.key}
                  onClick={() => setSeccion(s.key)}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    active ? "bg-brand-50 text-brand-700" : "text-graphite-600 hover:bg-graphite-50"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-brand-600" : "text-graphite-400"}`} />
                  {s.label}
                </button>
              );
            })}
          </nav>
        </Card>

        {/* Contenido */}
        <div className="min-w-0">
          {seccion === "comisiones" && (
            <Card className="animate-fade-in">
              <CardHeader title="Comisiones" subtitle="Porcentaje que retiene Rumbo por flete cerrado" />
              <div className="space-y-5 p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-graphite-700">Comisión por flete</span>
                    <span className="text-lg font-bold text-brand-600">{comision}%</span>
                  </div>
                  <input
                    type="range" min={0} max={25} value={comision}
                    onChange={(e) => setComision(Number(e.target.value))}
                    className="w-full accent-brand-600"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-graphite-400"><span>0%</span><span>25%</span></div>
                </div>
                <div className="rounded-xl bg-graphite-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-graphite-500">Ejemplo de cálculo en vivo</p>
                  <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
                    <div><p className="text-xs text-graphite-500">Flete</p><p className="font-semibold text-graphite-900">{soles(baseEjemplo)}</p></div>
                    <div><p className="text-xs text-graphite-500">Comisión Rumbo</p><p className="font-semibold text-brand-600">{soles(montoComision)}</p></div>
                    <div><p className="text-xs text-graphite-500">Recibe transportista</p><p className="font-semibold text-accent-600">{soles(baseEjemplo - montoComision)}</p></div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {seccion === "operativos" && (
            <Card className="animate-fade-in">
              <CardHeader title="Parámetros operativos" subtitle="Comportamiento del marketplace de fletes" />
              <div className="divide-y divide-graphite-50 px-5">
                <FieldRow title="Tiempo máximo de aceptación" detail="Minutos para confirmar un flete tomado">
                  <input type="number" value={tiempoAcept} onChange={(e) => setTiempoAcept(Number(e.target.value))} className={inputCls} />
                </FieldRow>
                <FieldRow title="Radio de notificación" detail="Kilómetros para alertar a transportistas cercanos">
                  <input type="number" value={radioKm} onChange={(e) => setRadioKm(Number(e.target.value))} className={inputCls} />
                </FieldRow>
                <FieldRow title="Autoasignación inteligente" detail="Asignar al mejor transportista disponible">
                  <Switch on={autoasignar} onChange={setAutoasignar} />
                </FieldRow>
                <FieldRow title="Permitir contraofertas" detail="Transportistas pueden negociar el precio">
                  <Switch on={contraofertas} onChange={setContraofertas} />
                </FieldRow>
                <FieldRow title="Retención de garantía" detail="Retener pago hasta confirmar entrega">
                  <Switch on={retencionGarantia} onChange={setRetencionGarantia} />
                </FieldRow>
              </div>
            </Card>
          )}

          {seccion === "carga" && (
            <Card className="animate-fade-in">
              <CardHeader title="Tipos de carga" subtitle="Categorías disponibles al publicar un flete" />
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {tipos.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-600/20">
                      {t}
                      <button onClick={() => setTipos((p) => p.filter((x) => x !== t))} className="rounded-full p-0.5 hover:bg-brand-100">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  {tipos.length === 0 && <p className="text-xs text-graphite-400">Sin tipos de carga.</p>}
                </div>
                <div className="mt-4 flex gap-2">
                  <input
                    value={nuevoTipo}
                    onChange={(e) => setNuevoTipo(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && agregarTipo()}
                    placeholder="Agregar tipo de carga…"
                    className="flex-1 rounded-xl border border-graphite-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  <Button variant="secondary" onClick={agregarTipo}><Plus className="h-4 w-4" />Agregar</Button>
                </div>
              </div>
            </Card>
          )}

          {seccion === "zonas" && (
            <Card className="animate-fade-in">
              <CardHeader title="Zonas de operación" subtitle="Regiones donde Rumbo opera activamente" />
              <div className="divide-y divide-graphite-50 px-5">
                {zonas.map((z, i) => (
                  <FieldRow key={z.nombre} title={z.nombre} detail={z.activo ? "Operación activa" : "Inactiva"}>
                    <div className="flex items-center gap-3">
                      <Badge tone={z.activo ? "green" : "gray"} dot>{z.activo ? "Activa" : "Inactiva"}</Badge>
                      <Switch on={z.activo} onChange={(v) => setZonas((p) => p.map((x, idx) => (idx === i ? { ...x, activo: v } : x)))} />
                    </div>
                  </FieldRow>
                ))}
              </div>
            </Card>
          )}

          {seccion === "reglas" && (
            <Card className="animate-fade-in">
              <CardHeader title="Reglas de validación" subtitle="Requisitos para operar en la plataforma" />
              <div className="divide-y divide-graphite-50 px-5">
                {reglas.map((r, i) => (
                  <FieldRow key={r.nombre} title={r.nombre}>
                    <Switch on={r.on} onChange={(v) => setReglas((p) => p.map((x, idx) => (idx === i ? { ...x, on: v } : x)))} />
                  </FieldRow>
                ))}
              </div>
            </Card>
          )}

          {seccion === "roles" && (
            <Card className="animate-fade-in">
              <CardHeader title="Roles y permisos" subtitle="Matriz de permisos por rol de usuario" />
              <Table>
                <thead className="border-b border-graphite-100 bg-graphite-50/50">
                  <tr>
                    <Th>Permiso</Th>
                    <Th className="text-center">Admin</Th>
                    <Th className="text-center">Empresa</Th>
                    <Th className="text-center">Transportista</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-graphite-50">
                  {permisos.map((p, i) => (
                    <tr key={p}>
                      <Td className="font-medium text-graphite-800">{p}</Td>
                      {(["Admin", "Empresa", "Transportista"] as const).map((rol) => (
                        <Td key={rol} className="text-center">
                          {matriz[rol][i] ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent-50 text-accent-600"><Check className="h-3.5 w-3.5" /></span>
                          ) : (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-graphite-100 text-graphite-300"><X className="h-3.5 w-3.5" /></span>
                          )}
                        </Td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          )}
        </div>
      </div>

      <Modal
        open={guardado}
        onClose={() => setGuardado(false)}
        size="sm"
        footer={<Button onClick={() => setGuardado(false)}>Entendido</Button>}
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <h3 className="mt-4 text-base font-semibold text-graphite-900">Cambios guardados</h3>
          <p className="mt-1 text-sm text-graphite-500">La configuración de la plataforma se actualizó correctamente.</p>
        </div>
      </Modal>
    </div>
  );
}
