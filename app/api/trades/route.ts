import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  calculateTradeMetrics,
  tradeCalculationsSchema,
} from "@/lib/tradeCalculations";

async function getOrCreateDemoUser() {
  const email = "demo@tradersjournal.local";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Demo foydalanuvchi",
    },
  });
  return user;
}

export async function GET() {
  const user = await getOrCreateDemoUser();
  const trades = await prisma.trade.findMany({
    where: { userId: user.id },
    orderBy: { sana: "asc" },
  });

  return NextResponse.json(trades);
}

export async function POST(req: Request) {
  const user = await getOrCreateDemoUser();
  const body = await req.json();

  const {
    accountId,
    sana,
    instrument,
    tomon,
    lotHajmi,
    entryNarx,
    stopLoss,
    takeProfit,
    exitNarx,
    komissiya,
    swap,
    strategiyaNomi,
    timeframe,
    sessiya,
    savdoOldiHolat,
    savdoKeyinHolat,
    izoh,
  } = body;

  if (!accountId) {
    return NextResponse.json(
      { message: "Avval hisob tanlanishi kerak" },
      { status: 400 }
    );
  }

  const parsed = tradeCalculationsSchema.safeParse({
    tomon,
    lotHajmi: Number(lotHajmi),
    entryNarx: Number(entryNarx),
    stopLoss: stopLoss != null ? Number(stopLoss) : undefined,
    takeProfit: takeProfit != null ? Number(takeProfit) : undefined,
    exitNarx: exitNarx != null ? Number(exitNarx) : undefined,
    komissiya: komissiya != null ? Number(komissiya) : undefined,
    swap: swap != null ? Number(swap) : undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Ma‘lumotlar noto‘g‘ri", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const metrics = calculateTradeMetrics(parsed.data);

  const trade = await prisma.trade.create({
    data: {
      userId: user.id,
      accountId,
      sana: new Date(sana),
      instrument,
      tomon,
      lotHajmi: parsed.data.lotHajmi,
      entryNarx: parsed.data.entryNarx,
      stopLoss: parsed.data.stopLoss,
      takeProfit: parsed.data.takeProfit,
      exitNarx: parsed.data.exitNarx,
      komissiya: parsed.data.komissiya,
      swap: parsed.data.swap,
      riskMiqdori: metrics.riskAmount,
      mukofotMiqdori: metrics.rewardAmount,
      rrNisbat: metrics.rr,
      foydaZararUsd: metrics.pnlUsd,
      foydaZararFoiz: metrics.pnlPercent,
      yutdi: metrics.isWin,
      strategiyaNomi,
      timeframe,
      sessiya,
      savdoOldiHolat,
      savdoKeyinHolat,
      izoh,
    },
  });

  return NextResponse.json(trade, { status: 201 });
}

