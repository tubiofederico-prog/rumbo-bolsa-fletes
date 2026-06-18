"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const COLORS = ["#1d40f5", "#059669", "#0891b2", "#7c3aed", "#ca8a04", "#dc2626"];

const tooltipStyle = {
  contentStyle: {
    borderRadius: 12, border: "1px solid #e5e7eb", boxShadow: "0 8px 24px -8px rgba(15,20,29,.18)",
    fontSize: 12, padding: "8px 12px",
  },
  labelStyle: { fontWeight: 600, color: "#0f141d", marginBottom: 4 },
};

export function ActivityArea({ data }: { data: { mes: string; fletes: number; comisiones: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="gFletes" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d40f5" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#1d40f5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
        <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey="fletes" stroke="#1d40f5" strokeWidth={2.5} fill="url(#gFletes)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ComisionesBar({ data }: { data: { mes: string; comisiones: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
        <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
        <Tooltip {...tooltipStyle} formatter={(v: number) => [`S/ ${v.toLocaleString("es-PE")}`, "Comisiones"]} />
        <Bar dataKey="comisiones" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={36} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function Donut({ data }: { data: { tipo: string; valor: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="valor" nameKey="tipo" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip {...tooltipStyle} formatter={(v: number, n) => [`${v}%`, n]} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function HBar({ data }: { data: { zona: string; valor: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="zona" tick={{ fontSize: 12, fill: "#62718c" }} axisLine={false} tickLine={false} width={88} />
        <Tooltip {...tooltipStyle} cursor={{ fill: "#f6f7f9" }} />
        <Bar dataKey="valor" fill="#0891b2" radius={[0, 6, 6, 0]} maxBarSize={22} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export const chartColors = COLORS;
