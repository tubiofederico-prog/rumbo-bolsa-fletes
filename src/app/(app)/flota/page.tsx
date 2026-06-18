"use client";

import { useState, useMemo } from "react";
import {
  Truck, Search, Plus, CheckCircle2, Navigation, Clock, Eye, TruckIcon,
  MapPin, ChevronRight,
} from "lucide-react";
import {
  Card, CardHeader, Badge, Button, PageHeader, StatCard, EmptyState,
  Table, Th, Td, estadoCamionMap,
} from "@/components/ui";
import { Modal, SuccessCheck } from "@/components/Modal";
import { camiones, transportistas, choferes } from "@/lib/data";
import type { Camion } from "@/lib/types";

const inputCls =
  "w-full rounded-xl border border-graphite-200 bg-white px-3.5 py-2 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const tipos = [
  "Tráiler furgón refrigerado",
  "Tráiler furgón seco",
  "Tráiler plataforma",
  "Camión barandas",
  "Camión furgón",
  "Cisterna granos",
];

export default function FlotaPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [guardado, setGuardado] = useState(false);

  // formulario
  const [matricula, setMatricula] = useState("");
  const [tipo, setTipo] = useState(tipos[0]);
  const [capacidad, setCapacidad] = useState("");
  const [marca, setMarca] = useState("");
  const [anio, setAnio] = useState("");
  const [choferSel, setChoferSel] = useState("");

  const total = camiones.length;
  const disponibles = camiones.filter((c) => c.estado === "disponible").length;
  const enViaje = camiones.filter((c) => c.estado === "en_viaje").length;
  const pendientes = camiones.filter((c) => c.estado === "pendiente").length;

  const nombreTransportista = (id: string) =>
    transportistas.find((t) => t.id === id)?.nombre ?? "—";
  const nombreChofer = (id: string | null) =>
    id ? choferes.find((c) => c.id === id)?.nombre ?? "—" : "—";

  const resultados = useMemo<Camion[]>(() => {
    return camiones.filter((c) => {
      const txt = busqueda.trim().toLowerCase();
      if (txt) {
        const hay = `${c.matricula} ${c.tipo} ${c.marca} ${nombreTransportista(c.transportistaId)} ${nombreChofer(c.choferId)} ${c.ubicacion}`.toLowerCase();
        if (!hay.includes(txt)) return false;
      }
      if (estado && c.estado !== estado) return false;
      return true;
    });
  }, [busqueda, estado]);

  const abrirModal = () => {
    setGuardado(false);
    setMatricula(""); setTipo(tipos[0]); setCapacidad("");
    setMarca(""); setAnio(""); setChoferSel("");
    setModalOpen(true);
  };

  const choferesDisponibles = choferes.filter((c) => c.estado === "aprobado");

  return (
    <>
      <PageHeader
        title="Gestión de flota"
        subtitle="Administra los camiones registrados en la plataforma, su estado operativo y asignaciones."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Flota" }]}
        actions={
          <Button variant="primary" onClick={abrirModal}>
            <Plus className="h-4 w-4" /> Registrar camión
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total camiones" value={String(total)} accent="brand" icon={<Truck className="h-5 w-5" />} delta="Flota activa en plataforma" deltaTone="gray" />
        <StatCard label="Disponibles" value={String(disponibles)} accent="accent" icon={<CheckCircle2 className="h-5 w-5" />} delta="Listos para tomar fletes" deltaTone="green" />
        <StatCard label="En viaje" value={String(enViaje)} accent="violet" icon={<Navigation className="h-5 w-5" />} delta="Operando ahora mismo" deltaTone="gray" />
        <StatCard label="Pendientes de validación" value={String(pendientes)} accent="amber" icon={<Clock className="h-5 w-5" />} delta="Esperan documentación" deltaTone="gray" />
      </div>

      <Card className="mb-5 animate-fade-in p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar matrícula, marca, transportista, chofer…"
              className={`${inputCls} pl-9`}
            />
          </div>
          <select value={estado} onChange={(e) => setEstado(e.target.value)} className={inputCls}>
            <option value="">Todos los estados</option>
            {Object.entries(estadoCamionMap).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="animate-fade-in">
        <CardHeader
          title="Camiones registrados"
          subtitle={`${resultados.length} de ${total} camiones`}
        />
        {resultados.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<Truck className="h-10 w-10" />}
              title="Sin resultados"
              detail="No hay camiones que coincidan con los filtros aplicados."
            />
          </div>
        ) : (
          <Table>
            <thead className="border-b border-graphite-100 bg-graphite-50/50">
              <tr>
                <Th>Matrícula</Th>
                <Th>Tipo</Th>
                <Th>Marca / Año</Th>
                <Th>Capacidad</Th>
                <Th>Transportista</Th>
                <Th>Chofer</Th>
                <Th>Estado</Th>
                <Th>Ubicación</Th>
                <Th></Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite-50">
              {resultados.map((c) => {
                const est = estadoCamionMap[c.estado];
                return (
                  <tr key={c.id} className="transition-colors hover:bg-graphite-50/50">
                    <Td>
                      <span className="inline-flex items-center gap-2 font-semibold text-graphite-900">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                          <Truck className="h-4 w-4" />
                        </span>
                        {c.matricula}
                      </span>
                    </Td>
                    <Td>{c.tipo}</Td>
                    <Td>{c.marca} <span className="text-graphite-400">· {c.anio}</span></Td>
                    <Td>{c.capacidadTon} ton</Td>
                    <Td>{nombreTransportista(c.transportistaId)}</Td>
                    <Td>{c.choferId ? nombreChofer(c.choferId) : <span className="text-graphite-400">—</span>}</Td>
                    <Td><Badge tone={est.tone} dot>{est.label}</Badge></Td>
                    <Td>
                      <span className="inline-flex items-center gap-1.5 text-xs text-graphite-500">
                        <MapPin className="h-3.5 w-3.5 text-graphite-400" /> {c.ubicacion}
                      </span>
                    </Td>
                    <Td>
                      <Button variant="ghost" size="sm" href={`/flota/${c.id}`}>
                        Ver detalle <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>

      {/* Modal registrar camión */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={guardado ? undefined : "Registrar camión"}
        subtitle={guardado ? undefined : "Completa los datos del vehículo a incorporar a la flota."}
        size="lg"
        footer={
          guardado ? (
            <Button variant="primary" onClick={() => setModalOpen(false)}>Entendido</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
              <Button
                variant="primary"
                onClick={() => setGuardado(true)}
                disabled={!matricula.trim() || !capacidad || !marca.trim() || !anio}
              >
                <CheckCircle2 className="h-4 w-4" /> Guardar camión
              </Button>
            </>
          )
        }
      >
        {guardado ? (
          <div className="py-2 text-center">
            <SuccessCheck />
            <p className="mt-4 text-base font-semibold text-graphite-900">¡Camión registrado!</p>
            <p className="mt-1 text-sm text-graphite-500">
              El camión {matricula || "nuevo"} quedó en estado pendiente hasta validar su documentación.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Matrícula">
              <input value={matricula} onChange={(e) => setMatricula(e.target.value)} placeholder="ABC-123" className={inputCls} />
            </Field>
            <Field label="Tipo de vehículo">
              <select value={tipo} onChange={(e) => setTipo(e.target.value)} className={inputCls}>
                {tipos.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Capacidad (ton)">
              <input type="number" value={capacidad} onChange={(e) => setCapacidad(e.target.value)} placeholder="30" className={inputCls} />
            </Field>
            <Field label="Marca">
              <input value={marca} onChange={(e) => setMarca(e.target.value)} placeholder="Volvo FH" className={inputCls} />
            </Field>
            <Field label="Año">
              <input type="number" value={anio} onChange={(e) => setAnio(e.target.value)} placeholder="2023" className={inputCls} />
            </Field>
            <Field label="Chofer asignado">
              <select value={choferSel} onChange={(e) => setChoferSel(e.target.value)} className={inputCls}>
                <option value="">Sin asignar</option>
                {choferesDisponibles.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </Field>
          </div>
        )}
      </Modal>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-graphite-600">{label}</label>
      {children}
    </div>
  );
}
