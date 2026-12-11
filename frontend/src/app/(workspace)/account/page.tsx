"use client";

import { useDemoSession } from "@/components/layout/session-provider";
import { AccessGate } from "@/components/layout/workspace-nav";
import { demoServiceOffers, demoSpecialists } from "@/lib/demo/data";
import { DemoMark, EmptyState, StatusBadge } from "@/components/feedback/status-badge";

// Личный кабинет участника (демо). Разделы по ТЗ, раздел 4:
// профиль, компетенции, портфолио, подтверждения, избранное, история,
// уведомления, подключённые организации. Подтверждения — только
// фиктивные примеры с пометкой (ТЗ P0.4).

const demoFavorites = [
  { id: "fav-1", label: "Демо-вакансия «Наладчик оборудования»", href: "/jobs/vac-002" },
  { id: "fav-2", label: "Демо-услуга «Ремонт станков»", href: "/services" },
];

const demoHistory = [
  { id: "h-1", label: "Просмотр каталога вакансий (демо-запись)", date: "сегодня (демо)" },
  { id: "h-2", label: "Открытие карточки демо-специалиста", date: "вчера (демо)" },
];

const demoNotifications = [
  { id: "n-1", label: "Демо-уведомление: источник «Кадры Севера» активен" },
];

export default function AccountPage() {
  const { session } = useDemoSession();

  // Прямое открытие URL не обходит ограничения интерфейса (ТЗ, критерий 5):
  // страница сама проверяет сессию и полномочия (UX-уровень).
  return (
    <div className="space-y-6">
      <AccessGate cabinet="account" />
      {session && (
        <>
          <header className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Личный кабинет</h1>
            <DemoMark />
          </header>

          <section aria-labelledby="profile" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="profile" className="text-lg font-semibold">
              Профиль и настройки
            </h2>
            <p className="mt-1 text-sm text-slate-600">{session.personName}</p>
            <p className="mt-1 text-xs text-slate-500">
              Настройки не сохраняются: серверного профиля в демо нет.
            </p>
          </section>

          <section aria-labelledby="competencies" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="competencies" className="text-lg font-semibold">
              Компетенции и опыт
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-xs">
              {demoSpecialists[0].competencies.map((c) => (
                <li key={c}>
                  <StatusBadge tone="neutral">{c} (демо)</StatusBadge>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="portfolio" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="portfolio" className="text-lg font-semibold">
              Портфолио
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Демо-записей: 3. Пример записи: «Демо-проект: наладка линии» (вымышленный).
            </p>
          </section>

          <section aria-labelledby="verifications" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="verifications" className="text-lg font-semibold">
              Подтверждения и документы
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>
                Демо-документ «Сертификат А» —{" "}
                <StatusBadge tone="amber">демо-пример, не проверялся</StatusBadge>
              </li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Реальных проверок нет: статусы «проверен» не отображаются.
            </p>
          </section>

          <section aria-labelledby="favorites" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="favorites" className="text-lg font-semibold">
              Избранное
            </h2>
            {demoFavorites.length > 0 ? (
              <ul className="mt-2 space-y-1 text-sm">
                {demoFavorites.map((f) => (
                  <li key={f.id}>
                    <a className="text-brand-700 underline" href={f.href}>
                      {f.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Избранное пусто (демо)" />
            )}
          </section>

          <section aria-labelledby="history" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="history" className="text-lg font-semibold">
              История действий
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {demoHistory.map((h) => (
                <li key={h.id}>
                  {h.label} — {h.date}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="notifications" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="notifications" className="text-lg font-semibold">
              Уведомления
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {demoNotifications.map((n) => (
                <li key={n.id}>{n.label}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="orgs" className="rounded border border-slate-200 bg-white p-4">
            <h2 id="orgs" className="text-lg font-semibold">
              Подключённые организации
            </h2>
            {session.memberships.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">
                Нет подключённых организаций (демо).
              </p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                {session.memberships.map((m) => (
                  <li key={m.orgId}>
                    {m.orgName} — роль в организации: {m.orgRole}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Приглашения в организации в демо не отправляются.
            </p>
          </section>

          <p className="text-xs text-slate-500">
            Связанные демо-услуги: {demoServiceOffers.length} записи (не бизнес-метрика).
          </p>
        </>
      )}
    </div>
  );
}
