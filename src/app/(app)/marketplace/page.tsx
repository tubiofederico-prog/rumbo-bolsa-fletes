"use client";

import { useState, useMemo } from "react";
import {
  Search, MapPin, ArrowRight, Package, Weight, Route, Calendar, Building2,
  Zap, PackageSearch, Eye, Truck, SlidersHorizontal,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, EmptyState, estadoFleteMap,
} from "@/components/ui";
import { fletes, soles } from "@/lib/data";
import type { Flete } from "@/lib/types";

const tiposCarga = Array.from(new Set(fletes.map((f) => f.tipoCarga)));

export default function MarketplacePage() {
  const [busqueda, setBusqueda] = useState("");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [tipo, setTipo] = useState("");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  const [fecha, setFecha] = useState("");
  const [soloUrgentes, setSoloUrgentes] = useState(false);
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [chipTipo, setChipTipo] = useState<string>("");

  const resultados = useMemo<Flete[]>(() => {
    return fletes.filter((f) => {
      const txt = busqueda.trim().toLowerCase();
      if (txt) {
        const hay = `${f.codigo} ${f.origen} ${f.destino} ${f.tipoCarga} ${f.empresaNombre}`.toLowerCase();
        if (!hay.includes(txt)) return false;
      }
      if (origen.trim() && !f.origen.toLowerCase().includes(origen.trim().toLowerCase())) return false;
      if (destino.trim() && !f.destino.toLowerCase().includes(destino.trim().toLowerCase())) return false;
      const tipoFiltro = chipTipo || tipo;
      if (tipoFiltro && f.tipoCarga !== tipoFiltro) return false;
      if (precioMin && f.precio < Number(precioMin)) return false;
      if (precioMax && f.precio > Number(precioMax)) return false;
      if (fecha && !f.fechaCarga.toLowerCase().includes(fecha.trim().toLowerCase())) return false;
      if (soloUrgentes && !f.urgente) return false;
      if (soloDisponibles && f.estado !== "publicado") return false;
      return true;
    });
  }, [busqueda, origen, destino, tipo, chipTipo, precioMin, precioMax, fecha, soloUrgentes, soloDisponibles]);

  const limpiar = () => {
    setBusqueda(""); setOrigen(""); setDestino(""); setTipo("");
    setPrecioMin(""); setPrecioMax(""); setFecha("");
    setSoloUrgentes(false); setSoloDisponibles(false); setChipTipo("");
  };

  const inputCls =
    "w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <>
      <PageHeader
        title="Bolsa de fletes"
        subtitle="Encuentra y toma fletes de carga del agro en tiempo real. El primero que acepta, se lo lleva."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Bolsa de fletes" }]}
        actions={
          <Button variant="primary" href="/fletes/nuevo">
            <Package className="h-4 w-4" /> Publicar flete
          </Button>
        }
      />

      {/* Barra de filtros */}
      <Card className="mb-5 animate-fade-in p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-graphite-800">
          <SlidersHorizontal className="h-4 w-4 text-brand-600" /> Filtros
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar código, carga, empresa…"
              className={`${inputCls} pl-9`}
            />
          </div>
          <input value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="Origen (ej. Ica)" className={inputCls} />
          <input value={destino} onChange={(e) => setDestino(e.target.value)} placeholder="Destino (ej. Lima)" className={inputCls} />
          <select value={tipo} onChange={(e) => { setTipo(e.target.value); setChipTipo(""); }} className={inputCls}>
            <option value="">Todos los tipos de carga</option>
            {tiposCarga.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input type="number" value={precioMin} onChange={(e) => setPrecioMin(e.target.value)} placeholder="S/ mín" className={inputCls} />
            <span className="text-graphite-300">—</span>
            <input type="number" value={precioMax} onChange={(e) => setPrecioMax(e.target.value)} placeholder="S/ máx" className={inputCls} />
          </div>
          <input value={fecha} onChange={(e) => setFecha(e.target.value)} placeholder="Fecha de carga (ej. 19 Jun)" className={inputCls} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-graphite-700">
            <input type="checkbox" checked={soloUrgentes} onChange={(e) => setSoloUrgentes(e.target.checked)} className="h-4 w-4 rounded border-graphite-300 text-brand-600 focus:ring-brand-500/30" />
            <Zap className="h-3.5 w-3.5 text-amber-500" /> Solo urgentes
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-graphite-700">
            <input type="checkbox" checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} className="h-4 w-4 rounded border-graphite-300 text-brand-600 focus:ring-brand-500/30" />
            Solo disponibles
          </label>
          <button onClick={limpiar} className="ml-auto text-sm font-medium text-brand-600 hover:text-brand-700">
            Limpiar filtros
          </button>
        </div>

        {/* Chips rápidos por tipo de carga */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-graphite-100 pt-4">
          <button
            onClick={() => { setChipTipo(""); setTipo(""); }}
            className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset transition-colors ${
              chipTipo === "" ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-graphite-600 ring-graphite-200 hover:bg-graphite-50"
            }`}
          >
            Todos
          </button>
          {tiposCarga.map((t) => (
            <button
              key={t}
              onClick={() => { setChipTipo(t); setTipo(""); }}
              className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset transition-colors ${
                chipTipo === t ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-graphite-600 ring-graphite-200 hover:bg-graphite-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </Card>

      <p className="mb-4 text-sm text-graphite-500">
        <span className="font-semibold text-graphite-800">{resultados.length}</span> flete{resultados.length === 1 ? "" : "s"} encontrado{resultados.length === 1 ? "" : "s"}
      </p>

      {resultados.length === 0 ? (
        <EmptyState
          icon={<PackageSearch className="h-10 w-10" />}
          title="Sin resultados"
          detail="No hay fletes que coincidan con los filtros aplicados. Prueba ajustar la búsqueda o limpiar los filtros."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resultados.map((f) => {
            const est = estadoFleteMap[f.estado];
            return (
              <Card key={f.id} hover className="flex flex-col p-5 animate-fade-in">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-graphite-400">{f.codigo}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Badge tone={est.tone} dot>{est.label}</Badge>
                      {f.urgente && <Badge tone="amber"><Zap className="h-3 w-3" /> Urgente</Badge>}
                    </div>
                  </div>
                  <span className="text-[11px] text-graphite-400">{f.publicadoHace}</span>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div className="text-sm font-semibold text-graphite-900">
                    {f.origen} <ArrowRight className="mx-1 inline h-3.5 w-3.5 text-graphite-400" /> {f.destino}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-graphite-600">
                  <span className="inline-flex items-center gap-1.5"><Package className="h-3.5 w-3.5 text-graphite-400" /> {f.tipoCarga}</span>
                  <span className="inline-flex items-center gap-1.5"><Weight className="h-3.5 w-3.5 text-graphite-400" /> {f.pesoTon} ton</span>
                  <span className="inline-flex items-center gap-1.5"><Route className="h-3.5 w-3.5 text-graphite-400" /> {f.distanciaKm} km</span>
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-graphite-400" /> {f.fechaCarga}</span>
                </div>

                <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-graphite-500">
                  <Building2 className="h-3.5 w-3.5 text-graphite-400" /> {f.empresaNombre}
                </div>

                <div className="mt-4 flex items-end justify-between border-t border-graphite-100 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-graphite-400">Precio ofrecido</p>
                    <p className="text-xl font-bold tracking-tight text-accent-600">{soles(f.precio)}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="secondary" size="sm" href={`/fletes/${f.id}`} className="flex-1">
                    <Eye className="h-4 w-4" /> Ver detalle
                  </Button>
                  {f.estado === "publicado" && (
                    <Button variant="primary" size="sm" href={`/fletes/${f.id}`} className="flex-1">
                      <Truck className="h-4 w-4" /> Tomar flete
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
