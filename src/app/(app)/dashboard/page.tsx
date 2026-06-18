"use client";

import Link from "next/link";
import {
  Truck, Building2, Users, Wallet, Activity, PackageSearch, Plus, MapPin,
  TriangleAlert, ArrowRight, TrendingUp, Star, FileCheck, CircleDollarSign, Route,
} from "lucide-react";
import { useRole, roleMeta } from "@/components/RoleContext";
import {
  Card, CardHeader, StatCard, Badge, Button, PageHeader, ProgressBar, Stars,
  estadoFleteMap, Table, Th, Td,
} from "@/components/ui";
import { ActivityArea, ComisionesBar, Donut, HBar } from "@/components/charts";
import { MapMock } from "@/components/MapMock";
import {
  kpisAdmin, actividadMensual, fletesPorTipo, demandaZonas, fletes, viajes,
  incidencias, soles, transportistas,
} from "@/lib/data";

export default function Dashboard() {
  const { role } = useRole();
  const meta = roleMeta[role];

  return (
    <>
      <PageHeader
        title={`Hola, ${meta.nombre.split(" ")[0]} 👋`}
        subtitle={
          role === "admin" ? "Resumen operativo de la plataforma Rumbo."
          : role === "empresa" ? "Estado de tus cargas y operaciones logísticas."
          : "Fletes disponibles, viajes y tus ganancias."
        }
        actions={
          role === "transportista" ? <Button href="/marketplace"><PackageSearch className="h-4 w-4" /> Ver bolsa de fletes</Button>
          : <Button href="/fletes/nuevo"><Plus className="h-4 w-4" /> Publicar flete</Button>
        }
      />

      {role === "admin" && <AdminDash />}
      {role === "empresa" && <EmpresaDash />}
      {role === "transportista" && <TransportistaDash />}
    </>
  );
}

/* ---------------- ADMIN ---------------- */
function AdminDash() {
  const puntos = [
    { x: 30, y: 22, label: "Trujillo", tone: "brand" as const },
    { x: 48, y: 55, label: "Lima", tone: "brand" as const },
    { x: 40, y: 38, label: "MNO-660", tone: "accent" as const, moving: true },
    { x: 62, y: 70, label: "Ica", tone: "brand" as const },
    { x: 70, y: 80, label: "GHI-905", tone: "amber" as const, moving: true },
  ];
  const rutas = [{ from: { x: 30, y: 22 }, to: { x: 48, y: 55 } }, { from: { x: 48, y: 55 }, to: { x: 62, y: 70 } }];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Fletes activos" value={String(kpisAdmin.fletesActivos)} delta="+12% vs. mes ant." icon={<PackageSearch className="h-5 w-5" />} accent="brand" />
        <StatCard label="Fletes tomados" value={String(kpisAdmin.fletesTomados)} delta="+8% este mes" icon={<Truck className="h-5 w-5" />} accent="cyan" />
        <StatCard label="Empresas" value={String(kpisAdmin.empresas)} delta="+5 nuevas" icon={<Building2 className="h-5 w-5" />} accent="violet" />
        <StatCard label="Transportistas" value={String(kpisAdmin.transportistas)} delta="+3 activos" icon={<Users className="h-5 w-5" />} accent="accent" />
        <StatCard label="Comisiones (mes)" value={soles(kpisAdmin.comisiones)} delta="+7.3% MoM" icon={<Wallet className="h-5 w-5" />} accent="amber" />
        <StatCard label="Viajes en curso" value={String(kpisAdmin.viajesEnCurso)} delta="Tiempo real" deltaTone="gray" icon={<Activity className="h-5 w-5" />} accent="brand" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Actividad de fletes" subtitle="Volumen mensual publicado" action={<Badge tone="green" dot>En vivo</Badge>} />
          <div className="p-4"><ActivityArea data={actividadMensual} /></div>
        </Card>
        <Card>
          <CardHeader title="Fletes por tipo de carga" />
          <div className="p-4"><Donut data={fletesPorTipo} />
            <div className="mt-3 space-y-1.5">
              {fletesPorTipo.map((t, i) => (
                <div key={t.tipo} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-graphite-600"><span className="h-2.5 w-2.5 rounded-full" style={{ background: ["#1d40f5","#059669","#0891b2","#7c3aed"][i] }} />{t.tipo}</span>
                  <span className="font-medium text-graphite-800">{t.valor}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Mapa de operaciones" subtitle="Camiones en ruta y nodos logísticos" action={<Button size="sm" variant="secondary" href="/tracking">Abrir tracking</Button>} />
          <div className="p-4"><MapMock height={320} puntos={puntos} rutas={rutas} /></div>
        </Card>
        <Card>
          <CardHeader title="Alertas operativas" action={<Link href="/incidencias" className="text-xs font-medium text-brand-600 hover:underline">Ver todas</Link>} />
          <div className="divide-y divide-graphite-50">
            {incidencias.slice(0, 4).map((i) => (
              <Link key={i.id} href="/incidencias" className="flex items-start gap-3 px-5 py-3.5 hover:bg-graphite-50">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${i.prioridad === "alta" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>
                  <TriangleAlert className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-graphite-800">{i.tipo}</p>
                  <p className="truncate text-xs text-graphite-500">{i.fleteCodigo} · {i.reportadoPor}</p>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Últimos fletes publicados" action={<Button size="sm" variant="secondary" href="/marketplace">Ver bolsa</Button>} />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr><Th>Código</Th><Th>Empresa</Th><Th>Ruta</Th><Th>Carga</Th><Th>Precio</Th><Th>Estado</Th><Th></Th></tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {fletes.slice(0, 6).map((f) => (
              <tr key={f.id} className="hover:bg-graphite-50/60">
                <Td className="font-medium text-graphite-900">{f.codigo}</Td>
                <Td>{f.empresaNombre}</Td>
                <Td>{f.origen} → {f.destino}</Td>
                <Td>{f.tipoCarga}</Td>
                <Td className="font-semibold text-graphite-900">{soles(f.precio)}</Td>
                <Td><Badge tone={estadoFleteMap[f.estado].tone}>{estadoFleteMap[f.estado].label}</Badge></Td>
                <Td><Link href={`/fletes/${f.id}`} className="text-brand-600 hover:text-brand-700"><ArrowRight className="h-4 w-4" /></Link></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <QuickAccess />
    </div>
  );
}

/* ---------------- EMPRESA ---------------- */
function EmpresaDash() {
  const mios = fletes.filter((f) => f.empresaId === "e3");
  const activos = fletes.filter((f) => ["publicado", "tomado", "en_carga", "en_transito"].includes(f.estado));
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Fletes publicados" value="211" delta="+14 este mes" icon={<PackageSearch className="h-5 w-5" />} accent="brand" />
        <StatCard label="En curso" value="3" delta="2 en tránsito" deltaTone="gray" icon={<Route className="h-5 w-5" />} accent="cyan" />
        <StatCard label="Finalizados" value="187" delta="98% a tiempo" icon={<Truck className="h-5 w-5" />} accent="accent" />
        <StatCard label="Gasto logístico (mes)" value={soles(48600)} delta="-4% vs. mercado" icon={<Wallet className="h-5 w-5" />} accent="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Cargas en curso" subtitle="Seguimiento de tus operaciones activas" action={<Button size="sm" variant="secondary" href="/viajes">Ver viajes</Button>} />
          <div className="divide-y divide-graphite-50">
            {viajes.map((v) => (
              <div key={v.id} className="px-5 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-graphite-900">{v.fleteCodigo} · {v.origen} → {v.destino}</p>
                    <p className="text-xs text-graphite-500">{v.transportistaNombre} · {v.camion}</p>
                  </div>
                  <Badge tone={estadoFleteMap[v.estado].tone}>{estadoFleteMap[v.estado].label}</Badge>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={v.progreso} />
                  <span className="w-10 shrink-0 text-right text-xs font-medium text-graphite-500">{v.progreso}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Resumen de pagos" action={<Link href="/pagos" className="text-xs font-medium text-brand-600 hover:underline">Detalle</Link>} />
          <div className="space-y-4 p-5">
            <div className="rounded-xl bg-gradient-to-br from-brand-600 to-cyan-600 p-4 text-white">
              <p className="text-xs text-brand-100">Por liquidar este mes</p>
              <p className="mt-1 text-2xl font-bold">{soles(11700)}</p>
              <p className="mt-1 text-xs text-brand-100">3 operaciones pendientes</p>
            </div>
            <div className="flex items-center justify-between text-sm"><span className="text-graphite-500">Pagado</span><span className="font-semibold text-accent-600">{soles(36900)}</span></div>
            <div className="flex items-center justify-between text-sm"><span className="text-graphite-500">Comisión Rumbo (10%)</span><span className="font-medium text-graphite-800">{soles(4860)}</span></div>
            <Button variant="secondary" href="/pagos" className="w-full">Ver historial financiero</Button>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Mis fletes" subtitle="Activos, tomados, finalizados y cancelados" action={<Button size="sm" href="/fletes/nuevo"><Plus className="h-4 w-4" /> Publicar</Button>} />
        <Table>
          <thead className="border-b border-graphite-100 bg-graphite-50/50">
            <tr><Th>Código</Th><Th>Ruta</Th><Th>Carga</Th><Th>Precio</Th><Th>Transportista</Th><Th>Estado</Th><Th></Th></tr>
          </thead>
          <tbody className="divide-y divide-graphite-50">
            {mios.map((f) => (
              <tr key={f.id} className="hover:bg-graphite-50/60">
                <Td className="font-medium text-graphite-900">{f.codigo}</Td>
                <Td>{f.origen} → {f.destino}</Td>
                <Td>{f.tipoCarga}</Td>
                <Td className="font-semibold text-graphite-900">{soles(f.precio)}</Td>
                <Td>{f.transportistaNombre ?? <span className="text-graphite-400">—</span>}</Td>
                <Td><Badge tone={estadoFleteMap[f.estado].tone}>{estadoFleteMap[f.estado].label}</Badge></Td>
                <Td><Link href={`/fletes/${f.id}`} className="text-brand-600 hover:text-brand-700"><ArrowRight className="h-4 w-4" /></Link></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
      <QuickAccess />
    </div>
  );
}

/* ---------------- TRANSPORTISTA ---------------- */
function TransportistaDash() {
  const disponibles = fletes.filter((f) => f.estado === "publicado");
  const t = transportistas[0];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Fletes disponibles" value={String(disponibles.length)} delta="3 cerca tuyo" icon={<PackageSearch className="h-5 w-5" />} accent="brand" />
        <StatCard label="Viajes asignados" value="2" delta="1 en tránsito" deltaTone="gray" icon={<Route className="h-5 w-5" />} accent="cyan" />
        <StatCard label="Ganancias (mes)" value={soles(42300)} delta="+18% vs. mes ant." icon={<CircleDollarSign className="h-5 w-5" />} accent="accent" />
        <StatCard label="Calificación" value={t.rating.toFixed(1)} delta={`${t.viajesCompletados} viajes`} deltaTone="gray" icon={<Star className="h-5 w-5" />} accent="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Fletes disponibles cerca tuyo" subtitle="Tomá el primero antes que otro transportista" action={<Button size="sm" variant="secondary" href="/marketplace">Ver toda la bolsa</Button>} />
          <div className="divide-y divide-graphite-50">
            {disponibles.slice(0, 4).map((f) => (
              <div key={f.id} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-graphite-50/60">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-graphite-900">{f.origen} → {f.destino}</p>
                    {f.urgente && <Badge tone="red" dot>Urgente</Badge>}
                  </div>
                  <p className="text-xs text-graphite-500">{f.tipoCarga} · {f.pesoTon} t · {f.distanciaKm} km</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-base font-bold text-accent-600">{soles(f.precio)}</span>
                  <Button size="sm" href={`/fletes/${f.id}`}>Tomar</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Estado de documentación" action={<Link href="/documentos" className="text-xs font-medium text-brand-600 hover:underline">Gestionar</Link>} />
          <div className="space-y-3 p-5">
            {[
              { l: "SOAT flota", e: "aprobado" }, { l: "Revisión técnica", e: "vencido" },
              { l: "Licencias choferes", e: "aprobado" }, { l: "Póliza de carga", e: "pendiente" },
            ].map((d) => (
              <div key={d.l} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-graphite-700"><FileCheck className="h-4 w-4 text-graphite-400" />{d.l}</span>
                <Badge tone={d.e === "aprobado" ? "green" : d.e === "vencido" ? "red" : "amber"}>{d.e === "aprobado" ? "Vigente" : d.e === "vencido" ? "Vencido" : "Pendiente"}</Badge>
              </div>
            ))}
            <div className="mt-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">⚠ Revisión técnica del camión GHI-905 vencida. Regulariza para seguir operando.</div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Ganancias mensuales" subtitle="Ingresos netos por mes" />
          <div className="p-4"><ComisionesBar data={actividadMensual} /></div>
        </Card>
        <Card>
          <CardHeader title="Mi reputación" action={<Link href="/reputacion" className="text-xs font-medium text-brand-600 hover:underline">Ver perfil</Link>} />
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <Stars rating={t.rating} size={18} />
              <span className="text-sm text-graphite-500">{t.viajesCompletados} viajes</span>
            </div>
            {[{ l: "Puntualidad", v: t.puntualidad }, { l: "Cumplimiento", v: t.cumplimiento }].map((m) => (
              <div key={m.l}>
                <div className="mb-1 flex justify-between text-sm"><span className="text-graphite-600">{m.l}</span><span className="font-medium text-graphite-800">{m.v}%</span></div>
                <ProgressBar value={m.v} tone="accent" />
              </div>
            ))}
            <div className="flex items-center justify-between rounded-xl bg-accent-50 px-4 py-3 text-sm">
              <span className="flex items-center gap-2 font-medium text-accent-700"><TrendingUp className="h-4 w-4" /> Transportista Premium</span>
              <span className="text-accent-600">Top 5%</span>
            </div>
          </div>
        </Card>
      </div>
      <QuickAccess />
    </div>
  );
}

/* ---------------- Accesos rápidos ---------------- */
function QuickAccess() {
  const items = [
    { label: "Bolsa de fletes", href: "/marketplace", icon: PackageSearch },
    { label: "Tracking", href: "/tracking", icon: MapPin },
    { label: "Viajes", href: "/viajes", icon: Truck },
    { label: "Pagos", href: "/pagos", icon: Wallet },
    { label: "Reportes", href: "/reportes", icon: TrendingUp },
    { label: "Documentos", href: "/documentos", icon: FileCheck },
  ];
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-graphite-700">Accesos rápidos</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="group flex flex-col items-center gap-2 rounded-2xl border border-graphite-200/70 bg-white p-4 text-center shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><i.icon className="h-5 w-5" /></span>
            <span className="text-xs font-medium text-graphite-700">{i.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
