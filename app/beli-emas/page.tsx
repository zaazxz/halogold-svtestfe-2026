"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { FiArrowLeft } from "react-icons/fi";

import { useAppStore } from "@/shared/store/useAppStore";
import { fetchGoldPrice } from "@/shared/lib/dummyApi";
import { useGoldConversion } from "@/modules/gold-purchase/hooks/useGoldConversion";
import { Button } from "@/shared/components/Button";
import { Card } from "@/shared/components/Card";
import { AmountInput } from "@/modules/gold-purchase/components/AmountInput";
import { GramConverter } from "@/modules/gold-purchase/components/GramConverter";
import { QRISModal } from "@/modules/gold-purchase/components/QRISModal";
import { formatRupiah } from "@/shared/lib/formatCurrency";

export default function BeliEmasPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const [amount, setAmount] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  const { data: priceData } = useSWR("goldPrice", fetchGoldPrice);
  const pricePerGram = priceData?.pricePerGram ?? 0;

  const nominalRupiah = Number(amount) || 0;
  const gram = useGoldConversion(nominalRupiah, pricePerGram);

  const isValidAmount = nominalRupiah >= 10000; // minimum Rp 10.000

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 pb-8">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="mb-8 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="rounded-xl p-2.5 text-slate-400 shadow-[var(--shadow-clay-sm)] transition-colors hover:text-slate-100 bg-[var(--background)] border border-white/10 active:shadow-[var(--shadow-clay-active)] cursor-pointer"
          >
            <FiArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-slate-100">Beli Emas</h1>
        </header>

        {/* Price info */}
        <div className="mb-6 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
          <span className="text-sm text-zinc-400">Harga emas saat ini</span>
          <span className="text-sm font-semibold text-zinc-100">
            {formatRupiah(pricePerGram)}/g
          </span>
        </div>

        {/* Purchase form */}
        <Card className="space-y-5">
          <AmountInput value={amount} onChange={setAmount} />
          <GramConverter gram={gram} />

          {nominalRupiah > 0 && nominalRupiah < 10000 && (
            <p className="text-xs text-red-400">
              Minimal pembelian Rp 10.000
            </p>
          )}

          <Button
            fullWidth
            disabled={!isValidAmount}
            onClick={() => setIsModalOpen(true)}
          >
            Konfirmasi Pembelian
          </Button>
        </Card>
      </div>

      {/* QRIS Payment Modal */}
      <QRISModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nominalRupiah={nominalRupiah}
        gram={gram}
      />
    </main>
  );
}
