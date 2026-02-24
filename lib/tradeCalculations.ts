import { z } from "zod";

export const tradeCalculationsSchema = z.object({
  tomon: z.enum(["BUY", "SELL"]),
  lotHajmi: z.number().positive(),
  entryNarx: z.number().positive(),
  stopLoss: z.number().positive().optional(),
  takeProfit: z.number().positive().optional(),
  exitNarx: z.number().positive().optional(),
  komissiya: z.number().optional(),
  swap: z.number().optional(),
});

export type TradeCalculationInput = z.infer<typeof tradeCalculationsSchema>;

export type TradeMetrics = {
  riskAmount: number;
  rewardAmount: number;
  rr: number;
  pnlUsd: number;
  pnlPercent: number;
  isWin: boolean | null;
};

export function calculateTradeMetrics(
  input: TradeCalculationInput
): TradeMetrics {
  const {
    tomon,
    lotHajmi,
    entryNarx,
    stopLoss,
    takeProfit,
    exitNarx,
    komissiya = 0,
    swap = 0,
  } = input;

  const sl = stopLoss ?? entryNarx;
  const tp = takeProfit ?? entryNarx;
  const ex = exitNarx ?? entryNarx;

  const riskPerUnit =
    tomon === "BUY" ? entryNarx - sl : sl - entryNarx;
  const rewardPerUnit =
    tomon === "BUY" ? tp - entryNarx : entryNarx - tp;
  const movePerUnit =
    tomon === "BUY" ? ex - entryNarx : entryNarx - ex;

  const riskAmount = Math.max(riskPerUnit * lotHajmi, 0);
  const rewardAmount = Math.max(rewardPerUnit * lotHajmi, 0);

  let pnlUsd = movePerUnit * lotHajmi - komissiya - swap;
  const rr = riskAmount > 0 ? rewardAmount / riskAmount : 0;
  const pnlPercent =
    riskAmount > 0 ? (pnlUsd / riskAmount) * 100 : 0;

  let isWin: boolean | null = null;
  if (exitNarx !== undefined) {
    isWin = pnlUsd > 0 ? true : pnlUsd < 0 ? false : null;
  }

  return {
    riskAmount,
    rewardAmount,
    rr,
    pnlUsd,
    pnlPercent,
    isWin,
  };
}

