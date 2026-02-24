"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BarChart3, Layers, ScrollText, Settings } from "lucide-react";

const navItems = [
  { href: "/", label: "Boshqaruv paneli", icon: BarChart3 },
  { href: "/bitimlar", label: "Bitimlar", icon: ScrollText },
  { href: "/hisoblar", label: "Hisoblar", icon: Layers },
  { href: "/sozlamalar", label: "Sozlamalar", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-white/5 bg-gradient-to-b from-white/5/10 via-white/5/5 to-white/5/0 backdrop-blur-2xl">
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-3xl bg-gradient-to-tr from-sky-500 to-emerald-400 shadow-lg shadow-emerald-500/40" />
          <div>
            <p className="text-sm font-semibold tracking-wide">TradersJournal</p>
            <p className="text-[11px] text-slate-400">
              Professional savdo jurnali
            </p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-medium transition-all",
                "border border-transparent bg-white/5/0 hover:bg-white/5/5 hover:border-white/5/10 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.3)]",
                active &&
                  "border-sky-500/40 bg-white/5/10 shadow-[0_0_0_1px_rgba(56,189,248,0.5)]"
              )}
            >
              <Icon className="h-4 w-4 text-sky-400" />
              <span className="text-slate-100">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-4 pb-4 text-[11px] text-slate-500">
        Investorlar uchun tayyor fintech jurnal
      </div>
    </aside>
  );
}

