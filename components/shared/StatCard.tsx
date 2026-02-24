"use client";

import { GlassCard } from "./GlassCard";
import { AnimatedCounter } from "./AnimatedCounter";

type StatCardProps = {
  label: string;
  value: number;
  suffix?: string;
  accent?: "blue" | "emerald" | "purple";
  subLabel?: string;
};

const accentClass: Record<NonNullable<StatCardProps["accent"]>, string> = {
  blue: "before:shadow-[0_0_40px_rgba(56,189,248,0.25)]",
  emerald: "before:shadow-[0_0_40px_rgba(16,185,129,0.25)]",
  purple: "before:shadow-[0_0_40px_rgba(147,51,234,0.25)]",
};

export function StatCard({
  label,
  value,
  suffix,
  accent = "blue",
  subLabel,
}: StatCardProps) {
  return (
    <GlassCard
      glowClassName={accentClass[accent]}
      className="p-4 md:p-5 flex flex-col gap-2"
    >
      <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <div className="flex items-baseline gap-1">
        <AnimatedCounter
          value={value}
          className="text-2xl md:text-3xl font-semibold text-slate-50"
        />
        {suffix && <span className="text-xs text-slate-400">{suffix}</span>}
      </div>
      {subLabel && (
        <p className="text-[11px] text-slate-500 leading-relaxed">
          {subLabel}
        </p>
      )}
    </GlassCard>
  );
}

