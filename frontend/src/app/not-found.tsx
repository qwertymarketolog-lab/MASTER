import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center">
      <p className="text-sm font-medium text-slate-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">Страница не найдена</h1>
      <p className="mt-2 text-sm text-slate-600">
        Маршрута не существует, либо кабинет с таким ключом не предусмотрен.
        В демо-режиме это корректное поведение, а не ошибка приложения.
      </p>
      <div className="mt-4 flex justify-center gap-4 text-sm">
        <Link className="text-brand-700 underline" href="/">
          На главную
        </Link>
        <Link className="text-brand-700 underline" href="/jobs">
          К вакансиям
        </Link>
      </div>
    </div>
  );
}
