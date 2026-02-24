"use client";

import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { name: "Breakout London", pnl: 4200, winRate: 61 },
  { name: "Reversal NY", pnl: 1800, winRate: 54 },
  { name: "Gold Trend", pnl: 3200, winRate: 59 },
];

export function StrategyPerformanceChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15,23,42,0.95)",
              borderRadius: 14,
              border: "1px solid rgba(148,163,184,0.4)",
              fontSize: 12,
            }}
            labelStyle={{ color: "#e2e8f0" }}
          />
          <Legend />
          <Bar
            yAxisId="left"
            dataKey="pnl"
            name="Sof foyda"
            fill="#22c55e"
            radius={[999, 999, 999, 999]}
          />
          <Bar
            yAxisId="right"
            dataKey="winRate"
            name="Yutuq foizi"
            fill="#38bdf8"
            radius={[999, 999, 999, 999]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

