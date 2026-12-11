"use client";

import Link from "next/link";
import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoSources, demoVacancies } from "@/lib/demo/data";
import { hasOrgRole } from "@/lib/permissions/matrix";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";

// Кабинет работодателя (демо). Доступ — через членство в организации
// с ролью employer (личная роль «employer» не существует, ТЗ P0.3).

export default function EmployerPage() {
  const { session } = useDemoSession();

  return (
    <div className="space-y-6">
      <AccessGate cabinet="employer" />
      {session && hasOrgRole(session.memberships, "employer") && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Кабинет работодателя</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="org-profile" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="org-profile" className="text-lg font-semibold">
              Профиль организации
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {session.memberships.find((m) => m.orgRole === "employer")?.orgName}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Организация вымышленная. Статусы «проверен», «ЕГРЮЛ пройден» не
              отображаются: проверок не было.
            </p>
          </section>

          <section aria-labelledby="own-vacancies" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="own-vacancies" className="text-lg font-semibold">
              Вакансии, опубликованные в MASTER
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoVacancies
                .filter((v) => v.sourceId === "src-demo-c")
                .map((v) => (
                  <li key={v.id}>
                    {v.title} —{" "}
                    <StatusBadge tone="neutral">опубликован (демо)</StatusBadge>
                  </li>
                ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Эти записи НЕ смешиваются с вакансиями, собранными из внешних
              источников (ТЗ, раздел 4).
            </p>
          </section>

          <section aria-labelledby="import-sync" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="import-sync" className="text-lg font-semibold">
              Импорт/синхронизация вакансий
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Доступна только при наличии разрешённого источника. Активные
              демо-источники:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoSources
                .filter((s) => s.status === "ACTIVE")
                .map((s) => (
                  <li key={s.id}>
                    {s.displayName} —{" "}
                    <StatusBadge tone="green">ACTIVE (демо)</StatusBadge>
                  </li>
                ))}
            </ul>
            <button
              type="button"
              disabled
              className="mt-3 cursor-not-allowed rounded bg-slate-200 px-3 py-1.5 text-sm text-slate-500"
              aria-describedby="import-note"
            >
              Запустить синхронизацию
            </button>
            <p id="import-note" className="mt-1 text-xs text-slate-500">
              Действие отключено: серверной синхронизации в демо нет, обход
              ограничений источников не предусматривается.
            </p>
          </section>

          <section aria-labelledby="stats" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="stats" className="text-lg font-semibold">
              Статистика просмотров
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Примеры демо-значений: просмотров карточки — 12, переходов к
              оригиналу — 3.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Это фиктивные числа для примера интерфейса, не бизнес-метрики.
              Внешний переход не записывается как отклик (ТЗ, критерий 9).
            </p>
          </section>

          <section aria-labelledby="candidates" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="candidates" className="text-lg font-semibold">
              Кандидаты и внутренние отклики
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Опциональный модуль, на демо-этапе не реализован: внутренний ATS
              отсутствует. См.{" "}
              <Link className="text-brand-700 underline" href="/about">
                ограничения демо
              </Link>
              .
            </p>
          </section>
        </>
      )}
    </div>
  );
}
