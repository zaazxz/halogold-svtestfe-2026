import { LoginForm } from "@/modules/auth/components/LoginForm";
import { FiShield } from "react-icons/fi";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4">
      {/* Logo / Brand */}
      <div className="mb-10 flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--background)] shadow-[var(--shadow-clay)] border-2 border-white/10 text-amber-500">
          <FiShield className="h-8 w-8" />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-100">
            Halo<span className="text-amber-500">Gold</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-400">
            Investasi emas digital, aman dan mudah
          </p>
        </div>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-sm rounded-3xl bg-[var(--background)] p-8 shadow-[var(--shadow-clay)] border-2 border-white/10">
        <h2 className="mb-6 text-xl font-bold text-slate-100">Masuk</h2>
        <LoginForm />
      </div>

      <p className="mt-10 text-xs font-semibold text-slate-500">
        © 2026 HaloGold — Technical Test
      </p>
    </main>
  );
}
