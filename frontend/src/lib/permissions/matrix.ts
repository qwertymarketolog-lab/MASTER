import type { DemoSession, Membership } from "@/types";

// Матрица доступа «роль → кабинет».
// ВАЖНО: это UX-ограничение интерфейса. Реальная авторизация обязана
// выполняться на сервере/API (см. ТЗ P0.2). Демо-сессия не является
// доказательством полномочий.

export type CabinetKind =
  | "account"
  | "employer"
  | "master"
  | "customer"
  | "owner"
  | "admin";

export const cabinetRoutes: Record<CabinetKind, string> = {
  account: "/account",
  employer: "/employer",
  master: "/master",
  customer: "/customer",
  owner: "/owner",
  admin: "/admin",
};

export type AccessDecision =
  | { allowed: true }
  | { allowed: false; reason: "unauthorized" | "forbidden" };

/** Кабинет доступен, если роль есть лично (master/customer/owner/admin)
 *  либо через членство в организации (employer). Личная роль employer
 *  не существует — «работодатель» это роль в организации. */
export function canAccessCabinet(
  cabinet: CabinetKind,
  session: DemoSession | null,
): AccessDecision {
  if (!session) return { allowed: false, reason: "unauthorized" };
  // Любая демо-сессия — сессия аккаунта, поэтому кабинет account открыт.
  switch (cabinet) {
    case "account":
      return { allowed: true };
    case "master":
      return session.role === "master"
        ? { allowed: true }
        : { allowed: false, reason: "forbidden" };
    case "customer":
      return session.role === "customer"
        ? { allowed: true }
        : { allowed: false, reason: "forbidden" };
    case "owner":
      return session.role === "owner"
        ? { allowed: true }
        : { allowed: false, reason: "forbidden" };
    case "employer":
      return hasOrgRole(session.memberships, "employer")
        ? { allowed: true }
        : { allowed: false, reason: "forbidden" };
    case "admin":
      // Демо-роль администратора. В production — назначение только
      // управляемым процессом, не самоназначение (ТЗ P0.2).
      return session.role === "admin"
        ? { allowed: true }
        : { allowed: false, reason: "forbidden" };
    default: {
      // Неизвестный кабинет. Ветка недостижима при корректном типе,
      // но защищает от расширения CabinetKind без обновления матрицы.
      const unreachable: never = cabinet;
      void unreachable;
      return { allowed: false, reason: "forbidden" };
    }
  }
}

export function hasOrgRole(memberships: Membership[], role: Membership["orgRole"]): boolean {
  return memberships.some((m) => m.orgRole === role);
}

/** Список кабинетов, видимых данной сессии (только для меню). */
export function visibleCabinets(session: DemoSession | null): CabinetKind[] {
  const all: CabinetKind[] = ["account", "employer", "master", "customer", "owner", "admin"];
  return all.filter((c) => canAccessCabinet(c, session).allowed);
}
