import { Card } from "@/shared/components/Card";
import { formatRupiah } from "@/shared/lib/formatCurrency";
import { FiTrendingUp, FiEdit3 } from "react-icons/fi";
import Link from "next/link";

interface PriceCardProps {
  pricePerGram: number;
}

export function PriceCard({ pricePerGram }: PriceCardProps) {
  return (
    <Card className="flex flex-col justify-between relative group">
      <Link href="/admin/emas" className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors p-2 rounded-lg hover:bg-slate-800">
        <FiEdit3 className="h-4 w-4" />
      </Link>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-[var(--shadow-clay-sm)]">
          <FiTrendingUp className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-bold text-slate-400">Harga Jual / gram</h3>
      </div>
      <div>
        <p className="text-2xl font-extrabold text-slate-100">
          {formatRupiah(pricePerGram)}
        </p>
        <p className="text-xs font-semibold text-emerald-400 mt-1">
          Update hari ini
        </p>
      </div>
    </Card>
  );
}
