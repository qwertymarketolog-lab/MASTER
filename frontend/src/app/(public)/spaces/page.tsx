import type { Metadata } from "next";
import { demoSpaces } from "@/lib/demo/data";
import { ResourceCard } from "@/components/cards/resource-card";
import { CatalogSection } from "@/components/cards/domain-cards";

export const metadata: Metadata = { title: "Пространства" };

export default function SpacesPage() {
  const spaces = demoSpaces.filter((r) => r.kind === "space" || r.kind === "workplace");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Пространства (демо)</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Каталог помещений и рабочих мест. Бронирование отключено с пояснением:
          сервера бронирования на демо-этапе нет.
        </p>
      </header>
      <CatalogSection title="Помещения и рабочие места" count={spaces.length}>
        {spaces.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </CatalogSection>
    </div>
  );
}
