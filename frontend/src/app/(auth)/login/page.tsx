import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = { title: "Вход (демо)" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Вход в демо-режиме</h1>
        <p className="mt-1 text-sm text-slate-600">
          Пароли не используются: демо-вход выбирает фиксированный аккаунт.
          Реальная аутентификация будет на сервере (production-план описан в ТЗ).
        </p>
      </header>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        {/* useSearchParams требует границы Suspense при статической генерации */}
        <Suspense fallback={<p className="text-sm text-slate-400">Загрузка формы…</p>}>
          <LoginForm />
        </Suspense>
      </div>
      <p className="text-sm text-slate-600">
        Нет аккаунта?{" "}
        <Link className="text-brand-700 underline" href="/register">
          Демо-регистрация
        </Link>{" "}
        ·{" "}
        <Link className="text-brand-700 underline" href="/recovery">
          Восстановление доступа (демо)
        </Link>
      </p>
    </div>
  );
}
