"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  value: number;
  className?: string;
  decimals?: number;
};

export function AnimatedCounter({ value, className, decimals = 2 }: Props) {
  const [display, setDisplay] = useState(0);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 20, mass: 0.5 });

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        setDisplay(v);
      }),
    [spring]
  );

  return (
    <motion.span className={className}>
      {display.toLocaleString("uz-UZ", {
        maximumFractionDigits: decimals,
        minimumFractionDigits: decimals,
      })}
    </motion.span>
  );
}

