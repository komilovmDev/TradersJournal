import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/shared/GlassCard";

export default function SozlamalarPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-50">
            Sozlamalar
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Foydalanuvchi profili va jurnal afzalliklarini boshqaring.
          </p>
        </div>
        <GlassCard className="p-4 md:p-5">
          <p className="text-sm text-slate-200 mb-1">
            Umumiy sozlamalar
          </p>
          <p className="text-xs text-slate-500">
            Bu bo‘lim hozircha demo rejimida. Keyinroq bu yerda til,
            vaqt zonasi, valyuta va xavf parametrlari kabi chuqur
            sozlamalar paydo bo‘ladi.
          </p>
        </GlassCard>
      </div>
    </AppShell>
  );
}

