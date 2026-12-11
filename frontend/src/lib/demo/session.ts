import type { DemoAccount, DemoSession } from "@/types";

// ДЕМО-СЕССИЯ. Это не аутентификация: localStorage и cookie-флаг
// пригодны только для демонстрации интерфейса (ТЗ P0.1).
// Cookie master_demo_session содержит id демо-аккаунта и служит
// ТОЛЬКО UX-ограничением для middleware; окончательная авторизация
// обязана выполняться на сервере/API в production.

export const SESSION_STORAGE_KEY = "master_demo_session_v1";
export const SESSION_COOKIE_NAME = "master_demo_session";
export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 часов, демо-срок

export function createDemoSession(account: DemoAccount): DemoSession {
  return {
    accountId: account.id,
    personName: account.personName,
    role: account.role,
    memberships: account.memberships,
    demo: true,
    issuedAt: new Date().toISOString(),
  };
}

function isDemoSession(value: unknown): value is DemoSession {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.accountId === "string" &&
    typeof v.personName === "string" &&
    (v.role === "master" ||
      v.role === "customer" ||
      v.role === "owner" ||
      v.role === "admin") &&
    Array.isArray(v.memberships) &&
    v.demo === true &&
    typeof v.issuedAt === "string"
  );
}

export function saveDemoSession(session: DemoSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  // Cookie ставится только как UX-флаг для middleware, не как доказательство входа.
  document.cookie = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(session.accountId)}`,
    `max-age=${SESSION_COOKIE_MAX_AGE}`,
    "path=/",
    "SameSite=Lax",
  ].join("; ");
}

export function loadDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    // Восстановление сессии из localStorage НЕ считается серверной
    // аутентификацией: данные проверяются структурно и помечены demo.
    return isDemoSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
  document.cookie = [
    `${SESSION_COOKIE_NAME}=`,
    "max-age=0",
    "path=/",
    "SameSite=Lax",
  ].join("; ");
}
