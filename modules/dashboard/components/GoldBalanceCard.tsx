import { Card } from "@/shared/components/Card";
import { FiStar } from "react-icons/fi";

interface GoldBalanceCardProps {
  balance: number;
}

export function GoldBalanceCard({ balance }: GoldBalanceCardProps) {
  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-[var(--shadow-clay-sm)]">
          <FiStar className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-bold text-slate-400">Saldo Emas Anda</h3>
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-100">
            {balance.toFixed(4)}
          </span>
          <span className="text-sm font-bold text-slate-500">gram</span>
        </div>
      </div>
    </Card>
  );
}
