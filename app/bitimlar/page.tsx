import { AppShell } from "@/components/layout/AppShell";
import { TradeForm } from "@/components/trades/TradeForm";

export default function BitimlarPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-50">
            Bitimlar
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Yangi bitimlar qo‘shing va tarixni tahlil qiling.
          </p>
        </div>
        <TradeForm />
      </div>
    </AppShell>
  );
}

