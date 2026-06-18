"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, Bell, ChevronDown, Check } from "lucide-react";
import { useRole, roleMeta } from "./RoleContext";
import { Avatar } from "./ui";
import { notificaciones } from "@/lib/data";
import type { Role } from "@/lib/types";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { role, setRole } = useRole();
  const meta = roleMeta[role];
  const router = useRouter();
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const noLeidas = notificaciones.filter((n) => !n.leida).length;

  const roles: Role[] = ["admin", "empresa", "transportista"];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-graphite-200/70 bg-white/80 px-4 backdrop-blur-md lg:px-6">
      <button onClick={onMenu} className="rounded-lg p-2 text-graphite-600 hover:bg-graphite-100 lg:hidden">
        <Menu className="h-5 w-5" />
      </button>

      {/* Buscador */}
      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite-400" />
        <input
          placeholder="Buscar fletes, empresas, transportistas, viajes…"
          className="w-full rounded-xl border border-graphite-200 bg-graphite-50 py-2 pl-10 pr-4 text-sm text-graphite-700 outline-none transition-all placeholder:text-graphite-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Switch de rol */}
        <div className="relative">
          <button
            onClick={() => { setRoleOpen((v) => !v); setNotifOpen(false); }}
            className="flex items-center gap-2 rounded-xl border border-graphite-200 bg-white px-3 py-2 text-sm font-medium text-graphite-700 hover:bg-graphite-50"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
            <span className="hidden sm:inline">{meta.label}</span>
            <ChevronDown className="h-4 w-4 text-graphite-400" />
          </button>
          {roleOpen && (
            <div className="absolute right-0 mt-2 w-56 animate-scale-in rounded-xl border border-graphite-100 bg-white p-1.5 shadow-premium">
              <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-graphite-400">Cambiar de perfil</p>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => { setRole(r); setRoleOpen(false); router.push("/dashboard"); }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-graphite-50"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: roleMeta[r].color }} />
                  <div className="flex-1">
                    <p className="font-medium text-graphite-800">{roleMeta[r].label}</p>
                    <p className="text-xs text-graphite-500">{roleMeta[r].org}</p>
                  </div>
                  {r === role && <Check className="h-4 w-4 text-brand-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notificaciones */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen((v) => !v); setRoleOpen(false); }}
            className="relative rounded-xl p-2 text-graphite-600 hover:bg-graphite-100"
          >
            <Bell className="h-5 w-5" />
            {noLeidas > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 animate-scale-in overflow-hidden rounded-xl border border-graphite-100 bg-white shadow-premium">
              <div className="flex items-center justify-between border-b border-graphite-100 px-4 py-3">
                <p className="text-sm font-semibold text-graphite-900">Notificaciones</p>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">{noLeidas} nuevas</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notificaciones.slice(0, 5).map((n) => (
                  <Link key={n.id} href="/notificaciones" onClick={() => setNotifOpen(false)} className="flex gap-3 border-b border-graphite-50 px-4 py-3 hover:bg-graphite-50">
                    {!n.leida && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
                    <div className={n.leida ? "pl-5" : ""}>
                      <p className="text-sm font-medium text-graphite-800">{n.titulo}</p>
                      <p className="text-xs text-graphite-500">{n.detalle}</p>
                      <p className="mt-0.5 text-[10px] text-graphite-400">{n.hace}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href="/notificaciones" onClick={() => setNotifOpen(false)} className="block px-4 py-3 text-center text-sm font-medium text-brand-600 hover:bg-graphite-50">
                Ver todas
              </Link>
            </div>
          )}
        </div>

        {/* Perfil */}
        <div className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 hover:bg-graphite-50">
          <Avatar name={meta.nombre} color={meta.color} size={34} />
          <div className="hidden text-left md:block">
            <p className="text-sm font-medium leading-tight text-graphite-800">{meta.nombre}</p>
            <p className="text-xs text-graphite-500">{meta.label}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
