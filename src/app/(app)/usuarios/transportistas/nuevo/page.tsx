"use client";

import { useState } from "react";
import { Plus, Trash2, Truck, User, Upload, FileText } from "lucide-react";
import { PageHeader, Card, CardHeader, Button, Badge, Table, Th, Td, EmptyState } from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";

const ZONAS = ["Costa Norte", "Lima", "Costa Centro", "Costa Sur", "Sierra Central", "Sierra Sur", "Selva Alta", "Frontera Norte"];
const DOCS_REQUERIDOS = ["Vigencia de poder", "SOAT (por unidad)", "Póliza de carga", "Ficha RUC"];

interface CamionRow { id: number; matricula: string; tipo: string; capacidad: string }
interface ChoferRow { id: number; nombre: string; licencia: string }

export default function NuevoTransportistaPage() {
  const [form, setForm] = useState({
    nombre: "", ruc: "", responsable: "", email: "", telefono: "", ciudad: "",
  });
  const [zonas, setZonas] = useState<string[]>([]);
  const [camionesRows, setCamionesRows] = useState<CamionRow[]>([]);
  const [choferesRows, setChoferesRows] = useState<ChoferRow[]>([]);
  const [enviado, setEnviado] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleZona = (z: string) =>
    setZonas((prev) => (prev.includes(z) ? prev.filter((x) => x !== z) : [...prev, z]));

  const inputCls =
    "w-full rounded-xl border border-graphite-200 bg-white px-3 py-2 text-sm text-graphite-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

  const field = (label: string, k: keyof typeof form, placeholder: string, type = "text") => (
    <div>
      <label className="mb-1 block text-xs font-medium text-graphite-600">{label}</label>
      <input className={inputCls} value={form[k]} onChange={set(k)} placeholder={placeholder} type={type} />
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Registro de transportista"
        subtitle="Alta de una nueva empresa de transporte en la plataforma"
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Transportistas", href: "/usuarios/transportistas" },
          { label: "Nuevo" },
        ]}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardHeader title="Datos de la empresa" />
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
              {field("Nombre / Empresa transportista", "nombre", "Transportes …")}
              {field("RUC", "ruc", "20XXXXXXXXX")}
              {field("Responsable", "responsable", "Nombre del responsable")}
              {field("Email", "email", "ops@empresa.pe", "email")}
              {field("Teléfono", "telefono", "+51 9XX XXX XXX")}
              {field("Ciudad", "ciudad", "Ciudad base")}
            </div>
          </Card>

          <Card>
            <CardHeader title="Zonas de operación" subtitle="Selecciona las zonas donde opera el transportista" />
            <div className="flex flex-wrap gap-2 p-5">
              {ZONAS.map((z) => {
                const on = zonas.includes(z);
                return (
                  <button
                    key={z}
                    onClick={() => toggleZona(z)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      on ? "bg-brand-600 text-white" : "bg-graphite-100 text-graphite-600 hover:bg-graphite-200"
                    }`}
                  >
                    {z}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Camiones asociados"
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setCamionesRows((r) => [...r, { id: Date.now(), matricula: "", tipo: "", capacidad: "" }])
                  }
                >
                  <Plus className="h-4 w-4" /> Agregar camión
                </Button>
              }
            />
            {camionesRows.length === 0 ? (
              <div className="p-5">
                <EmptyState title="Sin camiones" detail="Agrega las unidades de la flota." icon={<Truck className="h-7 w-7" />} />
              </div>
            ) : (
              <Table>
                <thead className="border-b border-graphite-100 bg-graphite-50/50">
                  <tr>
                    <Th>Matrícula</Th>
                    <Th>Tipo</Th>
                    <Th>Capacidad (t)</Th>
                    <Th></Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-graphite-50">
                  {camionesRows.map((row) => (
                    <tr key={row.id}>
                      <Td>
                        <input
                          className={inputCls}
                          value={row.matricula}
                          placeholder="ABC-123"
                          onChange={(e) =>
                            setCamionesRows((r) => r.map((x) => (x.id === row.id ? { ...x, matricula: e.target.value } : x)))
                          }
                        />
                      </Td>
                      <Td>
                        <input
                          className={inputCls}
                          value={row.tipo}
                          placeholder="Tráiler furgón"
                          onChange={(e) =>
                            setCamionesRows((r) => r.map((x) => (x.id === row.id ? { ...x, tipo: e.target.value } : x)))
                          }
                        />
                      </Td>
                      <Td>
                        <input
                          className={inputCls}
                          value={row.capacidad}
                          placeholder="30"
                          onChange={(e) =>
                            setCamionesRows((r) => r.map((x) => (x.id === row.id ? { ...x, capacidad: e.target.value } : x)))
                          }
                        />
                      </Td>
                      <Td className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => setCamionesRows((r) => r.filter((x) => x.id !== row.id))}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card>

          <Card>
            <CardHeader
              title="Choferes asociados"
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setChoferesRows((r) => [...r, { id: Date.now(), nombre: "", licencia: "" }])}
                >
                  <Plus className="h-4 w-4" /> Agregar chofer
                </Button>
              }
            />
            {choferesRows.length === 0 ? (
              <div className="p-5">
                <EmptyState title="Sin choferes" detail="Agrega los conductores de la empresa." icon={<User className="h-7 w-7" />} />
              </div>
            ) : (
              <Table>
                <thead className="border-b border-graphite-100 bg-graphite-50/50">
                  <tr>
                    <Th>Nombre</Th>
                    <Th>Licencia</Th>
                    <Th></Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-graphite-50">
                  {choferesRows.map((row) => (
                    <tr key={row.id}>
                      <Td>
                        <input
                          className={inputCls}
                          value={row.nombre}
                          placeholder="Nombre del chofer"
                          onChange={(e) =>
                            setChoferesRows((r) => r.map((x) => (x.id === row.id ? { ...x, nombre: e.target.value } : x)))
                          }
                        />
                      </Td>
                      <Td>
                        <input
                          className={inputCls}
                          value={row.licencia}
                          placeholder="A-IIIb"
                          onChange={(e) =>
                            setChoferesRows((r) => r.map((x) => (x.id === row.id ? { ...x, licencia: e.target.value } : x)))
                          }
                        />
                      </Td>
                      <Td className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => setChoferesRows((r) => r.filter((x) => x.id !== row.id))}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card>

          <Card>
            <CardHeader title="Documentación" subtitle="Carga los documentos requeridos para la habilitación" />
            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
              {DOCS_REQUERIDOS.map((d) => (
                <div
                  key={d}
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-graphite-300 bg-graphite-50/40 px-4 py-6 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                    <Upload className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-graphite-800">{d}</p>
                  <p className="text-xs text-graphite-400">Arrastra o haz clic para subir</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader title="Resumen del registro" />
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-graphite-500">Estado de validación</span>
                <Badge tone="amber" dot>Pendiente</Badge>
              </div>
              <div className="space-y-2 border-t border-graphite-100 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-graphite-500">Empresa</span>
                  <span className="font-medium text-graphite-800">{form.nombre || "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-graphite-500">RUC</span>
                  <span className="font-medium text-graphite-800">{form.ruc || "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-graphite-500">Ciudad</span>
                  <span className="font-medium text-graphite-800">{form.ciudad || "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-graphite-500">Zonas</span>
                  <span className="font-medium text-graphite-800">{zonas.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-graphite-500">Camiones</span>
                  <span className="font-medium text-graphite-800">{camionesRows.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-graphite-500">Choferes</span>
                  <span className="font-medium text-graphite-800">{choferesRows.length}</span>
                </div>
              </div>
              <div className="border-t border-graphite-100 pt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs text-graphite-500">
                  <FileText className="h-3.5 w-3.5" /> La habilitación se completa tras la revisión documental.
                </p>
                <Button className="w-full" onClick={() => setEnviado(true)}>Enviar registro</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={enviado}
        onClose={() => setEnviado(false)}
        footer={
          <>
            <Button variant="secondary" href="/dashboard">Volver</Button>
            <Button href="/usuarios/transportistas">Ir al listado</Button>
          </>
        }
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-base font-semibold text-graphite-900">Registro enviado</p>
          <p className="mt-1 text-sm text-graphite-500">
            El transportista quedó en estado <strong>Pendiente</strong>. El equipo de Rumbo validará la
            documentación antes de habilitarlo.
          </p>
        </div>
      </Modal>
    </div>
  );
}
