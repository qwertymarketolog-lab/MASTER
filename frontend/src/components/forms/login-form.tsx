"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useDemoSession } from "@/components/layout/session-provider";
import { demoAccounts } from "@/lib/demo/data";
import { StatusBadge } from "@/components/feedback/status-badge";

// Демо-вход: выбор фиксированного демо-аккаунта вместо пароля.
// require() в клиентском коде не используется (ТЗ, дефект 3): данные
// импортируются статически и типизированы.

const roleLabels: Record<string, string> = {
  master: "личная роль: мастер",
  customer: "личная роль: заказчик",
  owner: "личная роль: владелец ресурсов",
  admin: "личная роль: администратор (демо)",
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, session } = useDemoSession();

  const next = searchParams.get("next") ?? "/workspace";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const accountId = new FormData(form).get("accountId");
    if (typeof accountId !== "string") return;
    const account = demoAccounts.find((a) => a.id === accountId);
    if (!account) return;
    signIn(account);
    router.push(next);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-slate-700">
          Выберите демо-аккаунт (пароли не используются и не хранятся)
        </legend>
        {demoAccounts.map((account) => (
          <label
            key={account.id}
            className="flex cursor-pointer items-start gap-3 rounded border border-slate-200 p-3 hover:border-brand-400"
          >
            <input
              type="radio"
              name="accountId"
              value={account.id}
              required
              defaultChecked={account.id === demoAccounts[0].id}
              className="mt-1"
            />
            <span>
              <span className="block text-sm font-medium text-slate-900">
                {account.loginHint}
              </span>
              <span className="block text-xs text-slate-600">{account.personName}</span>
              <span className="mt-1 block">
                <StatusBadge tone="neutral">{roleLabels[account.role]}</StatusBadge>
                {account.memberships.map((m) => (
                  <span key={m.orgId} className="ml-1">
                    <StatusBadge tone="blue">
                      в организации: {m.orgRole}
                    </StatusBadge>
                  </span>
                ))}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <button
        type="submit"
        className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
      >
        Войти в демо-режиме
      </button>

      <p className="text-xs text-slate-500">
        Вход создаёт только фиктивную демо-сессию в браузере. Реальная
        аутентификация не выполняется; учётная запись не создаётся.
      </p>

      {session && (
        <p className="text-xs text-slate-500">
          Текущая демо-сессия: {session.personName}.
        </p>
      )}
    </form>
  );
}
