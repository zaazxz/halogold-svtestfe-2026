"use client";

import { useState, useEffect, useCallback } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { formatRupiah } from "@/shared/lib/formatCurrency";
import { useAppStore } from "@/shared/store/useAppStore";
import { postBuyGold } from "@/shared/lib/dummyApi";

interface QRISModalProps {
  isOpen: boolean;
  onClose: () => void;
  nominalRupiah: number;
  gram: number;
}

const COUNTDOWN_SECONDS = 300; // 5 minutes

export function QRISModal({
  isOpen,
  onClose,
  nominalRupiah,
  gram,
}: QRISModalProps) {
  const router = useRouter();
  const applyTransaction = useAppStore((s) => s.applyTransaction);
  const currentBalance = useAppStore((s) => s.goldBalance);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [isProcessing, setIsProcessing] = useState(false);

  // Reset countdown when modal opens
  useEffect(() => {
    if (isOpen) {
      setCountdown(COUNTDOWN_SECONDS);
    }
  }, [isOpen]);

  // Countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen && countdown > 0) {
      timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, countdown]);

  const formatCountdown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSimulatePayment = useCallback(async () => {
    setIsProcessing(true);
    try {
      const { transaction, newBalance } = await postBuyGold(nominalRupiah, currentBalance);
      applyTransaction(transaction, newBalance);
      toast.success("Pembayaran Berhasil", {
        description: `Kamu telah berhasil membeli ${transaction.gram.toFixed(4)} gram emas.`,
      });
      onClose();
      router.push("/dashboard");
    } catch {
      toast.error("Transaksi gagal, silakan coba lagi");
    } finally {
      setIsProcessing(false);
    }
  }, [nominalRupiah, applyTransaction, currentBalance, onClose, router]);

  // Dummy QR content
  const qrContent = JSON.stringify({
    merchant: "HaloGold",
    amount: nominalRupiah,
    gram: gram.toFixed(4),
    ref: `HG-${Date.now()}`,
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pembayaran QRIS">
      <div className="flex flex-col items-center gap-6">
        {/* Amount */}
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-400">Total Pembayaran</p>
          <p className="text-3xl font-extrabold text-slate-100 mt-1">
            {formatRupiah(nominalRupiah)}
          </p>
          <p className="text-sm font-bold text-amber-500 mt-1">
            ≈ {gram.toFixed(4)} gram emas
          </p>
        </div>

        {/* QR Code */}
        <div className="rounded-3xl bg-[var(--background)] p-5 shadow-[var(--shadow-clay-active)] border border-white/10">
          <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-clay-sm)]">
            <QRCodeSVG
              value={qrContent}
              size={200}
              level="M"
              includeMargin={true}
              bgColor="#ffffff"
            />
          </div>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="text-slate-400">Berlaku dalam</span>
          <span
            className={`font-mono px-3 py-1 rounded-xl shadow-[var(--shadow-clay-sm)] border border-white/10 ${
              countdown <= 60 ? "text-red-400 bg-red-500/10" : "text-amber-400 bg-amber-500/10"
            }`}
          >
            {formatCountdown(countdown)}
          </span>
        </div>

        {/* Simulate Payment Button */}
        <Button
          fullWidth
          onClick={handleSimulatePayment}
          isLoading={isProcessing}
          disabled={countdown <= 0}
          variant="primary"
          className="mt-2"
        >
          Simulasikan Pembayaran Berhasil
        </Button>

        <p className="text-center text-xs font-medium text-slate-500">
          Tombol di atas hanya simulasi - bukan pembayaran asli
        </p>
      </div>
    </Modal>
  );
}
