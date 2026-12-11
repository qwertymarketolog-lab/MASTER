import Link from "next/link";

const directions = [
  {
    href: "/jobs",
    title: "Работа",
    description:
      "Каталог вакансий от официальных и иных разрешённых источников. Каждая карточка показывает источник и статус актуальности.",
  },
  {
    href: "/services",
    title: "Услуги и заказы",
    description:
      "Отдельные предложения услуг и отдельные запросы/заказы — разные домены, не сводятся в одну таблицу.",
  },
  {
    href: "/specialists",
    title: "Профессиональная деятельность",
    description:
      "Профили, компетенции, портфолио. Подтверждения и рейтинги в демо не показываются: они не проверялись.",
  },
  {
    href: "/spaces",
    title: "Пространства и оборудование",
    description:
      "Каталог ресурсов. Бронирование отключено и объяснено: сервера бронирования на демо-этапе нет.",
  },
  {
    href: "/equipment",
    title: "Оборудование",
    description:
      "Демонстрационный каталог оборудования с правилами использования (вымышленными).",
  },
  {
    href: "/about",
    title: "О платформе",
    description:
      "Что уже отражено в каркасе, а что сознательно не реализовано на демо-этапе.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="rounded-lg bg-gradient-to-br from-brand-50 to-white p-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          MASTER — единая инфраструктура идентичности, компетенций и доверия
        </h1>
        <p className="mt-3 max-w-2xl text-slate-700">
          Это демонстрационный frontend-каркас. Он отражает согласованную
          архитектуру платформы, но демо-функции не выполняют реальных операций:
          без сервера, платежей и проверок.{" "}
          <Link className="text-brand-700 underline" href="/about">
            Подробности и ограничения
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/jobs"
            className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Каталог вакансий
          </Link>
          <Link
            href="/login"
            className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Демо-вход в кабинеты
          </Link>
        </div>
      </section>

      <section aria-labelledby="directions" className="mt-8">
        <h2 id="directions" className="text-lg font-semibold text-slate-900">
          Основные направления
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {directions.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-brand-400"
            >
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
