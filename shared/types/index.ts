export interface User {
  name: string;
  email: string;
}

export interface Transaction {
  id: string;
  type: "buy" | "sell";
  amountRupiah: number;
  gram: number;
  createdAt: string; // ISO date string
}

export interface GoldPrice {
  pricePerGram: number;
  updatedAt: string; // ISO date string
}
