import type { GoldPrice, Transaction, User } from "@/shared/types";

const BASE_URL = "/api";

export async function fetchGoldPrice(): Promise<GoldPrice> {
  const res = await fetch(`${BASE_URL}/price`);
  if (!res.ok) throw new Error("Failed to fetch gold price");
  return res.json();
}

export async function fetchTransactions(): Promise<{
  transactions: Transaction[];
  goldBalance: number;
}> {
  const res = await fetch(`${BASE_URL}/transactions`);
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
}

export async function postBuyGold(nominalRupiah: number, currentBalance: number): Promise<{
  transaction: Transaction;
  newBalance: number;
}> {
  const res = await fetch(`${BASE_URL}/buy`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nominalRupiah, currentBalance }),
  });
  if (!res.ok) throw new Error("Failed to buy gold");
  return res.json();
}

export async function postSellGold(gramToSell: number, currentBalance: number): Promise<{
  transaction: Transaction;
  newBalance: number;
}> {
  const res = await fetch(`${BASE_URL}/sell`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ gramToSell, currentBalance }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to sell gold");
  }
  return res.json();
}

export async function postUpdatePrice(newPrice: number): Promise<{ success: boolean; newPrice: number }> {
  // Mock API update, client state will handle the actual change
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, newPrice });
    }, 500);
  });
}

export async function postLogin(email: string, password: string): Promise<{ user: User }> {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Login failed");
  }
  return res.json();
}
