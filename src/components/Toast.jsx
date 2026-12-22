import { BookmarkCheck, BookmarkMinus, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-xs w-[calc(100vw-2.5rem)] pointer-events-none"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'removed'
            ? BookmarkMinus
            : toast.variant === 'info'
            ? Info
            : BookmarkCheck;
        const iconColor =
          toast.variant === 'removed'
            ? 'text-zinc-400'
            : toast.variant === 'info'
            ? 'text-blue-400'
            : 'text-violet-400';

        return (
          <div
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex items-center gap-3 rounded-xl border border-strong bg-[#111117] text-[#f4f4f7] px-4 py-3 shadow-xl"
          >
            <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
            <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-zinc-400 hover:text-white transition-colors p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
