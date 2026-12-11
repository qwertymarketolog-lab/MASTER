import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Регистрация (демо)" };

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Демо-регистрация</h1>
        <p className="mt-1 text-sm text-slate-600">
          Форма демонстрирует валидацию и доступность. Учётная запись НЕ
          создаётся: сервера нет, письма не отправляются.
        </p>
      </header>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <RegisterForm />
      </div>
    </div>
  );
}
