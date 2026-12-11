"use client";

import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoServiceRequests } from "@/lib/demo/data";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";

// Кабинет заказчика (демо).

const statusTones = {
  new: "blue",
  in_progress: "amber",
  completed: "green",
  cancelled: "neutral",
} as const;

export default function CustomerPage() {
  const { session } = useDemoSession();

  return (
    <div className="space-y-6">
      <AccessGate cabinet="customer" />
      {session && session.role === "customer" && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Кабинет заказчика</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="create-request" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="create-request" className="text-lg font-semibold">
              Создание запроса на услугу/работу
            </h2>
            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-2 space-y-3"
            >
              <div>
                <label htmlFor="req-title" className="block text-sm font-medium text-slate-700">
                  Что требуется (демо)
                </label>
                <input
                  id="req-title"
                  name="title"
                  type="text"
                  required
                  minLength={5}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="req-desc" className="block text-sm font-medium text-slate-700">
                  Описание
                </label>
                <textarea
                  id="req-desc"
                  name="description"
                  required
                  minLength={10}
                  rows={3}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled
                aria-describedby="req-note"
                className="cursor-not-allowed rounded bg-slate-200 px-4 py-2 text-sm text-slate-500"
              >
                Создать запрос
              </button>
              <p id="req-note" className="text-xs text-slate-500">
                Отправка отключена: сервера нет. Форма демонстрирует валидацию
                (required, minLength) без имитации сохранения.
              </p>
            </form>
          </section>

          <section aria-labelledby="my-requests" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="my-requests" className="text-lg font-semibold">
              Мои запросы (демо-набор)
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoServiceRequests.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2">
                  <span>{r.title}</span>
                  <StatusBadge tone={statusTones[r.status]}>{r.status}</StatusBadge>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="proposals" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="proposals" className="text-lg font-semibold">
              Полученные предложения
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Предложений нет: в демо нет исполнителей и серверного обмена.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Выбор исполнителя и статусы заказов появятся после подключения backend.
            </p>
          </section>

          <section aria-labelledby="appeals" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="appeals" className="text-lg font-semibold">
              История и обращения
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Обращения не отправляются: серверной поддержки в демо нет.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
