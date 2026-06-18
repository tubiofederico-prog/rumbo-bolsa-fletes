"use client";

import { useState } from "react";
import {
  Building2, FileText, UploadCloud, Check, Clock, ShieldCheck,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, Avatar, PageHeader,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";

const rubros = [
  "Agroexportación",
  "Molinería de arroz",
  "Café y cacao",
  "Fertilizantes y agroquímicos",
  "Caña de azúcar",
  "Quinua y cereales andinos",
  "Alimento balanceado",
  "Frutas y hortalizas",
  "Otro",
];

const ciudades = ["Lima", "Ica", "Trujillo", "Chiclayo", "Arequipa", "Piura", "Cusco", "Tarapoto", "Juliaca", "Chimbote"];

type DocKey = "ruc" | "poder" | "dni";
const docs: { key: DocKey; titulo: string; detalle: string }[] = [
  { key: "ruc", titulo: "Ficha RUC", detalle: "Documento vigente emitido por SUNAT." },
  { key: "poder", titulo: "Vigencia de poder", detalle: "Acredita la representación legal." },
  { key: "dni", titulo: "DNI del representante", detalle: "Ambas caras, legible." },
];

const labelCls = "mb-1.5 block text-xs font-medium text-graphite-600";
const inputCls = "w-full rounded-xl border border-graphite-200 bg-white px-3 py-2 text-sm text-graphite-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

export default function NuevaEmpresaPage() {
  const [form, setForm] = useState({
    nombre: "", ruc: "", rubro: "", contacto: "", email: "", telefono: "", direccion: "", ciudad: "",
  });
  const [cargados, setCargados] = useState<Record<DocKey, boolean>>({ ruc: false, poder: false, dni: false });
  const [enviado, setEnviado] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const previewColor = "#1d40f5";
  const docsCargados = Object.values(cargados).filter(Boolean).length;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Registro de empresa"
        subtitle="Alta de una nueva empresa cargadora en Rumbo."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios", href: "/usuarios" }, { label: "Empresas", href: "/usuarios/empresas" }, { label: "Nueva" }]}
      />

      <form
        onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader title="Datos de la empresa" subtitle="Información fiscal y de contacto." />
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls}>Razón social</label>
                <input className={inputCls} value={form.nombre} onChange={set("nombre")} placeholder="Ej. Agroindustrias del Valle S.A.C." />
              </div>
              <div>
                <label className={labelCls}>RUC / Identificación fiscal</label>
                <input className={inputCls} value={form.ruc} onChange={set("ruc")} placeholder="20XXXXXXXXX" />
              </div>
              <div>
                <label className={labelCls}>Rubro</label>
                <select className={inputCls} value={form.rubro} onChange={set("rubro")}>
                  <option value="">Selecciona un rubro…</option>
                  {rubros.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Nombre de contacto</label>
                <input className={inputCls} value={form.contacto} onChange={set("contacto")} placeholder="Ej. María Quispe" />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input className={inputCls} type="email" value={form.email} onChange={set("email")} placeholder="logistica@empresa.pe" />
              </div>
              <div>
                <label className={labelCls}>Teléfono</label>
                <input className={inputCls} value={form.telefono} onChange={set("telefono")} placeholder="+51 9XX XXX XXX" />
              </div>
              <div>
                <label className={labelCls}>Ciudad</label>
                <select className={inputCls} value={form.ciudad} onChange={set("ciudad")}>
                  <option value="">Selecciona una ciudad…</option>
                  {ciudades.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Dirección</label>
                <input className={inputCls} value={form.direccion} onChange={set("direccion")} placeholder="Av. / Carretera, número, referencia" />
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Documentación"
              subtitle="Carga los documentos requeridos para la validación."
              action={<Badge tone={docsCargados === docs.length ? "green" : "gray"}>{docsCargados}/{docs.length}</Badge>}
            />
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {docs.map((d) => {
                const ok = cargados[d.key];
                return (
                  <div
                    key={d.key}
                    className={`flex flex-col items-center rounded-2xl border-2 border-dashed p-4 text-center transition ${
                      ok ? "border-accent-300 bg-accent-50/50" : "border-graphite-200 bg-graphite-50/40"
                    }`}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${ok ? "bg-accent-100 text-accent-600" : "bg-white text-graphite-400 ring-1 ring-graphite-200"}`}>
                      {ok ? <Check className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-graphite-900">{d.titulo}</p>
                    <p className="mt-0.5 text-xs text-graphite-500">{d.detalle}</p>
                    <Button
                      type="button"
                      variant={ok ? "secondary" : "primary"}
                      size="sm"
                      className="mt-3 w-full"
                      onClick={() => setCargados((c) => ({ ...c, [d.key]: !c[d.key] }))}
                    >
                      {ok ? <>Cargado</> : <><UploadCloud className="h-4 w-4" /> Subir archivo</>}
                    </Button>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader title="Vista previa del perfil" subtitle="Así se verá la empresa." />
            <div className="p-5">
              <div className="flex items-center gap-3">
                <Avatar name={form.nombre || "Nueva Empresa"} color={previewColor} size={48} />
                <div>
                  <p className="text-sm font-semibold text-graphite-900">{form.nombre || "Razón social"}</p>
                  <p className="text-xs text-graphite-500">RUC {form.ruc || "—"}</p>
                </div>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                {[
                  ["Rubro", form.rubro],
                  ["Contacto", form.contacto],
                  ["Email", form.email],
                  ["Teléfono", form.telefono],
                  ["Ciudad", form.ciudad],
                  ["Dirección", form.direccion],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-graphite-400">{k}</dt>
                    <dd className="text-right text-graphite-700">{v || "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-graphite-400">Estado de validación</p>
                <Badge tone="amber" dot>Pendiente</Badge>
              </div>
            </div>
            <p className="mt-3 text-xs text-graphite-500">
              El registro será revisado por el equipo de Rumbo. Recibirás una notificación al aprobarse.
            </p>
          </Card>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <ShieldCheck className="h-4 w-4" /> Enviar registro
          </Button>
        </div>
      </form>

      <Modal
        open={enviado}
        onClose={() => setEnviado(false)}
        title="Registro enviado"
        footer={
          <>
            <Button href="/dashboard" variant="secondary">Volver al inicio</Button>
            <Button href="/usuarios/empresas" variant="primary">Ir al listado</Button>
          </>
        }
      >
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-sm font-semibold text-graphite-900">
            {form.nombre || "La empresa"} quedó en revisión
          </p>
          <p className="mt-1 text-sm text-graphite-500">
            Validaremos la documentación cargada y la identidad de la empresa. El estado actual es
            {" "}<span className="font-medium text-amber-700">Pendiente</span>. Te avisaremos cuando se apruebe.
          </p>
        </div>
      </Modal>
    </div>
  );
}
