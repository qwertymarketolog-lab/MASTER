import { describe, expect, it } from "vitest";
import type { DemoSession } from "@/types";
import { canAccessCabinet, visibleCabinets } from "@/lib/permissions/matrix";

function reasonOf(decision: ReturnType<typeof canAccessCabinet>): "unauthorized" | "forbidden" | "allowed" {
  return decision.allowed ? "allowed" : decision.reason;
}

function makeSession(overrides: Partial<DemoSession>): DemoSession {
  return {
    accountId: "acc-1",
    personName: "Демо-лицо",
    role: "customer",
    memberships: [],
    demo: true,
    issuedAt: "2026-12-12T00:00:00Z",
    ...overrides,
  };
}

const employerSession = makeSession({
  role: "customer",
  memberships: [
    { orgId: "org-1", orgName: "Демо-организация", orgRole: "employer" },
  ],
});

describe("canAccessCabinet: матрица доступа", () => {
  it("без сессии — unauthorized (401) для любого кабинета", () => {
    expect(reasonOf(canAccessCabinet("account", null))).toBe("unauthorized");
    expect(reasonOf(canAccessCabinet("admin", null))).toBe("unauthorized");
  });

  it("account доступен любой демо-сессии", () => {
    expect(canAccessCabinet("account", makeSession({})).allowed).toBe(true);
  });

  it("master только для личной роли master", () => {
    expect(canAccessCabinet("master", makeSession({ role: "master" })).allowed).toBe(true);
    expect(reasonOf(canAccessCabinet("master", makeSession({ role: "customer" })))).toBe("forbidden");
  });

  it("employer доступен через членство с orgRole=employer, не по личной роли", () => {
    expect(canAccessCabinet("employer", employerSession).allowed).toBe(true);
    // Личная роль customer без членства — не даёт кабинет работодателя:
    expect(reasonOf(canAccessCabinet("employer", makeSession({ role: "customer" })))).toBe("forbidden");
    // Владелец ресурсов в организации — не работодатель:
    expect(
      reasonOf(canAccessCabinet("employer", makeSession({ role: "owner", memberships: [{ orgId: "o", orgName: "О", orgRole: "owner" }] }))),
    ).toBe("forbidden");
  });

  it("admin только для демо-роли admin", () => {
    expect(canAccessCabinet("admin", makeSession({ role: "admin" })).allowed).toBe(true);
    expect(reasonOf(canAccessCabinet("admin", makeSession({ role: "master" })))).toBe("forbidden");
  });

  it("различает 401 (нет сессии) и 403 (нет полномочий)", () => {
    expect(reasonOf(canAccessCabinet("master", null))).toBe("unauthorized");
    expect(reasonOf(canAccessCabinet("master", makeSession({ role: "customer" })))).toBe("forbidden");
  });
});

describe("visibleCabinets", () => {
  it("для мастера — account и master", () => {
    expect(visibleCabinets(makeSession({ role: "master" })).sort()).toEqual(["account", "master"]);
  });

  it("для сотрудника-работодателя с личной ролью заказчика — account, customer и employer", () => {
    expect(visibleCabinets(employerSession).sort()).toEqual(["account", "customer", "employer"]);
  });

  it("для демо-администратора — account и admin (не остальные кабинеты)", () => {
    expect(visibleCabinets(makeSession({ role: "admin" })).sort()).toEqual(["account", "admin"]);
  });
});
