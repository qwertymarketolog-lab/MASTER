"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDemoSession } from "@/components/layout/session-provider";
import { canAccessCabinet, visibleCabinets, type CabinetKind } from "@/lib/permissions/matrix";

const cabinetLabels: Record<CabinetKind, string> = {
  account: "Личный кабинет",
  employer: "Кабинет работодателя",
  master: "Кабинет мастера",
  customer: "Кабинет заказчика",
  owner: "Кабинет владельца ресурсов",
  admin: "Административная панель",
};

/** Боковая навигация кабинетов. Показывает только доступные разделы;
 *  это UX-ограничение, авторизация в production — на сервере (ТЗ P0.2). */
export function WorkspaceNav() {
  const { session, loading, signOut } = useDemoSession();
  const pathname = usePathname();
  const router = useRouter();

  if (loading) {
    return (
      <nav aria-label="Навигация кабинетов" className="animate-pulse text-sm text-slate-400">
        Загрузка демо-сессии…
      </nav>
    );
  }

  if (!session) {
    return (
      <div className="text-sm text-slate-600">
        <p>Демо-сессия не найдена.</p>
        <Link className="text-brand-700 underline" href="/login">
          Перейти ко входу (демо)
        </Link>
      </div>
    );
  }

  const cabinets = visibleCabinets(session);

  return (
    <nav aria-label="Навигация кабинетов" className="text-sm">
      <p className="mb-1 text-xs uppercase tracking-wide text-slate-500">Кабинеты</p>
      <ul className="space-y-1">
        <li>
          <Link
            href="/workspace"
            className={pathname === "/workspace" ? "font-semibold text-brand-700" : "text-slate-700 hover:text-brand-700"}
          >
            Обзор пространства
          </Link>
        </li>
        {cabinets.map((cabinet) => {
          const href = cabinet === "account" ? "/account" : `/${cabinet}`;
          const active = pathname.startsWith(href);
          return (
            <li key={cabinet}>
              <Link
                href={href}
                className={active ? "font-semibold text-brand-700" : "text-slate-700 hover:text-brand-700"}
              >
                {cabinetLabels[cabinet]}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500">
        <p>Контекст: {session.personName}</p>
        {session.memberships.length > 0 && (
          <ul className="mt-1 space-y-0.5">
            {session.memberships.map((m) => (
              <li key={m.orgId}>
                {m.orgName} — роль: {m.orgRole}
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={() => {
            signOut();
            router.push("/login");
          }}
          className="mt-2 rounded border border-slate-300 px-2 py-1 hover:bg-slate-100"
        >
          Выйти из демо-сессии
        </button>
      </div>
    </nav>
  );
}

/** Панель доступа для страниц кабинетов: различает 401 и 403. */
export function AccessGate({ cabinet }: { cabinet: CabinetKind }) {
  const { session, loading } = useDemoSession();

  if (loading) {
    return <p className="animate-pulse text-sm text-slate-400">Проверка демо-сессии…</p>;
  }

  const decision = canAccessCabinet(cabinet, session);

  if (decision.allowed) {
    return null;
  }

  if (decision.reason === "unauthorized") {
    return (
      <div className="rounded border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-medium">401 — демо-сессия не найдена.</p>
        <p className="mt-1">
          Раздел доступен только с демо-входом.{" "}
          <Link className="underline" href="/login">
            Войти в демо-режиме
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rounded border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900">
      <p className="font-medium">403 — нет полномочий для этого кабинета.</p>
      <p className="mt-1">
        Текущая демо-роль не предусматривает доступ к разделу. Это UX-проверка;
        в production права проверяются на сервере для каждой операции.{" "}
        <Link className="underline" href="/workspace">
          Вернуться в рабочее пространство
        </Link>
        .
      </p>
    </div>
  );
}
