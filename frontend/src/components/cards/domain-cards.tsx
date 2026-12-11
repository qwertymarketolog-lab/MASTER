import type { ServiceOffer, ServiceRequest, SpecialistProfile } from "@/types";
import { DemoMark, EmptyState, StatusBadge } from "@/components/feedback/status-badge";

const availabilityLabels: Record<ServiceOffer["availability"], string> = {
  available: "демо-доступность: открыта",
  busy: "демо-доступность: занята",
  planned: "демо-доступность: по плану",
};

const availabilityTones = {
  available: "green",
  busy: "amber",
  planned: "neutral",
} as const;

export function ServiceOfferCard({ offer }: { offer: ServiceOffer }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-slate-900">{offer.title}</h3>
        <DemoMark />
      </div>
      <p className="mt-1 text-sm text-slate-700">{offer.description}</p>
      <p className="mt-2 text-sm text-slate-600">Исполнитель (вымышленный): {offer.providerName}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        <StatusBadge tone={availabilityTones[offer.availability]}>
          {availabilityLabels[offer.availability]}
        </StatusBadge>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Отправка запроса исполнителю не реализована на демо-этапе — сервера нет.
      </p>
    </article>
  );
}

export function ServiceRequestCard({ request }: { request: ServiceRequest }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-slate-900">{request.title}</h3>
        <DemoMark />
      </div>
      <p className="mt-1 text-sm text-slate-700">{request.description}</p>
      <p className="mt-2 text-sm text-slate-600">Заказчик (вымышленный): {request.customerName}</p>
      <p className="mt-2 text-xs text-slate-500">
        Статус запроса: {request.status} (демо-значение).
      </p>
    </article>
  );
}

export function SpecialistCard({ profile }: { profile: SpecialistProfile }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-slate-900">{profile.personName}</h3>
        <DemoMark />
      </div>
      <p className="mt-1 text-sm text-slate-700">{profile.activity}</p>
      <ul className="mt-2 flex flex-wrap gap-2 text-xs">
        {profile.competencies.map((competency) => (
          <li key={competency}>
            <StatusBadge tone="neutral">{competency}</StatusBadge>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-slate-500">
        Портфолио: {profile.portfolioCount} демо-записи (не бизнес-метрика). Подтверждения
        компетенций в демо не показываются: они не проверялись.
      </p>
      {/* Рейтинги и отзывы не выводятся: непроверенные социальные доказательства
          запрещены ТЗ (раздел 7). */}
    </article>
  );
}

export function CatalogSection({
  title,
  count,
  children,
  emptyHint,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
  emptyHint?: string;
}) {
  return (
    <section aria-labelledby={`section-${title}`}>
      <h2 id={`section-${title}`} className="text-lg font-semibold text-slate-900">
        {title}{" "}
        <span className="text-sm font-normal text-slate-500">
          — найдено: {count} (демо-набор)
        </span>
      </h2>
      <div className="mt-3 space-y-3">
        {count > 0 ? (
          children
        ) : (
          <EmptyState
            title="Ничего не найдено в демо-наборе"
            hint={emptyHint ?? "Измените фильтры: они применяются к демо-данным."}
          />
        )}
      </div>
    </section>
  );
}
