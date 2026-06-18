"use client";

import { useState, useMemo } from "react";
import {
  FileText, FileCheck2, Clock, FileX2, FileWarning, TriangleAlert,
  CheckCircle2, XCircle, Eye, Building2, Truck, User, Briefcase,
  ShieldCheck, ScrollText, Stamp, Search,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, StatCard, EmptyState,
  estadoDocMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { documentos } from "@/lib/data";
import type { Documento } from "@/lib/types";

const inputCls =
  "w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const entidadTabs: { key: string; label: string; icon: React.ReactNode }[] = [
  { key: "", label: "Todos", icon: <FileText className="h-3.5 w-3.5" /> },
  { key: "empresa", label: "Empresas", icon: <Building2 className="h-3.5 w-3.5" /> },
  { key: "transportista", label: "Transportistas", icon: <Briefcase className="h-3.5 w-3.5" /> },
  { key: "chofer", label: "Choferes", icon: <User className="h-3.5 w-3.5" /> },
  { key: "camion", label: "Camiones", icon: <Truck className="h-3.5 w-3.5" /> },
];

function iconoPorTipo(tipo: string) {
  switch (tipo) {
    case "Seguro": return <ShieldCheck className="h-5 w-5" />;
    case "Legal": return <Stamp className="h-5 w-5" />;
    case "Vehicular": return <Truck className="h-5 w-5" />;
    case "Habilitación": return <FileCheck2 className="h-5 w-5" />;
    case "Tributario": return <ScrollText className="h-5 w-5" />;
    default: return <FileText className="h-5 w-5" />;
  }
}

export default function DocumentosPage() {
  const [tab, setTab] = useState("");
  const [estado, setEstado] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const [accionDoc, setAccionDoc] = useState<{ titulo: string; tipo: "aprobar" | "rechazar" } | null>(null);
  const [verDoc, setVerDoc] = useState<Documento | null>(null);

  const aprobados = documentos.filter((d) => d.estado === "aprobado").length;
  const pendientes = documentos.filter((d) => d.estado === "pendiente").length;
  const vencidos = documentos.filter((d) => d.estado === "vencido").length;
  const rechazados = documentos.filter((d) => d.estado === "rechazado").length;

  const docsVencidos = documentos.filter((d) => d.estado === "vencido");

  const resultados = useMemo<Documento[]>(() => {
    return documentos.filter((d) => {
      if (tab && d.entidadTipo !== tab) return false;
      if (estado && d.estado !== estado) return false;
      const txt = busqueda.trim().toLowerCase();
      if (txt) {
        const hay = `${d.titulo} ${d.entidad} ${d.tipo}`.toLowerCase();
        if (!hay.includes(txt)) return false;
      }
      return true;
    });
  }, [tab, estado, busqueda]);

  return (
    <>
      <PageHeader
        title="Gestión documental"
        subtitle="Valida y controla la vigencia de la documentación de empresas, transportistas, choferes y camiones."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Documentos" }]}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Aprobados" value={String(aprobados)} accent="accent" icon={<FileCheck2 className="h-5 w-5" />} delta="Documentación vigente" deltaTone="green" />
        <StatCard label="Pendientes" value={String(pendientes)} accent="amber" icon={<Clock className="h-5 w-5" />} delta="Esperan validación" deltaTone="gray" />
        <StatCard label="Vencidos" value={String(vencidos)} accent="brand" icon={<FileWarning className="h-5 w-5" />} delta="Requieren regularización" deltaTone="red" />
        <StatCard label="Rechazados" value={String(rechazados)} accent="violet" icon={<FileX2 className="h-5 w-5" />} delta="No cumplen requisitos" deltaTone="gray" />
      </div>

      {/* Alerta de documentos vencidos */}
      {docsVencidos.length > 0 && (
        <div className="mb-5 animate-fade-in rounded-2xl border border-red-200 bg-red-50/70 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
            <TriangleAlert className="h-5 w-5" /> {docsVencidos.length} documento{docsVencidos.length === 1 ? "" : "s"} vencido{docsVencidos.length === 1 ? "" : "s"}
          </div>
          <p className="mt-1 text-xs text-red-600/80">
            Las entidades con documentación vencida quedan bloqueadas para operar hasta regularizar.
          </p>
          <div className="mt-3 space-y-2">
            {docsVencidos.map((d) => (
              <div key={d.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-white px-4 py-2.5 ring-1 ring-inset ring-red-200">
                <span className="text-sm font-medium text-graphite-900">{d.titulo}</span>
                <span className="text-xs text-graphite-500">· {d.entidad}</span>
                <span className="ml-auto text-xs font-semibold text-red-600">Venció el {d.vence}</span>
                <Button variant="ghost" size="sm" onClick={() => setVerDoc(d)}>
                  <Eye className="h-3.5 w-3.5" /> Ver
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs por entidad + filtros */}
      <Card className="mb-5 animate-fade-in p-5">
        <div className="flex flex-wrap gap-2">
          {entidadTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors ${
                tab === t.key ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-graphite-600 ring-graphite-200 hover:bg-graphite-50"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-graphite-100 pt-4">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar documento, entidad, tipo…"
              className={`${inputCls} pl-9`}
            />
          </div>
          <select value={estado} onChange={(e) => setEstado(e.target.value)} className={inputCls}>
            <option value="">Todos los estados</option>
            {Object.entries(estadoDocMap).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
      </Card>

      <p className="mb-4 text-sm text-graphite-500">
        <span className="font-semibold text-graphite-800">{resultados.length}</span> documento{resultados.length === 1 ? "" : "s"}
      </p>

      {resultados.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-10 w-10" />}
          title="Sin documentos"
          detail="No hay documentos que coincidan con los filtros aplicados."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resultados.map((d) => {
            const dEst = estadoDocMap[d.estado];
            const vencido = d.estado === "vencido";
            return (
              <Card key={d.id} hover className="flex flex-col p-5 animate-fade-in">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${vencido ? "bg-red-50 text-red-600" : "bg-brand-50 text-brand-600"}`}>
                      {iconoPorTipo(d.tipo)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-graphite-900">{d.titulo}</p>
                      <p className="text-xs text-graphite-500">{d.tipo}</p>
                    </div>
                  </div>
                  <Badge tone={dEst.tone} dot>{dEst.label}</Badge>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-graphite-600">
                  <Building2 className="h-3.5 w-3.5 text-graphite-400" /> {d.entidad}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-graphite-100 pt-3 text-xs">
                  <div>
                    <p className="uppercase tracking-wide text-graphite-400">Vence</p>
                    <p className={`mt-0.5 font-medium ${vencido ? "text-red-600" : "text-graphite-700"}`}>{d.vence}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-graphite-400">Subido</p>
                    <p className="mt-0.5 font-medium text-graphite-700">{d.subido}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => setVerDoc(d)} className="flex-1">
                    <Eye className="h-4 w-4" /> Ver documento
                  </Button>
                  {d.estado === "pendiente" && (
                    <>
                      <Button variant="primary" size="sm" onClick={() => setAccionDoc({ titulo: d.titulo, tipo: "aprobar" })}>
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => setAccionDoc({ titulo: d.titulo, tipo: "rechazar" })}>
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Modal aprobar / rechazar */}
      <Modal open={!!accionDoc} onClose={() => setAccionDoc(null)} size="sm">
        <div className="py-2 text-center">
          <SuccessCheck />
          <p className="mt-4 text-base font-semibold text-graphite-900">
            Documento {accionDoc?.tipo === "aprobar" ? "aprobado" : "rechazado"}
          </p>
          <p className="mt-1 text-sm text-graphite-500">
            {accionDoc?.titulo} fue {accionDoc?.tipo === "aprobar" ? "aprobado" : "rechazado"} y se notificó a la entidad correspondiente.
          </p>
          <div className="mt-4">
            <Button variant="primary" onClick={() => setAccionDoc(null)}>Cerrar</Button>
          </div>
        </div>
      </Modal>

      {/* Modal ver documento */}
      <Modal
        open={!!verDoc}
        onClose={() => setVerDoc(null)}
        title={verDoc?.titulo}
        subtitle={verDoc ? `${verDoc.tipo} · ${verDoc.entidad}` : undefined}
        size="md"
        footer={
          verDoc?.estado === "pendiente" ? (
            <>
              <Button variant="danger" onClick={() => { const t = verDoc.titulo; setVerDoc(null); setAccionDoc({ titulo: t, tipo: "rechazar" }); }}>
                <XCircle className="h-4 w-4" /> Rechazar
              </Button>
              <Button variant="primary" onClick={() => { const t = verDoc.titulo; setVerDoc(null); setAccionDoc({ titulo: t, tipo: "aprobar" }); }}>
                <CheckCircle2 className="h-4 w-4" /> Aprobar
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => setVerDoc(null)}>Cerrar</Button>
          )
        }
      >
        {verDoc && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge tone={estadoDocMap[verDoc.estado].tone} dot>{estadoDocMap[verDoc.estado].label}</Badge>
              <span className="text-xs text-graphite-500">Subido el {verDoc.subido} · Vence {verDoc.vence}</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-graphite-200 bg-graphite-50/50 px-6 py-12 text-center">
              <div className="mb-3 text-graphite-300">{iconoPorTipo(verDoc.tipo)}</div>
              <p className="text-sm font-semibold text-graphite-700">{verDoc.titulo}</p>
              <p className="mt-1 text-xs text-graphite-500">{verDoc.entidad}</p>
              <p className="mt-3 text-xs text-graphite-400">Vista previa simulada del documento (prototipo)</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
