import type { Metadata } from "next";
import { demoServiceOffers, demoServiceRequests } from "@/lib/demo/data";
import { ServiceOfferCard, ServiceRequestCard, CatalogSection } from "@/components/cards/domain-cards";

export const metadata: Metadata = { title: "Услуги и заказы" };

export default function ServicesPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Услуги и заказы (демо)</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Предложение услуги (исполнитель) и запрос на услугу (заказчик) —
          самостоятельные доменные сущности. Они не сводятся к вакансиям и
          не имеют общего «универсального статуса».
        </p>
      </header>

      <CatalogSection title="Предложения услуг" count={demoServiceOffers.length}>
        {demoServiceOffers.map((offer) => (
          <ServiceOfferCard key={offer.id} offer={offer} />
        ))}
      </CatalogSection>

      <CatalogSection title="Запросы на услуги" count={demoServiceRequests.length}>
        {demoServiceRequests.map((request) => (
          <ServiceRequestCard key={request.id} request={request} />
        ))}
      </CatalogSection>
    </div>
  );
}
