export default function Loading() {
  return (
    <div className="space-y-4" role="status" aria-label="Загрузка раздела">
      <div className="h-6 w-1/3 animate-pulse rounded bg-slate-200" />
      <div className="h-24 w-full animate-pulse rounded bg-slate-100" />
      <div className="h-24 w-full animate-pulse rounded bg-slate-100" />
    </div>
  );
}
