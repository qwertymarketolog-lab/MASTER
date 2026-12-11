import type { Metadata } from "next";
import { demoSources, demoVacancies } from "@/lib/demo/data";
import { filterVacancies } from "@/lib/demo/filters";
import { VacancyCard } from "@/components/cards/vacancy-card";
import { CatalogSection } from "@/components/cards/domain-cards";
import { EmptyState } from "@/components/feedback/status-badge";

export const metadata: Metadata = { title: "Вакансии" };

interface JobsSearchParams {
  q?: string;
  region?: string;
  employment?: string;
  fresh?: string;
}

const employments = ["full_time", "part_time", "temporary", "contract"] as const;
type Employment = (typeof employments)[number];

function isEmployment(value: string | undefined): value is Employment {
  return value !== undefined && (employments as readonly string[]).includes(value);
}

export default function JobsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const params: JobsSearchParams = {
    q: typeof searchParams.q === "string" ? searchParams.q : undefined,
    region: typeof searchParams.region === "string" ? searchParams.region : undefined,
    employment:
      typeof searchParams.employment === "string" ? searchParams.employment : undefined,
    fresh: typeof searchParams.fresh === "string" ? searchParams.fresh : undefined,
  };

  const employmentFilter: Employment | undefined = isEmployment(params.employment)
    ? params.employment
    : undefined;

  // Фильтры применяются с проверкой фактических значений демо-данных
  // (ТЗ, дефект 9): регионы берутся из набора, а не захардкожены.
  const regions = Array.from(new Set(demoVacancies.map((v) => v.region)));

  const filtered = filterVacancies(
    demoVacancies,
    {
      query: params.q,
      region: params.region,
      employment: employmentFilter,
      onlyFresh: params.fresh === "on",
    },
    demoSources,
  );

  const sorted = [...filtered].sort((a, b) => {
    const aTime = a.lastVerifiedAt ? new Date(a.lastVerifiedAt).getTime() : 0;
    const bTime = b.lastVerifiedAt ? new Date(b.lastVerifiedAt).getTime() : 0;
    return bTime - aTime;
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Каталог вакансий (демо)</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Вакансии — агрегированные записи из демо-источников. Работодатель
          указан источником и может не иметь аккаунта MASTER. Переход по
          оригинальной ссылке не является откликом.
        </p>
      </header>

      {/* GET-форма фильтров: состояние в URL, значения синхронизированы с данными */}
      <form
        method="get"
        action="/jobs"
        className="grid gap-3 rounded border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div>
          <label htmlFor="f-q" className="block text-xs font-medium text-slate-600">
            Поиск
          </label>
          <input
            id="f-q"
            name="q"
            type="search"
            defaultValue={params.q ?? ""}
            className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="f-region" className="block text-xs font-medium text-slate-600">
            Регион (демо)
          </label>
          <select
            id="f-region"
            name="region"
            defaultValue={params.region ?? ""}
            className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
          >
            <option value="">все регионы</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-employment" className="block text-xs font-medium text-slate-600">
            Занятость
          </label>
          <select
            id="f-employment"
            name="employment"
            defaultValue={employmentFilter ?? ""}
            className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
          >
            <option value="">любая</option>
            {employments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" name="fresh" defaultChecked={params.fresh === "on"} />
            Актуальные: проверка ≤ 7 дней
          </label>
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Применить фильтры
          </button>
        </div>
      </form>

      <CatalogSection title="Вакансии" count={sorted.length}>
        {sorted.map((vacancy) => {
          const source = demoSources.find((s) => s.id === vacancy.sourceId);
          if (!source) return null;
          return <VacancyCard key={vacancy.id} vacancy={vacancy} source={source} />;
        })}
      </CatalogSection>

      {sorted.length === 0 && (
        <EmptyState
          title="По фильтрам ничего не найдено"
          hint="В демо-наборе есть вакансии из активных источников; снимите часть фильтров."
        />
      )}

      <section aria-labelledby="sources" className="rounded border border-slate-200 bg-white p-4">
        <h2 id="sources" className="text-base font-semibold text-slate-900">
          Реестр демо-источников
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Статус источника не подменяет статус работодателя (ТЗ, критерий 10).
        </p>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {demoSources.map((source) => (
            <li key={source.id}>
              {source.displayName} — статус: {source.status} (права проверялись{" "}
              {new Date(source.permissionCheckedAt).toLocaleDateString("ru-RU")})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
