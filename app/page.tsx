"use client";

import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/shared/StatCard";
import { GlassCard } from "@/components/shared/GlassCard";
import { FilterBar } from "@/components/shared/FilterBar";
import { EquityCurveChart } from "@/components/analytics/EquityCurveChart";
import { MonthlyPnLChart } from "@/components/analytics/MonthlyPnLChart";
import { StrategyPerformanceChart } from "@/components/analytics/StrategyPerformanceChart";
import { RiskRewardScatter } from "@/components/analytics/RiskRewardScatter";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSupabaseUser } from "@/hooks/useSupabaseUser";

type TradeRow = {
  id: string;
  user_id: string;
  pnl: number | null;
  rr_ratio: number | null;
  result: string | null;
};

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalTrades: 0,
    winRate: 0,
    avgRR: 0,
    netProfit: 0,
  });
  const { user } = useSupabaseUser();

  useEffect(() => {
    if (!user) {
      setStats({
        totalTrades: 0,
        winRate: 0,
        avgRR: 0,
        netProfit: 0,
      });
      return;
    }
    async function load() {
      const { data, error } = await supabase
        .from("trades")
        .select("id,user_id,pnl,rr_ratio,result")
        .eq("user_id", user.id);
      if (error || !data) return;
      const trades = data as TradeRow[];
      const totalTrades = trades.length;
      if (totalTrades === 0) {
        setStats({
          totalTrades: 0,
          winRate: 0,
          avgRR: 0,
          netProfit: 0,
        });
        return;
      }
      const wins = trades.filter((t) => t.result === "win").length;
      const winRate = (wins / totalTrades) * 100;
      const avgRR =
        trades.reduce((sum, t) => sum + Number(t.rr_ratio ?? 0), 0) /
        totalTrades;
      const netProfit = trades.reduce(
        (sum, t) => sum + Number(t.pnl ?? 0),
        0
      );
      setStats({
        totalTrades,
        winRate,
        avgRR,
        netProfit,
      });
    }
    void load();
  }, [user]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-50">
              Boshqaruv paneli
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Barcha hisoblaringiz bo‘yicha umumiy statistika va dinamik tahlil.
            </p>
          </div>
          <FilterBar />
        </div>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <StatCard
            label="Jami bitimlar"
            value={stats.totalTrades}
            suffix="ta"
            accent="blue"
          />
          <StatCard
            label="Yutuq foizi"
            value={stats.winRate}
            suffix="%"
            accent="emerald"
          />
          <StatCard
            label="O‘rtacha R:R"
            value={stats.avgRR}
            accent="purple"
          />
          <StatCard
            label="Sof foyda"
            value={stats.netProfit}
            suffix="$"
            accent="emerald"
            subLabel="Umumiy hisoblar kesimida"
          />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <GlassCard className="xl:col-span-2 p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-slate-100">
                  Equity curve
                </p>
                <p className="text-xs text-slate-400">
                  Hisoblar bo‘yicha kapital dinamikasi
                </p>
              </div>
            </div>
            <EquityCurveChart />
          </GlassCard>

          <GlassCard className="p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-slate-100">
                  Oylik natijalar
                </p>
                <p className="text-xs text-slate-400">
                  Har oy bo‘yicha foyda / zarar taqsimoti
                </p>
              </div>
            </div>
            <MonthlyPnLChart />
          </GlassCard>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <GlassCard className="p-4 md:p-5">
            <div className="mb-4">
              <p className="text-sm font-medium text-slate-100">
                Strategiya bo‘yicha natijalar
              </p>
              <p className="text-xs text-slate-400">
                Har bir strategiya kesimida sof foyda va yutuq foizi
              </p>
            </div>
            <StrategyPerformanceChart />
          </GlassCard>

          <GlassCard className="xl:col-span-2 p-4 md:p-5">
            <div className="mb-4">
              <p className="text-sm font-medium text-slate-100">
                Risk va mukofot nisbati
              </p>
              <p className="text-xs text-slate-400">
                Bitimlar bo‘yicha R:R va natija nuqtalari
              </p>
            </div>
            <RiskRewardScatter />
          </GlassCard>
        </section>
      </div>
    </AppShell>
  );
}

