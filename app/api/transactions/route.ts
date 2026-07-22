import { NextResponse } from "next/server";
import db from "@/shared/data/db.json";

export async function GET() {
  const transactions = db.transactions as any[];
  const goldBalance = transactions.reduce((acc, curr) => {
    if (curr.type === "buy") return acc + curr.gram;
    if (curr.type === "sell") return acc - curr.gram;
    return acc;
  }, 0);

  return NextResponse.json({
    transactions,
    goldBalance,
  });
}
