import { NextRequest, NextResponse } from "next/server";

// Middleware проверяет ВСЕ защищённые зоны (ТЗ, дефект 2), а не только /admin.
// ВАЖНО: это UX-проверка демо-cookie, не авторизация. Реальные права
// в production обязан проверять сервер/API для каждой операции и объекта.

const SESSION_COOKIE_NAME = "master_demo_session";

/** Маршруты демо-кабинетов — единый список защищённой зоны. */
const PROTECTED_PREFIXES = [
  "/account",
  "/employer",
  "/master",
  "/customer",
  "/owner",
  "/admin",
  "/workspace",
];

function isProtected(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtected(pathname)) {
    return NextResponse.next();
  }

  const demoCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  // 401 (нет действующей демо-сессии) → перенаправляем на вход.
  // Проверка ролей (403) выполняется на уровне страницы: middleware не
  // является механизмом авторизации.
  if (!demoCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/account/:path*",
    "/employer/:path*",
    "/master/:path*",
    "/customer/:path*",
    "/owner/:path*",
    "/admin/:path*",
    "/workspace/:path*",
  ],
};
