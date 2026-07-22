"use client";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { FiLoader } from "react-icons/fi";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  isLoading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = "primary",
  isLoading = false,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        clsx(
          "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--background)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:shadow-[var(--shadow-clay-active)]",
          {
            "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-[var(--shadow-clay-btn)] border border-amber-400 hover:from-amber-400 hover:to-amber-500 focus:ring-amber-500":
              variant === "primary",
            "bg-[var(--background)] text-[var(--foreground)] shadow-[var(--shadow-clay-btn)] border-2 border-white/10 hover:bg-slate-800 focus:ring-slate-500":
              variant === "secondary",
            "bg-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 focus:ring-slate-400":
              variant === "ghost",
            "w-full": fullWidth,
          }
        ),
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <FiLoader className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
