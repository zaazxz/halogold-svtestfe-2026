import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "rounded-3xl bg-[var(--background)] p-6 shadow-[var(--shadow-clay)] border-2 border-white/10"
        ),
        className
      )}
    >
      {children}
    </div>
  );
}
