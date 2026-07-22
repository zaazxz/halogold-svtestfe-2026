"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";

import { loginSchema, type LoginFormValues } from "../schema";
import { useAppStore } from "@/shared/store/useAppStore";
import { Button } from "@/shared/components/Button";
import { postLogin } from "@/shared/lib/dummyApi";

export function LoginForm() {
  const router = useRouter();
  const login = useAppStore((s) => s.login);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const result = await postLogin(data.email, data.password);
      login(result.user.name, result.user.email);
      router.push("/dashboard");
    } catch (err: any) {
      setError("root", { message: err.message || "Gagal masuk" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-sm space-y-5"
      noValidate
    >
      {/* Email Field */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-slate-400 pl-2"
        >
          Email
        </label>
        <div className="relative">
          <FiMail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            className="w-full rounded-2xl bg-[var(--background)] py-3.5 pl-12 pr-4 text-sm font-medium text-slate-100 placeholder-slate-500 shadow-[var(--shadow-clay-active)] outline-none transition-colors focus:ring-2 focus:ring-amber-400 border border-white/10"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-xs font-semibold text-red-400 pl-2">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-slate-400 pl-2"
        >
          Password
        </label>
        <div className="relative">
          <FiLock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Minimal 6 karakter"
            className="w-full rounded-2xl bg-[var(--background)] py-3.5 pl-12 pr-4 text-sm font-medium text-slate-100 placeholder-slate-500 shadow-[var(--shadow-clay-active)] outline-none transition-colors focus:ring-2 focus:ring-amber-400 border border-white/10"
            {...register("password")}
          />
        </div>
        {errors.password && (
          <p className="text-xs font-semibold text-red-400 pl-2">{errors.password.message}</p>
        )}
      </div>

      {errors.root && (
        <div className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
          {errors.root.message}
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        fullWidth
        isLoading={isSubmitting}
        className="mt-2"
      >
        <FiLogIn className="h-4 w-4" />
        Masuk
      </Button>
    </form>
  );
}
