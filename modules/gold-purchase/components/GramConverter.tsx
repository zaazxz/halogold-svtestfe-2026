import { FiRefreshCw } from "react-icons/fi";

interface GramConverterProps {
  gram: number;
}

export function GramConverter({ gram }: GramConverterProps) {
  return (
    <div className="flex items-center gap-4 rounded-3xl bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-clay-active)] border border-white/10">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--background)] shadow-[var(--shadow-clay-sm)] border border-white/10">
        <FiRefreshCw className="h-5 w-5 text-amber-500" />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-400">Anda akan mendapatkan</p>
        <p className="text-xl font-extrabold text-slate-100">
          {gram > 0 ? gram.toFixed(4) : "0.0000"}{" "}
          <span className="text-sm font-bold text-slate-500">gram emas</span>
        </p>
      </div>
    </div>
  );
}
