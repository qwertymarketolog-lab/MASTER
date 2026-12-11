"use client";

import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoAccounts, demoSources } from "@/lib/demo/data";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";

// Административная панель (демо). Не предоставляет скрытого изменения
// истории или статусов без аудита: каждое демо-действие фиксируется
// в демонстрационном журнале.

const statusTones = {
  NOT_VERIFIED: "amber",
  NOT_EXPECTED: "neutral",
  ACTIVE: "green",
  PAUSED: "amber",
  REVOKED: "red",
  ERROR: "red",
} as const;

export default function AdminPage() {
  const { session } = useDemoSession();

  return (
    <div className="space-y-6">
      <AccessGate cabinet="admin" />
      {session && session.role === "admin" && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Административная панель</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="users" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="users" className="text-lg font-semibold">
              Пользователи и организации
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoAccounts.map((a) => (
                <li key={a.id}>
                  {a.personName} — {a.role} (демо-аккаунт)
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Самоназначение привилегий (admin/verified/moderator) не
              предусматривается даже в демо (ТЗ P0.2).
            </p>
          </section>

          <section aria-labelledby="sources" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="sources" className="text-lg font-semibold">
              Источники вакансий и разрешения
            </h2>
            <table className="mt-2 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2">Источник</th>
                  <th scope="col" className="py-2">Доступ</th>
                  <th scope="col" className="py-2">Статус прав</th>
                  <th scope="col" className="py-2">Ответственный</th>
                </tr>
              </thead>
              <tbody>
                {demoSources.map((s) => (
                  <tr key={s.id} className="border-b border-slate-100">
                    <td className="py-2">{s.displayName}</td>
                    <td className="py-2">{s.accessMethod}</td>
                    <td className="py-2">
                      <StatusBadge tone={statusTones[s.status]}>{s.status}</StatusBadge>
                    </td>
                    <td className="py-2">{s.responsible}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-slate-500">
              Источник со статусом NOT_VERIFIED не становится активным
              источником публикаций автоматически.
            </p>
          </section>

          <section aria-labelledby="moderation" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="moderation" className="text-lg font-semibold">
              Модерация и жалобы
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Очередь пуста (демо). Обработка жалоб появится с backend.
            </p>
          </section>

          <section aria-labelledby="audit" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="audit" className="text-lg font-semibold">
              Аудит действий (демо-журнал)
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              <li>
                [демо] Просмотр реестра источников пользователем{" "}
                {session.personName} — сейчас
              </li>
              <li>[демо] Изменение статуса источника не выполнялось</li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Административный интерфейс не меняет историю/статусы без записи
              аудита (ТЗ, раздел 4).
            </p>
          </section>
        </>
      )}
    </div>
  );
}
