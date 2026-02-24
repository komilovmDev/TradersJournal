"use client";

import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { rr: 1.2, pnl: 80 },
  { rr: 2.5, pnl: 220 },
  { rr: 0.8, pnl: -60 },
  { rr: 3.1, pnl: 340 },
  { rr: 1.6, pnl: 120 },
];

export function RiskRewardScatter() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid
            stroke="#1e293b"
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            type="number"
            dataKey="rr"
            name="R:R"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="number"
            dataKey="pnl"
            name="Foyda / zarar"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ strokeDasharray: "3 3", stroke: "#1f2937" }}
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderRadius: 14,
              border: "1px solid rgba(148,163,184,0.4)",
              fontSize: 12,
            }}
            labelStyle={{ color: "#e2e8f0" }}
          />
          <Scatter data={data} fill="#38bdf8" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

