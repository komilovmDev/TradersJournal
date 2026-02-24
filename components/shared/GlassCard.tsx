 "use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  glowClassName?: string;
};

export function GlassCard({
  className,
  glowClassName,
  ...props
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-white/5/15 via-white/5/7 to-white/5/0",
        "backdrop-blur-2xl shadow-xl shadow-black/60",
        "before:pointer-events-none before:absolute before:inset-px before:rounded-[1.55rem]",
        "before:bg-gradient-to-br before:from-white/5/25 before:via-transparent before:to-white/5/0",
        glowClassName,
        className
      )}
      {...props}
    />
  );
}

