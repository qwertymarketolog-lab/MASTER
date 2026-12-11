import type { Metadata } from "next";

export const metadata: Metadata = { title: "Доступ запрещён" };

export default function ForbiddenPage() {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-rose-200 bg-rose-50 p-8 text-center">
      <p className="text-sm font-medium text-rose-700">403</p>
      <h1 className="mt-2 text-2xl font-semibold text-rose-900">
        Доступ запрещён
      </h1>
      <p className="mt-2 text-sm text-rose-900">
        У текущей демо-сессии нет полномочий для этого раздела. Это отличается
        от 401 (нет сессии). В production права проверяются на сервере для
        каждой операции и каждого объекта.
      </p>
    </div>
  );
}
