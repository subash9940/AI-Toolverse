export default function ToolCardSkeleton() {
  return (
    <div className="surface-card rounded-2xl p-5 flex flex-col h-full" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 flex-1">
          <div className="w-11 h-11 rounded-xl skeleton-shimmer shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-28 rounded skeleton-shimmer" />
            <div className="h-3 w-20 rounded skeleton-shimmer" />
          </div>
        </div>
        <div className="w-9 h-9 rounded-lg skeleton-shimmer shrink-0" />
      </div>

      <div className="mt-4 space-y-2 flex-1">
        <div className="h-3.5 w-full rounded skeleton-shimmer" />
        <div className="h-3.5 w-4/5 rounded skeleton-shimmer" />
      </div>

      <div className="mt-4 flex gap-2">
        <div className="h-5 w-16 rounded-md skeleton-shimmer" />
      </div>

      <div className="mt-4 pt-4 border-t border-subtle flex items-center justify-between">
        <div className="h-4 w-14 rounded skeleton-shimmer" />
        <div className="h-7 w-28 rounded-lg skeleton-shimmer" />
      </div>
    </div>
  );
}
