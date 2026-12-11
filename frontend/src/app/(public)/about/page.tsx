import type { Metadata } from "next";

export const metadata: Metadata = { title: "О платформе" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">О платформе MASTER (демо-каркас)</h1>
        <p className="mt-2 text-sm text-slate-700">
          MASTER — единая инфраструктура идентичности, компетенций, доверия
          и доступа к возможностям. Это не просто доска вакансий и не
          универсальный агрегатор заказов. Данный сайт — демонстрационный
          frontend-каркас до подключения backend.
        </p>
      </header>

      <section aria-labelledby="implemented">
        <h2 id="implemented" className="text-lg font-semibold">
          Что отражено в каркасе
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Пять основных направлений интерфейса: работа, услуги и заказы, пространства и оборудование, профессиональная деятельность, проекты и участие.</li>
          <li>Раздельные доменные сущности: Vacancy, ServiceOffer, ServiceRequest, SpaceResource и другие — без универсального «Opportunity».</li>
          <li>Модель агрегатора вакансий: источник, права, даты получения и проверки, статус актуальности, вычисляемый от даты проверки.</li>
          <li>Матрица доступа «роль → кабинет» как UX-ограничение с разделением 401/403.</li>
          <li>Кабинеты: участника, работодателя, мастера, заказчика, владельца ресурсов, административный.</li>
        </ul>
      </section>

      <section aria-labelledby="not-implemented">
        <h2 id="not-implemented" className="text-lg font-semibold">
          Что сознательно НЕ реализовано
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Серверная аутентификация, сессии, реальные пароли, платёжный контур.</li>
          <li>Реальное бронирование, отклики, внутренний ATS, модерация, сбор персональных данных.</li>
          <li>Скрейпинг, обход CAPTCHA или доступ к внешним источникам без подтверждённых прав: источники со статусом NOT_VERIFIED не попадают в выдачу.</li>
          <li>Рейтинги, отзывы и «проверенные» статусы: непроверенные социальные доказательства не показываются.</li>
        </ul>
      </section>

      <section aria-labelledby="demo-data" className="rounded border border-amber-200 bg-amber-50 p-4">
        <h2 id="demo-data" className="text-lg font-semibold text-amber-900">
          Про данные
        </h2>
        <p className="mt-2 text-sm text-amber-900">
          Все названия организаций, источников, лиц, статусы и метки на этом
          сайте — вымышленные демонстрационные значения. Ни один статус
          («источник активен», «проверка давняя» и т. п.) не является
          подтверждённым фактом о реальном мире.
        </p>
      </section>
    </div>
  );
}
