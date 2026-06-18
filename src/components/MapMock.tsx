"use client";

import { ReactNode } from "react";
import { Truck, MapPin, Navigation } from "lucide-react";

interface Punto { x: number; y: number; label: string; tone?: "brand" | "accent" | "amber"; moving?: boolean }

export function MapMock({
  height = 420, puntos = [], rutas = [], children,
}: {
  height?: number;
  puntos?: Punto[];
  rutas?: { from: { x: number; y: number }; to: { x: number; y: number } }[];
  children?: ReactNode;
}) {
  const tones = { brand: "#3361ff", accent: "#10b981", amber: "#f59e0b" };
  return (
    <div className="map-grid relative w-full overflow-hidden rounded-2xl" style={{ height }}>
      {/* "ciudades" decorativas */}
      <svg className="absolute inset-0 h-full w-full">
        {rutas.map((r, i) => (
          <line key={i} x1={`${r.from.x}%`} y1={`${r.from.y}%`} x2={`${r.to.x}%`} y2={`${r.to.y}%`}
            stroke="#3361ff" strokeWidth={2} strokeDasharray="6 6" opacity={0.5} />
        ))}
      </svg>

      {puntos.map((p, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <div className="relative flex flex-col items-center">
            {p.moving && <span className="absolute h-8 w-8 rounded-full animate-pulse-ring" style={{ background: tones[p.tone || "brand"], opacity: 0.4 }} />}
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full text-white shadow-lg" style={{ background: tones[p.tone || "brand"] }}>
              {p.moving ? <Truck className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
            </div>
            <span className="mt-1 whitespace-nowrap rounded-md bg-graphite-900/80 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">{p.label}</span>
          </div>
        </div>
      ))}

      {/* brújula deco */}
      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/70 backdrop-blur">
        <Navigation className="h-4 w-4" />
      </div>
      <div className="absolute bottom-3 left-4 text-[10px] font-medium uppercase tracking-widest text-white/40">
        Rumbo · Mapa operativo (vista simulada)
      </div>
      {children}
    </div>
  );
}
