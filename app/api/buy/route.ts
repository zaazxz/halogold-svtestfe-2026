import { NextRequest, NextResponse } from "next/server";
import db from "@/shared/data/db.json";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { nominalRupiah, currentBalance } = body as { nominalRupiah: number; currentBalance: number };

  if (!nominalRupiah || nominalRupiah <= 0) {
    return NextResponse.json(
      { error: "nominalRupiah must be a positive number" },
      { status: 400 }
    );
  }

  const pricePerGram = db.goldPrice.pricePerGram;
  const gram = nominalRupiah / pricePerGram;

  const transaction = {
    id: `txn-${Date.now()}`,
    type: "buy" as const,
    amountRupiah: nominalRupiah,
    gram: parseFloat(gram.toFixed(4)),
    createdAt: new Date().toISOString(),
  };

  const newBalance = (currentBalance || 0) + transaction.gram;

  return NextResponse.json({
    transaction,
    newBalance: parseFloat(newBalance.toFixed(4)),
  });
}
