"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Truck, Building2, Users, ShieldCheck, Zap, MapPin, Star, Wallet,
  ArrowRight, CheckCircle2, PackageSearch, TrendingUp,
} from "lucide-react";
import { useRole } from "@/components/RoleContext";
import type { Role } from "@/lib/types";

const beneficios = [
  { icon: PackageSearch, title: "Bolsa de fletes en tiempo real", desc: "Publica una carga y ponla frente a cientos de transportistas validados en segundos." },
  { icon: Zap, title: "Asignación inmediata", desc: "El primer transportista habilitado que acepta se queda el viaje. Sin llamadas, sin planillas." },
  { icon: MapPin, title: "Tracking de punta a punta", desc: "Sigue cada camión en ruta con estados operativos y alertas automáticas." },
  { icon: ShieldCheck, title: "Formalización y documentación", desc: "SOAT, revisión técnica, licencias y pólizas verificadas antes de operar." },
  { icon: Star, title: "Reputación y confianza", desc: "Score por puntualidad, cumplimiento e incidencias. Trabaja con los mejores." },
  { icon: Wallet, title: "Pagos seguros", desc: "Comisiones transparentes y garantía de cobro para el transportista." },
];

const roleCards: { role: Role; icon: any; title: string; desc: string; color: string; cta: string }[] = [
  { role: "empresa", icon: Building2, title: "Soy Empresa", desc: "Genero carga y necesito transporte confiable.", color: "from-cyan-500 to-brand-600", cta: "Publicar fletes" },
  { role: "transportista", icon: Truck, title: "Soy Transportista", desc: "Tengo flota y quiero más viajes rentables.", color: "from-accent-500 to-cyan-600", cta: "Tomar fletes" },
  { role: "admin", icon: Users, title: "Soy Administrador", desc: "Opero y superviso toda la plataforma.", color: "from-brand-600 to-violet-600", cta: "Panel de control" },
];

export default function Landing() {
  const { setRole } = useRole();
  const router = useRouter();
  const enter = (r: Role) => { setRole(r); router.push("/dashboard"); };

  return (
    <div className="min-h-screen bg-graphite-950 text-white">
      {/* Glow background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-accent-500/10 blur-[120px]" />
      </div>

      <div className="relative">
        {/* Nav */}
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">Rumbo</p>
              <p className="-mt-1 text-[10px] font-medium uppercase tracking-widest text-brand-300">Bolsa de fletes</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-graphite-300 md:flex">
            <a href="#beneficios" className="hover:text-white">Beneficios</a>
            <a href="#como" className="hover:text-white">Cómo funciona</a>
            <a href="#acceso" className="hover:text-white">Acceso</a>
          </nav>
          <button onClick={() => enter("admin")} className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/20">
            Ingresar
          </button>
        </header>

        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 pb-12 pt-12 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Pensado para el agro · Listo para todo rubro
              </div>
              <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                El <span className="bg-gradient-to-r from-brand-300 to-cyan-300 bg-clip-text text-transparent">Uber de los camiones</span> para la agroindustria
              </h1>
              <p className="mt-5 max-w-lg text-lg text-graphite-300">
                Reemplaza el WhatsApp, las planillas y la coordinación manual. Publica fletes, asigna transportistas validados al instante y rastrea cada carga hasta destino.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button onClick={() => enter("empresa")} className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-brand-600/30 transition-all hover:bg-brand-500">
                  Comenzar ahora <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <a href="#acceso" className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5">
                  Elegir perfil
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-graphite-400">
                {["+140 empresas", "+87 transportistas", "S/ 184k en comisiones / mes"].map((s) => (
                  <span key={s} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent-400" />{s}</span>
                ))}
              </div>
            </div>

            {/* Mock dashboard preview */}
            <div className="relative animate-slide-in">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
                <div className="rounded-xl bg-graphite-900 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold">Bolsa de fletes</p>
                    <span className="rounded-full bg-accent-500/20 px-2 py-0.5 text-xs text-accent-300">34 activos</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { o: "Virú → Callao", c: "Palta Hass", p: "S/ 4,800", u: true },
                      { o: "Ica → Lima", c: "Espárrago fresco", p: "S/ 2,200", u: false },
                      { o: "Chiclayo → Lima", c: "Arroz embolsado", p: "S/ 3,600", u: false },
                    ].map((f, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-3 py-2.5">
                        <div>
                          <p className="text-sm font-medium">{f.o}</p>
                          <p className="text-xs text-graphite-400">{f.c}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-accent-300">{f.p}</p>
                          {f.u && <span className="text-[10px] font-medium text-amber-300">● Urgente</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-graphite-900 px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-accent-400" />
                  <div>
                    <p className="text-xs text-graphite-400">Asignación promedio</p>
                    <p className="text-sm font-bold">en 3 min 42 s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section id="beneficios" className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold tracking-tight">Todo el ciclo del flete, en una plataforma</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-graphite-400">Desde la publicación de la carga hasta la liquidación del pago, con trazabilidad y reputación en cada paso.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {beneficios.map((b) => (
              <div key={b.title} className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-500/40 hover:bg-white/[0.07]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 text-brand-300">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-graphite-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como" className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-8 lg:p-12">
            <h2 className="text-center text-3xl font-bold tracking-tight">Cómo funciona</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-4">
              {[
                { n: "01", t: "La empresa publica", d: "Origen, destino, tipo de carga y precio ofrecido." },
                { n: "02", t: "Se difunde a la red", d: "Solo transportistas validados y habilitados reciben la alerta." },
                { n: "03", t: "El primero acepta", d: "Asignación automática al primer transportista que toma el flete." },
                { n: "04", t: "Tracking y pago", d: "Seguimiento en vivo, entrega conforme y liquidación segura." },
              ].map((s) => (
                <div key={s.n} className="relative">
                  <p className="text-4xl font-bold text-brand-500/40">{s.n}</p>
                  <h3 className="mt-2 text-base font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm text-graphite-400">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Acceso por rol */}
        <section id="acceso" className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold tracking-tight">Ingresa según tu perfil</h2>
          <p className="mt-3 text-center text-graphite-400">Selecciona cómo quieres operar en Rumbo (demo navegable).</p>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {roleCards.map((r) => (
              <button
                key={r.role}
                onClick={() => enter(r.role)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 text-left transition-all hover:-translate-y-1 hover:border-brand-500/50"
              >
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${r.color} shadow-lg`}>
                  <r.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-graphite-400">{r.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 group-hover:text-brand-200">
                  {r.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mx-auto max-w-7xl border-t border-white/10 px-6 py-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-graphite-500 sm:flex-row">
            <p>© 2026 Rumbo · Bolsa de Fletes Inteligente — Prototipo visual de demostración</p>
            <div className="flex gap-6">
              <Link href="/dashboard" className="hover:text-white">Plataforma</Link>
              <Link href="/roadmap" className="hover:text-white">Roadmap</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
