"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Icons from "lucide-react";
import { navForRole } from "@/lib/nav";
import { useRole, roleMeta } from "./RoleContext";

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as any)[name] ?? Icons.Circle;
  return <C className={className} />;
}

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { role } = useRole();
  const groups = navForRole(role);
  const meta = roleMeta[role];

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-graphite-950/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-graphite-900 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2.5 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 shadow-lg">
            <Icons.Truck className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">Rumbo</p>
            <p className="-mt-0.5 text-[10px] font-medium uppercase tracking-widest text-brand-300">Bolsa de fletes</p>
          </div>
        </div>

        {/* Rol activo */}
        <div className="mx-3 mb-2 rounded-xl bg-white/5 px-3 py-2.5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-graphite-400">Perfil activo</p>
          <p className="text-sm font-semibold text-white">{meta.label}</p>
          <p className="truncate text-xs text-graphite-400">{meta.org}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-3">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-graphite-500">{g.title}</p>
              <div className="space-y-0.5">
                {g.items.map((item) => {
                  const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                        active ? "bg-brand-600 text-white shadow-sm" : "text-graphite-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${active ? "bg-white/20 text-white" : "bg-red-500/90 text-white"}`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/5 p-3">
          <Link href="/" onClick={onClose} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-graphite-400 hover:bg-white/5 hover:text-white">
            <Icons.LogOut className="h-[18px] w-[18px]" />
            Cerrar sesión
          </Link>
        </div>
      </aside>
    </>
  );
}
