import type { SpaceResource } from "@/types";
import { DemoMark, StatusBadge } from "@/components/feedback/status-badge";

const availabilityLabels: Record<SpaceResource["availability"], string> = {
  bookable_demo: "демо-доступно",
  restricted: "доступ ограничен",
  unavailable: "недоступно",
};

const availabilityTones = {
  bookable_demo: "green",
  restricted: "amber",
  unavailable: "red",
} as const;

const kindLabels: Record<SpaceResource["kind"], string> = {
  space: "помещение",
  equipment: "оборудование",
  workplace: "рабочее место",
};

export function ResourceCard({ resource }: { resource: SpaceResource }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-base font-semibold text-slate-900">{resource.name}</h3>
        <DemoMark />
      </div>
      <ul className="mt-2 flex flex-wrap gap-2 text-xs">
        <li>
          <StatusBadge tone="neutral">{kindLabels[resource.kind]}</StatusBadge>
        </li>
        <li>
          <StatusBadge tone={availabilityTones[resource.availability]}>
            {availabilityLabels[resource.availability]}
          </StatusBadge>
        </li>
      </ul>
      <p className="mt-2 text-sm text-slate-700">{resource.capacityNote}</p>
      <p className="mt-1 text-xs text-slate-500">{resource.rulesNote}</p>

      <div className="mt-3">
        {resource.availability === "unavailable" ? (
          <p className="text-xs text-slate-500">Бронирование недоступно (демо-ограничение).</p>
        ) : (
          // Кнопка бронирования отключена и объясняет причину (ТЗ, дефект 7):
          // полноценного flow нет, имитировать бронирование запрещено.
          <>
            <button
              type="button"
              disabled
              aria-describedby={`booking-note-${resource.id}`}
              className="cursor-not-allowed rounded bg-slate-200 px-3 py-1.5 text-sm text-slate-500"
            >
              Забронировать
            </button>
            <p id={`booking-note-${resource.id}`} className="mt-1 text-xs text-slate-500">
              Действие отключено: в демо-режиме нет сервера бронирования, реальное
              бронирование не выполняется.
            </p>
          </>
        )}
      </div>
    </article>
  );
}
