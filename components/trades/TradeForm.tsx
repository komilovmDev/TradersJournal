"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/shared/GlassCard";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  calculateTradeMetrics,
  tradeCalculationsSchema,
} from "@/lib/tradeCalculations";
import { supabase } from "@/lib/supabase";
import { useSupabaseUser } from "@/hooks/useSupabaseUser";

const tradeSchema = tradeCalculationsSchema.extend({
  accountId: z.string().min(1, "Hisob tanlanishi shart"),
  sana: z.string(),
  instrument: z.string().min(2, "Instrument nomi juda qisqa"),
  strategiyaNomi: z.string().optional(),
  timeframe: z.string().optional(),
  sessiya: z.enum(["OSIYO", "LONDON", "NYUYORK"]).optional(),
  savdoOldiHolat: z.string().optional(),
  savdoKeyinHolat: z.string().optional(),
  izoh: z.string().optional(),
});

type TradeFormValues = z.infer<typeof tradeSchema>;

export function TradeForm() {
  const [preview, setPreview] = useState<
    ReturnType<typeof calculateTradeMetrics> | null
  >(null);
  const [accounts, setAccounts] = useState<
    { id: string; name: string; account_type: "demo" | "live" }[]
  >([]);
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const { user, loading: authLoading } = useSupabaseUser();

  const form = useForm<TradeFormValues>({
    resolver: zodResolver(tradeSchema),
    defaultValues: {
      accountId: "",
      tomon: "BUY",
      sessiya: "LONDON",
    },
  });

  useEffect(() => {
    if (!user) {
      setAccounts([]);
      setLoadingAccounts(false);
      return;
    }
    async function loadAccounts() {
      setLoadingAccounts(true);
      const { data, error } = await supabase
        .from("accounts")
        .select("id,name,account_type")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
      if (!error && data) {
        setAccounts(
          data as { id: string; name: string; account_type: "demo" | "live" }[]
        );
        if (data.length > 0 && !form.getValues("accountId")) {
          form.setValue("accountId", data[0].id);
        }
      }
      setLoadingAccounts(false);
    }
    void loadAccounts();
  }, [form, user]);

  async function onSubmit(values: TradeFormValues) {
    if (!user) return;
    const metrics = calculateTradeMetrics({
      tomon: values.tomon,
      lotHajmi: values.lotHajmi,
      entryNarx: values.entryNarx,
      stopLoss: values.stopLoss,
      takeProfit: values.takeProfit,
      exitNarx: values.exitNarx,
      komissiya: values.komissiya,
      swap: values.swap,
    });

    const result =
      metrics.isWin === null
        ? "break-even"
        : metrics.isWin
        ? "win"
        : "loss";

    await supabase.from("trades").insert({
      user_id: user.id,
      account_id: values.accountId,
      trade_date: values.sana,
      symbol: values.instrument,
      trade_type: values.tomon === "BUY" ? "buy" : "sell",
      lot_size: values.lotHajmi,
      entry_price: values.entryNarx,
      stop_loss: values.stopLoss,
      take_profit: values.takeProfit,
      exit_price: values.exitNarx,
      commission: values.komissiya ?? 0,
      swap: values.swap ?? 0,
      pnl: metrics.pnlUsd,
      rr_ratio: metrics.rr,
      result,
      strategy: values.strategiyaNomi,
      timeframe: values.timeframe,
      session: values.sessiya,
      emotion_before: values.savdoOldiHolat,
      emotion_after: values.savdoKeyinHolat,
      mistake: false,
      notes: values.izoh,
      screenshot_url: null,
    });

    setPreview(metrics);
    // Formni tozalamaymiz, lekin istasangiz shu yerda reset qilish mumkin
  }

  return (
    <GlassCard className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">
            Bitim qo‘shish
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Har bir bitimni batafsil va tizimli yozib boring.
          </p>
        </div>
      </div>

      {!authLoading && !user && (
        <p className="text-xs text-slate-400 mb-3">
          Bitimlarni saqlash uchun avval Supabase orqali tizimga kiring.
        </p>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Asosiy parametrlar
            </p>

            <FormField
              control={form.control}
              name="accountId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hisob</FormLabel>
                  <Select
                    disabled={loadingAccounts || accounts.length === 0}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            loadingAccounts
                              ? "Hisoblar yuklanmoqda..."
                              : "Avval hisob yarating"
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {accounts.map((acc) => (
                        <SelectItem key={acc.id} value={acc.id}>
                          {acc.nomi}{" "}
                          {acc.turi === "REAL" ? "(Real)" : "(Demo)"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="sana"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sana</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="instrument"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Instrument</FormLabel>
                  <FormControl>
                    <Input placeholder="Masalan: BTCUSDT" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="tomon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bitim turi</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="BUY">Buy</SelectItem>
                        <SelectItem value="SELL">Sell</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lotHajmi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lot hajmi</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="entryNarx"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Entry narx</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.0001"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="exitNarx"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exit narx</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.0001"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="stopLoss"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stop Loss</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.0001"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="takeProfit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Take Profit</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.0001"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Kontekst va strategiya
            </p>

            <FormField
              control={form.control}
              name="strategiyaNomi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Strategiya nomi</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masalan: Breakout London Session"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="timeframe"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Timeframe</FormLabel>
                    <FormControl>
                      <Input placeholder="Masalan: M15, H1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sessiya"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sessiya</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="OSIYO">Osiyo</SelectItem>
                        <SelectItem value="LONDON">London</SelectItem>
                        <SelectItem value="NYUYORK">Nyu-York</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="savdoOldiHolat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Savdodan oldingi holat</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder="Bozor strukturasini, likvidlik zonalarini va rejani qisqacha yozing."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="savdoKeyinHolat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Savdodan keyingi tahlil</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder="Natijani, psixologik holatingizni va xulosalarni yozing."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Risk va natijalar
            </p>

            <FormField
              control={form.control}
              name="komissiya"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Komissiya ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      {...field}
                      onChange={(e) =>
                        field.onChange(parseFloat(e.target.value))
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="swap"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Swap ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      {...field}
                      onChange={(e) =>
                        field.onChange(parseFloat(e.target.value))
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {preview && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-emerald-500/35 bg-emerald-500/5 p-3 text-xs text-slate-100 space-y-1.5"
              >
                <p className="flex justify-between">
                  <span>Risk miqdori:</span>
                  <span>${preview.riskAmount.toFixed(2)}</span>
                </p>
                <p className="flex justify-between">
                  <span>Mukofot miqdori:</span>
                  <span>${preview.rewardAmount.toFixed(2)}</span>
                </p>
                <p className="flex justify-between">
                  <span>R:R nisbati:</span>
                  <span>{preview.rr.toFixed(2)} R</span>
                </p>
                <p className="flex justify-between">
                  <span>Foyda / zarar ($):</span>
                  <span
                    className={
                      preview.pnlUsd >= 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }
                  >
                    ${preview.pnlUsd.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between">
                  <span>Foyda / zarar (%):</span>
                  <span
                    className={
                      preview.pnlPercent >= 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }
                  >
                    {preview.pnlPercent.toFixed(2)}%
                  </span>
                </p>
                <p className="flex justify-between">
                  <span>Status:</span>
                  <span>
                    {preview.isWin === null
                      ? "Noma'lum"
                      : preview.isWin
                      ? "Yutuq"
                      : "Yutqazish"}
                  </span>
                </p>
              </motion.div>
            )}

            <FormField
              control={form.control}
              name="izoh"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Izoh</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder="O‘zingizga kelajak uchun eslatma qoldiring."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full mt-2">
              Bitimni saqlash
            </Button>
          </div>
        </form>
      </Form>
    </GlassCard>
  );
}

