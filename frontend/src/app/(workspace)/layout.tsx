// Layout рабочего пространства: боковая навигация кабинетов.
// На мобильных устройствах навигация превращается в компактное меню
// (ТЗ, раздел 7). Проверки доступа самих страниц — в страницах кабинетов.
import { WorkspaceNav } from "@/components/layout/workspace-nav";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside className="lg:sticky lg:top-4 lg:self-start">
        {/* Атрибут open: на десктопе список всегда развёрнут,
            на мобильных его можно свернуть тапом по заголовку. */}
        <details className="rounded border border-slate-200 bg-white p-3" open>
          <summary className="cursor-pointer text-sm font-medium text-slate-700 lg:hidden">
            Навигация кабинетов
          </summary>
          <div className="mt-3">
            <WorkspaceNav />
          </div>
        </details>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
