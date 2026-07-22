import type { Transaction } from "@/shared/types";
import { formatRupiah } from "@/shared/lib/formatCurrency";
import { formatDate } from "@/shared/lib/formatDate";
import { FiArrowDownCircle, FiArrowDownLeft } from "react-icons/fi";

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const isBuy = transaction.type === "buy";

  return (
    <div className="flex items-center justify-between rounded-2xl bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-clay-active)] border border-white/10 my-2">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-[var(--shadow-clay-sm)] ${isBuy ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
            }`}
        >
          {isBuy ? <FiArrowDownLeft className="h-5 w-5" /> : <FiArrowDownLeft className="h-5 w-5 rotate-180" />}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-100">
            {isBuy ? "Pembelian Emas" : "Penjualan Emas"}
          </p>
          <p className="text-xs font-semibold text-slate-500">
            {formatDate(transaction.createdAt)}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p
          className={`text-sm font-bold ${isBuy ? "text-emerald-400" : "text-red-400"
            }`}
        >
          {isBuy ? "+" : "-"}
          {transaction.gram.toFixed(4)} gr
        </p>
        <p className="text-xs font-semibold text-slate-400 mt-0.5">
          {formatRupiah(transaction.amountRupiah)}
        </p>
      </div>
    </div>
  );
}
