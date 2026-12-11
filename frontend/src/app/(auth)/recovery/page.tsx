import type { Metadata } from "next";
import { RecoveryForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Восстановление доступа (демо)" };

export default function RecoveryPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">
          Восстановление доступа (демо)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Демонстрация формы. Письма не отправляются, функция не реализована
          на демо-этапе.
        </p>
      </header>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <RecoveryForm />
      </div>
    </div>
  );
}
