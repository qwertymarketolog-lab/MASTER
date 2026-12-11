import type { Vacancy, VacancyFreshness, VacancySource } from "@/types";

// Чистые функции фильтрации. Проверяются unit-тестами (см. src/lib/__tests__).

/** Порог «свежести» актуальности проверки, дней. */
export const FRESH_DAYS = 7;
/** Порог устаревания проверки, дней. */
export const OUTDATED_DAYS = 30;

/**
 * Публичная выдача разрешена только для ACTIVE-источника с явным
 * разрешением display. Остальные статусы требуют отдельного решения
 * и по умолчанию закрыты (fail closed).
 */
export function isVacancyPubliclyAvailable(
  vacancy: Vacancy,
  sources: VacancySource[],
): boolean {
  const source = sources.find((item) => item.id === vacancy.sourceId);
  return Boolean(
    source &&
      source.status === "ACTIVE" &&
      source.permissions.display === true,
  );
}

/** Единственная точка поиска вакансии, доступной публичному посетителю. */
export function findPublicVacancyById(
  id: string,
  vacancies: Vacancy[],
  sources: VacancySource[],
): Vacancy | undefined {
  return vacancies.find(
    (vacancy) =>
      vacancy.id === id && isVacancyPubliclyAvailable(vacancy, sources),
  );
}

/** Только публично доступные записи; используется и для выдачи, и для SSG. */
export function getPublicVacancies(
  vacancies: Vacancy[],
  sources: VacancySource[],
): Vacancy[] {
  return vacancies.filter((vacancy) =>
    isVacancyPubliclyAvailable(vacancy, sources),
  );
}

/**
 * Актуальность вакансии вычисляется от даты последней успешной проверки
 * (lastVerifiedAt), а не по текстовому статусу. Если проверки не было — unknown.
 */
export function computeFreshness(
  vacancy: Vacancy,
  now: Date = new Date(),
): VacancyFreshness {
  if (vacancy.lastVerifiedAt === null) return "unknown";
  const days = Math.floor(
    (now.getTime() - new Date(vacancy.lastVerifiedAt).getTime()) /
      (24 * 60 * 60 * 1000),
  );
  if (days < 0) return "unknown";
  if (days <= FRESH_DAYS) return "fresh";
  if (days <= OUTDATED_DAYS) return "stale";
  return "outdated";
}

export interface VacancyFilters {
  query?: string;
  region?: string;
  employment?: Vacancy["employment"];
  onlyFresh?: boolean;
}

export function filterVacancies(
  vacancies: Vacancy[],
  filters: VacancyFilters,
  sources: VacancySource[],
  now: Date = new Date(),
): Vacancy[] {
  return getPublicVacancies(vacancies, sources).filter((vacancy) => {
    if (filters.query && filters.query.trim() !== "") {
      const q = filters.query.trim().toLowerCase();
      const haystack = `${vacancy.title} ${vacancy.employerName}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.region && filters.region !== vacancy.region) return false;
    if (filters.employment && filters.employment !== vacancy.employment) {
      return false;
    }
    if (filters.onlyFresh && computeFreshness(vacancy, now) !== "fresh") {
      return false;
    }
    return true;
  });
}

export const freshnessLabels: Record<VacancyFreshness, string> = {
  fresh: "проверка недавно",
  stale: "проверка давняя",
  outdated: "устарело",
  unknown: "не проверялось",
};

export const employmentLabels: Record<Vacancy["employment"], string> = {
  full_time: "полная занятость",
  part_time: "частичная занятость",
  temporary: "временная",
  contract: "договор подряда",
};
