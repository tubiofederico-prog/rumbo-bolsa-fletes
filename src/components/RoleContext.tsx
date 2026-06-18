"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Role } from "@/lib/types";

interface RoleCtx {
  role: Role;
  setRole: (r: Role) => void;
}
const Ctx = createContext<RoleCtx>({ role: "admin", setRole: () => {} });

export const roleMeta: Record<Role, { label: string; nombre: string; org: string; color: string }> = {
  admin: { label: "Administrador", nombre: "Carla Méndez", org: "Plataforma Rumbo", color: "#1d40f5" },
  empresa: { label: "Empresa", nombre: "Lucía Ramírez", org: "Frutícola Pacífico S.A.", color: "#0891b2" },
  transportista: { label: "Transportista", nombre: "Víctor Rojas", org: "Transportes Huascarán", color: "#059669" },
};

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("admin");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("rumbo_role") as Role | null) : null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = (r: Role) => {
    setRoleState(r);
    if (typeof window !== "undefined") localStorage.setItem("rumbo_role", r);
  };

  return <Ctx.Provider value={{ role, setRole }}>{children}</Ctx.Provider>;
}

export const useRole = () => useContext(Ctx);
