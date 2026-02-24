"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Yan", pnl: 420 },
  { month: "Fev", pnl: -180 },
  { month: "Mar", pnl: 720 },
  { month: "Apr", pnl: 310 },
  { month: "May", pnl: 980 },
  { month: "Iyun", pnl: -240 },
];

export function MonthlyPnLChart() {
  return (
    <div className="h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="month"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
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
            formatter={(v: number) => [
              `$${v.toLocaleString("uz-UZ")}`,
              "Foyda / zarar",
            ]}
          />
          <Bar
            dataKey="pnl"
            radius={[999, 999, 999, 999]}
            fill="#38bdf8"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

