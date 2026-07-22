import { NextResponse } from "next/server";
import db from "@/shared/data/db.json";

export async function GET() {
  return NextResponse.json({
    pricePerGram: db.goldPrice.pricePerGram,
    updatedAt: db.goldPrice.updatedAt,
  });
}
