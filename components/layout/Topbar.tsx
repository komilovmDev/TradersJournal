"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/5 bg-gradient-to-r from-black/70 via-black/50 to-black/70 backdrop-blur-2xl px-4 py-3 md:px-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-sky-400">
          Savdo samaradorligini oshiring
        </p>
        <p className="text-sm text-slate-300 mt-1">
          Tahlil qiling, tizimlashtiring va intizomli treyding qiling.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          Yangi bitim
        </Button>
        <Avatar className="h-8 w-8 border border-white/10 shadow-md shadow-emerald-500/30">
          <AvatarImage src="" alt="Foydalanuvchi" />
          <AvatarFallback className="bg-slate-900 text-xs">TJ</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

