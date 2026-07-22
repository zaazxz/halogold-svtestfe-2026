import { NextRequest, NextResponse } from "next/server";
import db from "@/shared/data/db.json";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { gramToSell, currentBalance } = body as { gramToSell: number; currentBalance: number };

  if (!gramToSell || gramToSell <= 0) {
    return NextResponse.json(
      { error: "Gram emas yang dijual harus lebih dari 0" },
      { status: 400 }
    );
  }

  if (gramToSell > currentBalance) {
    return NextResponse.json(
      { error: "Saldo emas tidak mencukupi" },
      { status: 400 }
    );
  }

  const pricePerGram = db.goldPrice.pricePerGram;
  const nominalRupiah = gramToSell * pricePerGram;

  const transaction = {
    id: `txn-${Date.now()}`,
    type: "sell" as const,
    amountRupiah: nominalRupiah,
    gram: parseFloat(gramToSell.toFixed(4)),
    createdAt: new Date().toISOString(),
  };

  const newBalance = (currentBalance || 0) - transaction.gram;

  return NextResponse.json({
    transaction,
    newBalance: parseFloat(newBalance.toFixed(4)),
  });
}
