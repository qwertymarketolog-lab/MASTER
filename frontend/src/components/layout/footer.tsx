import Link from "next/link";

// Все ссылки футера ведут на существующие страницы; контакт явно
// обозначен как placeholder (ТЗ, дефект 11).
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-600">
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <nav aria-label="Разделы (футер)">
            <ul className="space-y-1">
              <li>
                <Link href="/jobs" className="hover:text-brand-700">
                  Вакансии
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-700">
                  Услуги и заказы
                </Link>
              </li>
              <li>
                <Link href="/specialists" className="hover:text-brand-700">
                  Специалисты
                </Link>
              </li>
              <li>
                <Link href="/spaces" className="hover:text-brand-700">
                  Пространства
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="hover:text-brand-700">
                  Оборудование
                </Link>
              </li>
            </ul>
          </nav>
          <div className="space-y-1">
            <p className="font-medium text-slate-700">Демо-контакт (placeholder)</p>
            <p>
              support@master.example —{" "}
              <span className="rounded bg-slate-200 px-1 text-xs uppercase">placeholder</span>{" "}
              (адрес не существует)
            </p>
            <p>
              <Link href="/about" className="hover:text-brand-700">
                О платформе и ограничениях демо
              </Link>
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Демонстрационный frontend-каркас. Данные вымышлены; ничего на этой странице
          не является реальным предложением, метрикой или проверенным фактом.
        </p>
      </div>
    </footer>
  );
}
