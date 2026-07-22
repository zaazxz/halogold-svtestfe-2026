"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiDollarSign } from "react-icons/fi";
import { toast } from "sonner";

import { useAppStore } from "@/shared/store/useAppStore";
import { postSellGold } from "@/shared/lib/dummyApi";
import { Button } from "@/shared/components/Button";
import { formatRupiah } from "@/shared/lib/formatCurrency";

export default function JualEmasPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const goldPrice = useAppStore((s) => s.goldPrice);
  const currentBalance = useAppStore((s) => s.goldBalance);
  const applyTransaction = useAppStore((s) => s.applyTransaction);

  const [inputGram, setInputGram] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  if (!user) return null;

  const numericGram = parseFloat(inputGram) || 0;
  const nominalRupiah = numericGram * goldPrice;
  const isInvalid = numericGram <= 0 || numericGram > currentBalance;

  const handleSell = async () => {
    if (isInvalid) return;
    setIsProcessing(true);
    try {
      const { transaction, newBalance } = await postSellGold(numericGram, currentBalance);
      applyTransaction(transaction, newBalance);
      toast.success("Penjualan Berhasil", {
        description: `Anda telah menjual ${transaction.gram.toFixed(4)} gram emas seharga ${formatRupiah(transaction.amountRupiah)}.`,
      });
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Gagal menjual emas");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 pb-8">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="mb-8 flex items-center gap-4 pt-8">
          <button
            onClick={() => router.back()}
            className="rounded-xl p-2.5 text-slate-400 shadow-[var(--shadow-clay-sm)] transition-colors hover:text-slate-100 bg-[var(--background)] border border-white/10 active:shadow-[var(--shadow-clay-active)] cursor-pointer"
          >
            <FiArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-slate-100">Jual Emas</h1>
        </header>

        {/* Balance info */}
        <div className="mb-6 rounded-3xl bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-clay-active)] border border-white/10">
          <p className="text-sm font-semibold text-slate-400">Saldo saat ini</p>
          <p className="text-xl font-extrabold text-slate-100 mt-1">
            {currentBalance.toFixed(4)} <span className="text-sm text-slate-400">gram</span>
          </p>
        </div>

        {/* Input */}
        <div className="space-y-2 mb-6">
          <label className="block text-sm font-semibold text-slate-400 pl-2">
            Gram Emas yang Dijual
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.0001"
              placeholder="0.0000"
              value={inputGram}
              onChange={(e) => setInputGram(e.target.value)}
              className="w-full rounded-2xl bg-[var(--background)] py-3.5 px-4 text-lg font-bold text-slate-100 placeholder-slate-500 shadow-[var(--shadow-clay-active)] outline-none transition-colors focus:ring-2 focus:ring-amber-400 border border-white/10"
            />
          </div>
          {numericGram > currentBalance && (
            <p className="text-xs font-semibold text-red-400 pl-2">Saldo emas tidak mencukupi</p>
          )}
        </div>

        {/* Converter */}
        <div className="mb-8 flex items-center gap-4 rounded-3xl bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-clay-active)] border border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--background)] shadow-[var(--shadow-clay-sm)] border border-white/10">
            <FiDollarSign className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">Anda akan menerima</p>
            <p className="text-xl font-extrabold text-slate-100">
              {formatRupiah(nominalRupiah)}
            </p>
          </div>
        </div>

        {/* Action */}
        <Button
          fullWidth
          onClick={handleSell}
          disabled={isInvalid}
          isLoading={isProcessing}
        >
          Konfirmasi Jual
        </Button>
      </div>
    </main>
  );
}
