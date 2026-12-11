import type { Metadata } from "next";
import { demoSpaces } from "@/lib/demo/data";
import { ResourceCard } from "@/components/cards/resource-card";
import { CatalogSection } from "@/components/cards/domain-cards";

export const metadata: Metadata = { title: "Оборудование" };

export default function EquipmentPage() {
  const equipment = demoSpaces.filter((r) => r.kind === "equipment");
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Оборудование (демо)</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Каталог оборудования. Правила использования и обслуживания —
          вымышленные демо-примечания.
        </p>
      </header>
      <CatalogSection title="Оборудование" count={equipment.length}>
        {equipment.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </CatalogSection>
    </div>
  );
}
