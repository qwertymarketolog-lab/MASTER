import { describe, expect, it } from "vitest";
import type { Vacancy, VacancySource } from "@/types";
import {
  computeFreshness,
  filterVacancies,
  findPublicVacancyById,
  FRESH_DAYS,
  getPublicVacancies,
  isVacancyPubliclyAvailable,
  OUTDATED_DAYS,
} from "@/lib/demo/filters";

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

function sourceWithStatus(
  status: VacancySource["status"],
  overrides: Partial<VacancySource> = {},
): VacancySource {
  return {
    ...activeSource,
    id: `src-${status.toLowerCase()}`,
    status,
    ...overrides,
  };
}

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

describe("публичная доступность вакансий", () => {
  it("разрешает только ACTIVE source с display=true", () => {
    const vacancy = makeVacancy({});
    expect(isVacancyPubliclyAvailable(vacancy, [activeSource])).toBe(true);
    expect(isVacancyPubliclyAvailable(vacancy, [
      { ...activeSource, permissions: { ...activeSource.permissions, display: false } },
    ])).toBe(false);
  });

  it.each(["PAUSED", "NOT_EXPECTED", "NOT_VERIFIED", "REVOKED", "ERROR"] as const)(
    "закрывает источник со статусом %s даже при display=true",
    (status) => {
      const source = sourceWithStatus(status);
      const vacancy = makeVacancy({ sourceId: source.id });
      expect(isVacancyPubliclyAvailable(vacancy, [source])).toBe(false);
      expect(getPublicVacancies([vacancy], [source])).toEqual([]);
    },
  );

  it("закрывает запись, если источник отсутствует", () => {
    expect(isVacancyPubliclyAvailable(makeVacancy({}), [])).toBe(false);
  });

  it("прямой поиск по ID не раскрывает вакансию закрытого источника", () => {
    const paused = sourceWithStatus("PAUSED");
    const unverified = sourceWithStatus("NOT_VERIFIED");
    const vacancies = [
      makeVacancy({ id: "vac-public" }),
      makeVacancy({ id: "vac-paused", sourceId: paused.id }),
      makeVacancy({ id: "vac-unverified", sourceId: unverified.id }),
    ];
    const sources = [activeSource, paused, unverified];

    expect(findPublicVacancyById("vac-public", vacancies, sources)?.id).toBe("vac-public");
    expect(findPublicVacancyById("vac-paused", vacancies, sources)).toBeUndefined();
    expect(findPublicVacancyById("vac-unverified", vacancies, sources)).toBeUndefined();
  });
});

describe("filterVacancies", () => {
  const paused = sourceWithStatus("PAUSED");
  const notExpected = sourceWithStatus("NOT_EXPECTED");
  const notVerified = sourceWithStatus("NOT_VERIFIED");
  const vacancies = [
    makeVacancy({ id: "v1", title: "Слесарь демо", region: "Лесной (демо)", employment: "full_time" }),
    makeVacancy({ id: "v2", title: "Инженер демо", region: "Нижняя Тура (демо)", employment: "part_time" }),
    makeVacancy({ id: "v3", title: "Оператор демо", sourceId: paused.id }),
    makeVacancy({ id: "v4", title: "Техник демо", sourceId: notExpected.id }),
    makeVacancy({ id: "v5", title: "Разнорабочий демо", sourceId: notVerified.id }),
  ];
  const sources = [activeSource, paused, notExpected, notVerified];

  it("показывает только вакансии ACTIVE-источника", () => {
    expect(filterVacancies(vacancies, {}, sources, now).map((v) => v.id)).toEqual(["v1", "v2"]);
  });

  it("фильтр по региону и занятости использует фактические значения", () => {
    expect(filterVacancies(vacancies, { region: "Лесной (демо)" }, sources, now).map((v) => v.id)).toEqual(["v1"]);
    expect(filterVacancies(vacancies, { employment: "part_time" }, sources, now).map((v) => v.id)).toEqual(["v2"]);
  });

  it("onlyFresh отбирает только recently-verified записи", () => {
    const stale = makeVacancy({ id: "v6", lastVerifiedAt: daysAgoISO(20) });
    const result = filterVacancies([...vacancies, stale], { onlyFresh: true }, sources, now);
    expect(result.every((v) => computeFreshness(v, now) === "fresh")).toBe(true);
    expect(result.some((v) => v.id === "v6")).toBe(false);
  });

  it("текстовый поиск по заголовку и работодателю", () => {
    expect(filterVacancies(vacancies, { query: "слесарь" }, sources, now).map((v) => v.id)).toEqual(["v1"]);
  });
});
