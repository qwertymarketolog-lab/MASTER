import { describe, expect, it } from "vitest";
import type { Vacancy, VacancySource } from "@/types";
import { computeFreshness, filterVacancies, FRESH_DAYS, OUTDATED_DAYS } from "@/lib/demo/filters";

const now = new Date("2026-12-12T00:00:00Z");
const daysAgoISO = (n: number) =>
  new Date(now.getTime() - n * 24 * 60 * 60 * 1000).toISOString();

const activeSource: VacancySource = {
  id: "src-a",
  displayName: "Демо-источник А",
  accessMethod: "api",
  permissions: { fetch: true, store: true, display: true, attribution: true, redirect: true },
  status: "ACTIVE",
  permissionCheckedAt: daysAgoISO(1),
  responsible: "Демо-ответственный",
};

const notVerifiedSource: VacancySource = {
  ...activeSource,
  id: "src-b",
  status: "NOT_VERIFIED",
};

const pausedSource: VacancySource = {
  ...activeSource,
  id: "src-c",
  status: "PAUSED",
};

function makeVacancy(overrides: Partial<Vacancy>): Vacancy {
  return {
    id: "vac-x",
    title: "Демо-вакансия X",
    description: "описание",
    employerName: "Демо-работодатель",
    sourceId: "src-a",
    originalUrl: "/stub/external-source",
    publishedAt: daysAgoISO(5),
    firstFetchedAt: daysAgoISO(5),
    lastVerifiedAt: daysAgoISO(1),
    region: "Лесной (демо)",
    employment: "full_time",
    legalBasisNote: "демо-основание",
    ...overrides,
  };
}

describe("computeFreshness: срок считается от даты проверки", () => {
  it("fresh, если проверка была в пределах 7 дней", () => {
    const vacancy = makeVacancy({ lastVerifiedAt: daysAgoISO(FRESH_DAYS) });
    expect(computeFreshness(vacancy, now)).toBe("fresh");
  });

  it("stale между 8 и 30 днями", () => {
    const vacancy = makeVacancy({ lastVerifiedAt: daysAgoISO(FRESH_DAYS + 1) });
    expect(computeFreshness(vacancy, now)).toBe("stale");
  });

  it("outdated после 30 дней", () => {
    const vacancy = makeVacancy({ lastVerifiedAt: daysAgoISO(OUTDATED_DAYS + 1) });
    expect(computeFreshness(vacancy, now)).toBe("outdated");
  });

  it("unknown, если проверки не было или дата из будущего", () => {
    expect(computeFreshness(makeVacancy({ lastVerifiedAt: null }), now)).toBe("unknown");
    expect(computeFreshness(makeVacancy({ lastVerifiedAt: daysAgoISO(-3) }), now)).toBe("unknown");
  });
});

describe("filterVacancies", () => {
  const vacancies = [
    makeVacancy({ id: "v1", title: "Слесарь демо", region: "Лесной (демо)", employment: "full_time" }),
    makeVacancy({ id: "v2", title: "Инженер демо", region: "Нижняя Тура (демо)", employment: "part_time", sourceId: "src-c" }),
    makeVacancy({ id: "v3", title: "Оператор демо", region: "Лесной (демо)", employment: "full_time", sourceId: "src-b" }),
  ];

  const sources = [activeSource, notVerifiedSource, pausedSource];

  it("пропускает вакансии активного источника с разрешением display", () => {
    const result = filterVacancies(vacancies, {}, sources, now);
    expect(result.map((v) => v.id)).toEqual(["v1", "v2"]);
  });

  it("исключает вакансии источника со статусом NOT_VERIFIED", () => {
    const result = filterVacancies(vacancies, {}, sources, now);
    expect(result.some((v) => v.id === "v3")).toBe(false);
  });

  it("фильтр по региону и занятости использует фактические значения", () => {
    expect(filterVacancies(vacancies, { region: "Лесной (демо)" }, sources, now).map((v) => v.id)).toEqual(["v1"]);
    expect(filterVacancies(vacancies, { employment: "part_time" }, sources, now).map((v) => v.id)).toEqual(["v2"]);
  });

  it("onlyFresh отбирает только recently-verified записи", () => {
    const stale = makeVacancy({ id: "v4", lastVerifiedAt: daysAgoISO(20) });
    const all = [...vacancies, stale];
    const result = filterVacancies(all, { onlyFresh: true }, sources, now);
    expect(result.every((v) => computeFreshness(v, now) === "fresh")).toBe(true);
    expect(result.some((v) => v.id === "v4")).toBe(false);
  });

  it("текстовый поиск по заголовку и работодателю", () => {
    expect(filterVacancies(vacancies, { query: "слесарь" }, sources, now).map((v) => v.id)).toEqual(["v1"]);
  });
});
