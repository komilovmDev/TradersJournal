import { GlassCard } from "./GlassCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function FilterBar() {
  return (
    <GlassCard className="p-3 md:p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-200">
          Filtr va davr oralig‘i
        </p>
        <p className="text-[11px] text-slate-500">
          Hisob, strategiya va sana bo‘yicha natijalarni nozik filtrlash.
        </p>
      </div>
      <div className="flex flex-1 flex-wrap gap-2 justify-end">
        <Input
          placeholder="Sana oralig‘i: 2025-01-01 – 2025-01-31"
          className="max-w-xs text-[11px]"
        />
        <Select>
          <SelectTrigger className="w-32 text-[11px]">
            <SelectValue placeholder="Barcha hisoblar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha hisoblar</SelectItem>
            <SelectItem value="real">Real</SelectItem>
            <SelectItem value="demo">Demo</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-40 text-[11px]">
            <SelectValue placeholder="Barcha strategiyalar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha strategiyalar</SelectItem>
            <SelectItem value="breakout">Breakout</SelectItem>
            <SelectItem value="reversal">Reversal</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </GlassCard>
  );
}

