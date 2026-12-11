import type { Metadata } from "next";

export const metadata: Metadata = { title: "Внешний источник (заглушка)" };

// Явная страница-заглушка для «оригинального URL» демо-вакансий:
// реальные внешние сайты не используются и не подменяются (ТЗ P0.4).
export default function ExternalSourceStubPage() {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-dashed border-amber-300 bg-amber-50 p-8 text-center">
      <h1 className="text-xl font-semibold text-amber-900">
        Заглушка внешнего источника (демо)
      </h1>
      <p className="mt-2 text-sm text-amber-900">
        В демо-режиме оригинальные внешние ссылки не открываются: источники
        вымышлены. В production здесь происходил бы переход к оригиналу
        источника вакансии — с атрибуцией и без записи этого перехода
        как отклика.
      </p>
    </div>
  );
}
