import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoSources, demoVacancies } from "@/lib/demo/data";
import { VacancyCard } from "@/components/cards/vacancy-card";
import { DemoMark } from "@/components/feedback/status-badge";
import {
  computeFreshness,
  employmentLabels,
  findPublicVacancyById,
  freshnessLabels,
  getPublicVacancies,
} from "@/lib/demo/filters";

export const metadata: Metadata = { title: "Вакансия (демо)" };

// Статические страницы создаются только для публично доступных вакансий.
// Неизвестные и закрытые записи не должны публиковаться даже при прямом URL.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicVacancies(demoVacancies, demoSources).map((vacancy) => ({
    id: vacancy.id,
  }));
}

export default async function VacancyPage({
  params,
}: {
  params: { id: string };
}) {
  const vacancy = findPublicVacancyById(
    params.id,
    demoVacancies,
    demoSources,
  );
  if (!vacancy) notFound();

  const source = demoSources.find((item) => item.id === vacancy.sourceId);
  if (!source) notFound();

  const dateFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium" });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <nav aria-label="Навигация" className="text-sm">
        <a className="text-brand-700 underline" href="/jobs">
          ← Каталог вакансий
        </a>
      </nav>

      <VacancyCard vacancy={vacancy} source={source} />

      <section aria-labelledby="vacancy-details" className="rounded border border-slate-200 bg-white p-4">
        <h2 id="vacancy-details" className="flex items-center gap-2 text-lg font-semibold">
          Сведения записи агрегатора <DemoMark />
        </h2>
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Внутренний ID</dt>
            <dd className="text-slate-800">{vacancy.id}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Источник</dt>
            <dd className="text-slate-800">{source.displayName}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Тип доступа источника</dt>
            <dd className="text-slate-800">{source.accessMethod}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Оригинальный URL</dt>
            <dd className="text-slate-800">{vacancy.originalUrl} (демо-заглушка)</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Дата публикации</dt>
            <dd className="text-slate-800">
              {vacancy.publishedAt ? dateFormat.format(new Date(vacancy.publishedAt)) : "нет данных"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Первое получение</dt>
            <dd className="text-slate-800">{dateFormat.format(new Date(vacancy.firstFetchedAt))}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Последняя успешная проверка</dt>
            <dd className="text-slate-800">
              {vacancy.lastVerifiedAt
                ? dateFormat.format(new Date(vacancy.lastVerifiedAt))
                : "не проверялось"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Статус актуальности</dt>
            <dd className="text-slate-800">
              {freshnessLabels[computeFreshness(vacancy)]} (вычислен от даты проверки)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Регион</dt>
            <dd className="text-slate-800">{vacancy.region}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Занятость</dt>
            <dd className="text-slate-800">{employmentLabels[vacancy.employment]}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Основание/права отображения</dt>
            <dd className="text-slate-800">{vacancy.legalBasisNote}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-slate-500">
          История обновлений записи в демо не ведётся: серверная часть агрегатора
          не реализована.
        </p>
      </section>

      <section aria-labelledby="vacancy-desc" className="rounded border border-slate-200 bg-white p-4">
        <h2 id="vacancy-desc" className="text-lg font-semibold">
          Описание (демо-текст)
        </h2>
        <p className="mt-2 text-sm text-slate-700">{vacancy.description}</p>
      </section>
    </div>
  );
}
