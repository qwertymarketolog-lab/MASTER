"use client";

import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoServiceOffers, demoServiceRequests } from "@/lib/demo/data";
import { DemoMark, EmptyState, StatusBadge } from "@/components/feedback/status-badge";

// Кабинет мастера/исполнителя (демо).

const availabilityTones = {
  available: "green",
  busy: "amber",
  planned: "neutral",
} as const;

export default function MasterPage() {
  const { session } = useDemoSession();

  return (
    <div className="space-y-6">
      <AccessGate cabinet="master" />
      {session && session.role === "master" && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Кабинет мастера</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="activity" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="activity" className="text-lg font-semibold">
              Профиль деятельности
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {session.personName} — наладка и ремонт промышленного оборудования (демо).
            </p>
          </section>

          <section aria-labelledby="services" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="services" className="text-lg font-semibold">
              Услуги
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoServiceOffers.map((s) => (
                <li key={s.id}>
                  {s.title} —{" "}
                  <StatusBadge tone={availabilityTones[s.availability]}>
                    {s.availability} (демо)
                  </StatusBadge>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="requests" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="requests" className="text-lg font-semibold">
              Входящие запросы
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoServiceRequests.map((r) => (
                <li key={r.id}>
                  {r.title} — {r.status} (демо)
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Предложения по заказам не отправляются: сервера нет.
            </p>
          </section>

          <section aria-labelledby="portfolio" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="portfolio" className="text-lg font-semibold">
              Портфолио
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              3 демо-записи (вымышленные примеры).
            </p>
          </section>

          <section aria-labelledby="reviews" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="reviews" className="text-lg font-semibold">
              Отзывы
            </h2>
            <EmptyState
              title="Отзывы не отображаются"
              hint="Отзывы привязываются к подтверждённым взаимодействиям, которых в демо нет."
            />
          </section>
        </>
      )}
    </div>
  );
}
