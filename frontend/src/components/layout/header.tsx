import Link from "next/link";

const mainDirections = [
  { href: "/jobs", label: "Вакансии" },
  { href: "/services", label: "Услуги и заказы" },
  { href: "/specialists", label: "Специалисты" },
  { href: "/spaces", label: "Пространства" },
  { href: "/equipment", label: "Оборудование" },
  { href: "/about", label: "О платформе" },
];

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="rounded bg-brand-600 px-2 py-1 text-sm text-white" aria-hidden>
            M
          </span>
          MASTER
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-500">
            demo
          </span>
        </Link>

        <nav aria-label="Основные направления" className="order-3 w-full sm:order-2 sm:w-auto">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
            {mainDirections.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-brand-700" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <form
          action="/jobs"
          method="get"
          className="order-4 flex flex-1 items-center gap-2 sm:order-3 sm:max-w-xs"
          role="search"
        >
          <label className="sr-only" htmlFor="global-search">
            Поиск по вакансиям
          </label>
          <input
            id="global-search"
            name="q"
            type="search"
            placeholder="Поиск вакансий (демо)"
            className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
          />
          <button type="submit" className="rounded bg-slate-800 px-3 py-1.5 text-sm text-white">
            Искать
          </button>
        </form>

        <div className="order-2 ml-auto flex items-center gap-3 text-sm sm:order-4">
          <Link className="text-slate-700 hover:text-brand-700" href="/login">
            Вход
          </Link>
          <Link
            className="rounded border border-brand-600 px-3 py-1.5 font-medium text-brand-700 hover:bg-brand-50"
            href="/workspace"
          >
            Рабочее пространство
          </Link>
        </div>
      </div>
    </header>
  );
}
