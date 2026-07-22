"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiEdit3 } from "react-icons/fi";
import { toast } from "sonner";

import { useAppStore } from "@/shared/store/useAppStore";
import { postUpdatePrice } from "@/shared/lib/dummyApi";
import { Button } from "@/shared/components/Button";
import { formatRupiah } from "@/shared/lib/formatCurrency";

export default function AdminEmasPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const goldPrice = useAppStore((s) => s.goldPrice);
  const setGoldPrice = useAppStore((s) => s.setGoldPrice);

  const [inputPrice, setInputPrice] = useState(goldPrice.toString());
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  useEffect(() => {
    if (goldPrice && !inputPrice) {
      setInputPrice(goldPrice.toString());
    }
  }, [goldPrice, inputPrice]);

  if (!user) return null;

  const numericPrice = parseFloat(inputPrice) || 0;
  const isInvalid = numericPrice <= 0 || numericPrice === goldPrice;

  const handleUpdatePrice = async () => {
    if (isInvalid) return;
    setIsProcessing(true);
    try {
      const { newPrice } = await postUpdatePrice(numericPrice);
      setGoldPrice(newPrice);
      toast.success("Harga Emas Diperbarui", {
        description: `Harga emas baru adalah ${formatRupiah(newPrice)} per gram.`,
      });
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Gagal memperbarui harga");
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
          <h1 className="text-2xl font-extrabold text-slate-100">Admin: Harga Emas</h1>
        </header>

        {/* Current Price info */}
        <div className="mb-6 rounded-3xl bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-clay-active)] border border-white/10">
          <p className="text-sm font-semibold text-slate-400">Harga saat ini</p>
          <p className="text-xl font-extrabold text-slate-100 mt-1">
            {formatRupiah(goldPrice)} <span className="text-sm text-slate-400">/ gram</span>
          </p>
        </div>

        {/* Input */}
        <div className="space-y-2 mb-8">
          <label className="block text-sm font-semibold text-slate-400 pl-2">
            Update Harga Emas (Rp/gram)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
              Rp
            </span>
            <input
              type="number"
              placeholder="0"
              value={inputPrice}
              onChange={(e) => setInputPrice(e.target.value)}
              className="w-full rounded-2xl bg-[var(--background)] py-3.5 pl-12 pr-4 text-lg font-bold text-slate-100 placeholder-slate-500 shadow-[var(--shadow-clay-active)] outline-none transition-colors focus:ring-2 focus:ring-amber-400 border border-white/10"
            />
          </div>
          {numericPrice <= 0 && inputPrice !== "" && (
            <p className="text-xs font-semibold text-red-400 pl-2">Harga harus lebih dari 0</p>
          )}
        </div>

        {/* Action */}
        <Button
          fullWidth
          onClick={handleUpdatePrice}
          disabled={isInvalid}
          isLoading={isProcessing}
        >
          <FiEdit3 className="h-4 w-4" />
          Update Harga Emas
        </Button>
      </div>
    </main>
  );
}
