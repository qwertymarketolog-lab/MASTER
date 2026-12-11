"use client";

import Link from "next/link";
import { useDemoSession } from "@/components/layout/session-provider";
import { canAccessCabinet, cabinetRoutes, type CabinetKind } from "@/lib/permissions/matrix";
import { DemoMark } from "@/components/feedback/status-badge";

const cabinetDescriptions: Record<CabinetKind, string> = {
  account: "Профиль, компетенции, портфолио, избранное, уведомления, подключённые организации.",
  employer: "Профиль организации, вакансии, разрешения источников, статистика переходов (демо).",
  master: "Профиль деятельности, услуги, доступность, входящие запросы, портфолио.",
  customer: "Создание запроса на услугу, список запросов, предложения, статусы заказов.",
  owner: "Помещения, оборудование, календарь, правила, обслуживание (демо-набор).",
  admin: "Пользователи, источники, реестр прав, модерация, аудит (демо-набор).",
};

/** Обзор рабочего пространства: переключение личного/организационного
 *  контекста вместо «хаотичного списка всех ролей» (ТЗ, раздел 7). */
export default function WorkspacePage() {
  const { session, loading } = useDemoSession();

  if (loading) {
    return <p className="animate-pulse text-sm text-slate-400">Загрузка демо-сессии…</p>;
  }

  if (!session) {
    return (
      <div className="rounded border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-medium">Демо-сессия не найдена.</p>
        <p className="mt-1">
          <Link className="underline" href="/login">
            Войдите в демо-режиме
          </Link>
          , чтобы увидеть рабочее пространство.
        </p>
      </div>
    );
  }

  const cabinets = (Object.keys(cabinetRoutes) as CabinetKind[]).filter(
    (cabinet) => canAccessCabinet(cabinet, session).allowed,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold text-slate-900">Рабочее пространство</h1>
        <DemoMark />
      </header>

      <section aria-labelledby="context" className="rounded border border-slate-200 bg-white p-4">
        <h2 id="context" className="text-sm font-semibold text-slate-700">
          Контекст
        </h2>
        <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          <div className="rounded bg-slate-50 p-3">
            <p className="font-medium text-slate-800">Личный контекст</p>
            <p className="text-slate-600">{session.personName}</p>
            <p className="text-xs text-slate-500">Личная роль: {session.role} (демо)</p>
          </div>
          <div className="rounded bg-slate-50 p-3">
            <p className="font-medium text-slate-800">Организационные контексты</p>
            {session.memberships.length === 0 ? (
              <p className="text-slate-600">Нет подключённых организаций (демо).</p>
            ) : (
              <ul className="text-slate-600">
                {session.memberships.map((m) => (
                  <li key={m.orgId}>
                    {m.orgName} — роль: {m.orgRole}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-1 text-xs text-slate-500">
              Членство в организации не даёт глобальных привилегий аккаунта.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="cabinets">
        <h2 id="cabinets" className="text-lg font-semibold text-slate-900">
          Доступные кабинеты ({cabinets.length} из {Object.keys(cabinetRoutes).length})
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {cabinets.map((cabinet) => (
            <Link
              key={cabinet}
              href={cabinetRoutes[cabinet]}
              className="rounded-lg border border-slate-200 bg-white p-4 hover:border-brand-400"
            >
              <h3 className="font-semibold text-slate-900 capitalize">{cabinet}</h3>
              <p className="mt-1 text-sm text-slate-600">{cabinetDescriptions[cabinet]}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
