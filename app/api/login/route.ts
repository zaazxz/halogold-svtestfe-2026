import { NextRequest, NextResponse } from "next/server";
import db from "@/shared/data/db.json";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Check against dummy db
    if (email === db.user.email && password === db.user.password) {
      return NextResponse.json({
        user: {
          name: db.user.name,
          email: db.user.email,
        },
      });
    }

    return NextResponse.json(
      { error: "Email atau password salah" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
