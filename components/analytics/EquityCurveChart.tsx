"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { date: "Yan", equity: 10000 },
  { date: "Fev", equity: 10420 },
  { date: "Mar", equity: 9890 },
  { date: "Apr", equity: 11240 },
  { date: "May", equity: 12890 },
  { date: "Iyun", equity: 12340 },
];

export function EquityCurveChart() {
  return (
    <div className="h-60 md:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => v.toLocaleString("uz-UZ")}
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
              "Kapital",
            ]}
          />
          <Area
            type="monotone"
            dataKey="equity"
            stroke="#38bdf8"
            strokeWidth={2}
            fill="url(#equityGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

