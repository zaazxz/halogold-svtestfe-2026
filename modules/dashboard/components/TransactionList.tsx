import type { Transaction } from "@/shared/types";
import { Card } from "@/shared/components/Card";
import { TransactionItem } from "./TransactionItem";
import { FiClock } from "react-icons/fi";

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="border-b border-white/10 px-6 py-4 bg-[var(--background)] shadow-[var(--shadow-clay-sm)]">
        <h3 className="text-sm font-extrabold text-slate-100">
          Riwayat Transaksi Terakhir
        </h3>
      </div>
      <div className="divide-y divide-white/5 p-2">
        {transactions.length > 0 ? (
          transactions.map((tx) => (
            <TransactionItem key={tx.id} transaction={tx} />
          ))
        ) : (
          <div className="px-6 py-8 text-center">
            <p className="text-sm font-semibold text-slate-500">
              Belum ada transaksi
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
