"use client";

import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoSpaces } from "@/lib/demo/data";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";

// Кабинет владельца ресурсов (демо).

const availabilityTones = {
  bookable_demo: "green",
  restricted: "amber",
  unavailable: "red",
} as const;

const demoBookings = [
  { id: "b-1", label: "Демо-бронирование «Мастерская А»", note: "фиктивная запись" },
];

export default function OwnerPage() {
  const { session } = useDemoSession();

  return (
    <div className="space-y-6">
      <AccessGate cabinet="owner" />
      {session && session.role === "owner" && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Кабинет владельца ресурсов</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="resources" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="resources" className="text-lg font-semibold">
              Помещения, оборудование, рабочие места
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoSpaces.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2">
                  <span>{r.name}</span>
                  <StatusBadge tone={availabilityTones[r.availability]}>
                    {r.availability}
                  </StatusBadge>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="calendar" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="calendar" className="text-lg font-semibold">
              Календарь и доступность
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Календарь в демо не ведётся: реального расписания нет.
            </p>
          </section>

          <section aria-labelledby="bookings" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="bookings" className="text-lg font-semibold">
              Бронирования
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {demoBookings.map((b) => (
                <li key={b.id}>
                  {b.label} — {b.note}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rules" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="rules" className="text-lg font-semibold">
              Правила использования
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Демо-правила описаны в карточках ресурсов (вымышленные примеры).
            </p>
          </section>

          <section aria-labelledby="maintenance" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="maintenance" className="text-lg font-semibold">
              Обслуживание и безопасность
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Журнал обслуживания в демо не ведётся.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
