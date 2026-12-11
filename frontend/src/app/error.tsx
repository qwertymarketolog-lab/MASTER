"use client";

// Граница ошибок: рендер-ошибки каталогов и кабинетов не «падают»
// runtime-ошибкой, а показывают понятную страницу (ТЗ, дефект 15).
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-rose-200 bg-rose-50 p-8 text-center">
      <h1 className="text-xl font-semibold text-rose-900">Что-то пошло не так</h1>
      <p className="mt-2 text-sm text-rose-800">
        Произошла непредвиденная ошибка интерфейса. Демо-данные при этом
        не повреждены.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-rose-700">Идентификатор ошибки: {error.digest}</p>
      )}
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded bg-rose-700 px-4 py-2 text-sm font-medium text-white hover:bg-rose-800"
      >
        Повторить
      </button>
    </div>
  );
}
