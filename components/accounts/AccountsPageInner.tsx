"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { useSupabaseUser } from "@/hooks/useSupabaseUser";

type Account = {
  id: string;
  user_id: string;
  name: string;
  broker: string | null;
  account_type: "demo" | "live";
  starting_balance: number | null;
  currency: string | null;
  leverage: number | null;
};

export function AccountsPageInner() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useSupabaseUser();
  const [form, setForm] = useState({
    name: "",
    broker: "",
    account_type: "live" as "demo" | "live",
    starting_balance: "",
    currency: "USD",
    leverage: "",
  });

  useEffect(() => {
    if (!user) {
      setAccounts([]);
      setLoading(false);
      return;
    }
    async function load() {
      setLoading(true);
      const { data, error } = await supabase
        .from("accounts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
      if (!error && data) {
        setAccounts(data as Account[]);
      }
      setLoading(false);
    }
    void load();
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    const { error } = await supabase.from("accounts").insert({
      user_id: user.id,
      name: form.name,
      broker: form.broker || null,
      account_type: form.account_type,
      starting_balance: form.starting_balance
        ? Number(form.starting_balance)
        : null,
      currency: form.currency,
      leverage: form.leverage ? Number(form.leverage) : null,
    });
    if (!error) {
      setForm({
        name: "",
        broker: "",
        account_type: "live",
        starting_balance: "",
        currency: "USD",
        leverage: "",
      });
      // qayta yuklash
      if (user) {
        const { data } = await supabase
          .from("accounts")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: true });
        setAccounts((data as Account[]) ?? []);
      }
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-50">Hisoblar</h1>
        <p className="text-sm text-slate-400 mt-1">
          Bir nechta demo va real hisoblaringizni boshqaring.
        </p>
      </div>

      {!authLoading && !user && (
        <GlassCard className="p-4 md:p-5">
          <p className="text-sm text-slate-100 mb-1">
            Hisoblar bilan ishlash uchun tizimga kiring
          </p>
          <p className="text-xs text-slate-500">
            Supabase autentifikatsiyasi asosida har bir foydalanuvchining
            hisoblari alohida saqlanadi.
          </p>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <GlassCard className="p-4 md:p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-medium text-slate-100">
                Mavjud hisoblar
              </p>
              <p className="text-xs text-slate-400">
                Barcha hisoblaringiz va ularning asosiy parametrlari.
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {loading ? (
              <p className="text-xs text-slate-500">
                Hisoblar yuklanmoqda...
              </p>
            ) : accounts.length === 0 ? (
              <p className="text-xs text-slate-500">
                Hozircha hisob yo‘q. Chap tomondan yangi hisob yarating.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {accounts.map((acc) => (
                  <li
                    key={acc.id}
                    className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5/5 px-3 py-2"
                  >
                    <div>
                      <p className="font-medium text-slate-100">
                        {acc.name}{" "}
                        <span className="ml-1 text-[10px] rounded-full border border-white/10 px-2 py-0.5 uppercase text-slate-300">
                          {acc.account_type === "live" ? "Real" : "Demo"}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Boshlang‘ich balans:{" "}
                        {Number(acc.starting_balance ?? 0).toLocaleString(
                          "uz-UZ"
                        )}{" "}
                        {acc.currency ?? "USD"}
                      </p>
                    </div>
                    {acc.leverage && (
                      <p className="text-[11px] text-slate-400">
                        Leverage: x{acc.leverage}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </GlassCard>

        <GlassCard className="p-4 md:p-5">
          <p className="text-sm font-medium text-slate-100 mb-2">
            Yangi hisob yaratish
          </p>
          <p className="text-xs text-slate-400 mb-3">
            Har bir broker yoki strategiya uchun alohida hisob oching.
          </p>
          <form className="space-y-3 text-xs" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <p className="text-[11px] text-slate-300">Hisob nomi</p>
              <Input
                value={form.nomi}
                onChange={(e) =>
                  setForm((f) => ({ ...f, nomi: e.target.value }))
                }
                placeholder="Masalan: Binance Futures USD-M"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">Turi</p>
                <Select
                  value={form.turi}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, turi: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Turi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="REAL">Real</SelectItem>
                    <SelectItem value="DEMO">Demo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">
                  Boshlang‘ich balans
                </p>
                <Input
                  type="number"
                  value={form.boshlangichBalans}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      boshlangichBalans: e.target.value,
                    }))
                  }
                  placeholder="1000"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">Valyuta</p>
                <Input
                  value={form.valyuta}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, valyuta: e.target.value }))
                  }
                  placeholder="USD"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">Leverage</p>
                <Input
                  type="number"
                  value={form.leverage}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, leverage: e.target.value }))
                  }
                  placeholder="100"
                />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-slate-300">Izoh</p>
              <Textarea
                rows={2}
                value={form.izoh}
                onChange={(e) =>
                  setForm((f) => ({ ...f, izoh: e.target.value }))
                }
                placeholder="Broker, platforma, maqsad va h.k."
              />
            </div>
            <Button type="submit" className="w-full mt-2" size="sm">
              Hisobni saqlash
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

