import Link from "next/link";
import type { Vacancy, VacancySource } from "@/types";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";
import { computeFreshness, employmentLabels, freshnessLabels } from "@/lib/demo/filters";

const sourceStatusLabels: Record<VacancySource["status"], string> = {
  NOT_VERIFIED: "права не подтверждены",
  NOT_EXPECTED: "разрешение не предполагается",
  ACTIVE: "источник активен",
  PAUSED: "источник приостановлен",
  REVOKED: "разрешение отозвано",
  ERROR: "техническая ошибка",
};

const sourceStatusTones: Record<VacancySource["status"], "green" | "amber" | "red" | "neutral"> = {
  NOT_VERIFIED: "amber",
  NOT_EXPECTED: "neutral",
  ACTIVE: "green",
  PAUSED: "amber",
  REVOKED: "red",
  ERROR: "red",
};

const freshnessTones = {
  fresh: "green",
  stale: "amber",
  outdated: "red",
  unknown: "neutral",
} as const;

const dateFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium" });

export function VacancyCard({
  vacancy,
  source,
}: {
  vacancy: Vacancy;
  source: VacancySource;
}) {
  const freshness = computeFreshness(vacancy);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          <Link href={`/jobs/${vacancy.id}`} className="hover:text-brand-700">
            {vacancy.title}
          </Link>
        </h3>
        <DemoMark />
      </div>

      <p className="mt-1 text-sm text-slate-700">{vacancy.employerName}</p>

      <ul className="mt-2 flex flex-wrap gap-2 text-xs">
        <li>
          <StatusBadge tone="blue" title="Источник вакансии и его статус, а не статус работодателя">
            Источник: {source.displayName} · {sourceStatusLabels[source.status]}
          </StatusBadge>
        </li>
        <li>
          <StatusBadge
            tone={freshnessTones[freshness]}
            title="Срок вычислен от даты последней успешной проверки"
          >
            {freshnessLabels[freshness]}
          </StatusBadge>
        </li>
        <li>
          <StatusBadge tone="neutral">{employmentLabels[vacancy.employment]}</StatusBadge>
        </li>
        <li>
          <StatusBadge tone="neutral">{vacancy.region}</StatusBadge>
        </li>
      </ul>

      <dl className="mt-3 grid gap-x-4 gap-y-1 text-xs text-slate-600 sm:grid-cols-2">
        <div>
          <dt className="inline text-slate-500">Опубликовано: </dt>
          <dd className="inline">
            {vacancy.publishedAt ? dateFormat.format(new Date(vacancy.publishedAt)) : "нет данных"}
          </dd>
        </div>
        <div>
          <dt className="inline text-slate-500">Проверено: </dt>
          <dd className="inline">
            {vacancy.lastVerifiedAt
              ? dateFormat.format(new Date(vacancy.lastVerifiedAt))
              : "не проверялось"}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-xs text-slate-500">{vacancy.legalBasisNote}</p>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <Link className="text-brand-700 underline" href={vacancy.originalUrl}>
          Перейти к оригиналу источника
        </Link>
        <span className="text-xs text-slate-500">
          Переход по внешней ссылке не записывается как отклик или заявка.
        </span>
      </div>
    </article>
  );
}
