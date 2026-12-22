import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'Nothing found',
  description = 'Try adjusting your search terms or filters.',
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <div className="surface-card rounded-2xl px-6 py-14 text-center flex flex-col items-center justify-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl surface-elevated text-violet-500 dark:text-violet-400 mb-4">
        <Icon className="w-6 h-6" strokeWidth={1.65} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm text-secondary max-w-md leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-primary mt-6 inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link
          to={actionTo}
          className="btn-primary mt-6 inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
