"use client";

import { FiDollarSign } from "react-icons/fi";

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function AmountInput({ value, onChange }: AmountInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers
    const raw = e.target.value.replace(/\D/g, "");
    onChange(raw);
  };

  // Format display value with thousands separator
  const displayValue = value
    ? Number(value).toLocaleString("id-ID")
    : "";

  return (
    <div className="space-y-2">
      <label
        htmlFor="amount"
        className="block text-sm font-semibold text-slate-400 pl-2"
      >
        Nominal (Rupiah)
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
          Rp
        </span>
        <input
          id="amount"
          type="text"
          inputMode="numeric"
          placeholder="0"
          value={displayValue}
          onChange={handleChange}
          className="w-full rounded-2xl bg-[var(--background)] py-3.5 pl-12 pr-4 text-lg font-bold text-slate-100 placeholder-slate-500 shadow-[var(--shadow-clay-active)] outline-none transition-colors focus:ring-2 focus:ring-amber-400 border border-white/10"
        />
      </div>
    </div>
  );
}
