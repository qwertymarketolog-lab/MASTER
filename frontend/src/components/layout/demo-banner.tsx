// Баннер демо-режима: выводится на каждой странице (ТЗ P0.1).
export function DemoBanner() {
  return (
    <div
      role="note"
      aria-label="Предупреждение о демо-режиме"
      className="w-full bg-amber-100 text-amber-900 border-b border-amber-200 px-4 py-2 text-center text-xs sm:text-sm font-medium"
    >
      Демо-режим: данные и сессии вымышлены, серверной аутентификации и
      реальных операций нет. Интерфейс не является production-системой.
    </div>
  );
}
