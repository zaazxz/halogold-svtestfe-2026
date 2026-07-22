"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { FiShoppingCart, FiLogOut } from "react-icons/fi";

import { useAppStore } from "@/shared/store/useAppStore";
import { fetchGoldPrice, fetchTransactions } from "@/shared/lib/dummyApi";
import { Button } from "@/shared/components/Button";
import { GoldBalanceCard } from "@/modules/dashboard/components/GoldBalanceCard";
import { PriceCard } from "@/modules/dashboard/components/PriceCard";
import { TransactionList } from "@/modules/dashboard/components/TransactionList";

export default function DashboardPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const goldBalance = useAppStore((s) => s.goldBalance);
  const transactions = useAppStore((s) => s.transactions);
  const setInitialData = useAppStore((s) => s.setInitialData);
  const logout = useAppStore((s) => s.logout);

  // Auth guard
  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  const goldPrice = useAppStore((s) => s.goldPrice);

  // Fetch initial data from API
  const { data: priceData } = useSWR("goldPrice", fetchGoldPrice);
  const { data: txData } = useSWR("transactions", fetchTransactions);

  // Push API data into Zustand (only on first load / when store is empty)
  useEffect(() => {
    if (txData && goldBalance === 0) {
      setInitialData(txData.goldBalance, txData.transactions, priceData?.pricePerGram);
    } else if (priceData && goldPrice === 0) {
      useAppStore.getState().setGoldPrice(priceData.pricePerGram);
    }
  }, [txData, priceData, goldBalance, goldPrice, setInitialData]);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 pb-8">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="flex items-center justify-between pb-6 pt-8">
          <div>
            <p className="text-sm font-semibold text-slate-400">Selamat datang,</p>
            <h1 className="text-2xl font-extrabold text-slate-100">{user.name}</h1>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl p-2.5 text-slate-400 shadow-[var(--shadow-clay-sm)] transition-colors hover:text-slate-100 bg-[var(--background)] border border-white/10 active:shadow-[var(--shadow-clay-active)] cursor-pointer"
            title="Keluar"
          >
            <FiLogOut className="h-5 w-5" />
          </button>
        </header>

        {/* Balance & Price cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <GoldBalanceCard balance={goldBalance} />
          <PriceCard pricePerGram={priceData?.pricePerGram ?? 0} />
        </div>

        {/* Buy/Sell Gold CTA */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button
            fullWidth
            onClick={() => router.push("/beli-emas")}
          >
            <FiShoppingCart className="h-4 w-4" />
            Beli Emas
          </Button>
          <Button
            fullWidth
            variant="secondary"
            onClick={() => router.push("/jual-emas")}
          >
            Jual Emas
          </Button>
        </div>

        {/* Recent Transactions */}
        <div className="mt-6">
          <TransactionList transactions={transactions} />
        </div>
      </div>
    </main>
  );
}
