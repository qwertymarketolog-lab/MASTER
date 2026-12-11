import type { Metadata } from "next";
import { demoSpecialists } from "@/lib/demo/data";
import { SpecialistCard, CatalogSection } from "@/components/cards/domain-cards";

export const metadata: Metadata = { title: "Специалисты" };

export default function SpecialistsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Специалисты (демо)</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Профили, компетенции и портфолио — вымышленные демо-записи.
          Рейтинги и отзывы не отображаются: непроверенные социальные
          доказательства в демо запрещены.
        </p>
      </header>

      <CatalogSection title="Профили" count={demoSpecialists.length}>
        {demoSpecialists.map((profile) => (
          <SpecialistCard key={profile.id} profile={profile} />
        ))}
      </CatalogSection>
    </div>
  );
}
