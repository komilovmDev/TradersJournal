import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Demo: bitta default foydalanuvchi bilan ishlaymiz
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
  const accounts = await prisma.account.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json(accounts);
}

export async function POST(req: Request) {
  const body = await req.json();
  const user = await getOrCreateDemoUser();

  const {
    nomi,
    turi,
    boshlangichBalans,
    valyuta,
    leverage,
    izoh,
  } = body;

  if (!nomi || !turi || !boshlangichBalans || !valyuta) {
    return NextResponse.json(
      { message: "Majburiy maydonlar to‘ldirilmagan" },
      { status: 400 }
    );
  }

  const account = await prisma.account.create({
    data: {
      userId: user.id,
      nomi,
      turi,
      boshlangichBalans,
      valyuta,
      leverage,
      izoh,
    },
  });

  return NextResponse.json(account, { status: 201 });
}

