import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2 } from 'lucide-react';
import { toolById } from '../data/tools';
import { useApp } from '../context/AppContext';
import { useSEO } from '../hooks/useSEO';
import ToolCard from '../components/ToolCard';
import EmptyState from '../components/EmptyState';

export default function Bookmarks() {
  useSEO({
    title: 'Bookmarks',
    description:
      'Your locally saved AI tools stored privately in your browser via LocalStorage. No account needed.',
  });

  const { bookmarkIds, clearBookmarks } = useApp();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const savedTools = useMemo(
    () => bookmarkIds.map((id) => toolById[id]).filter(Boolean),
    [bookmarkIds]
  );

  const handleConfirmClear = () => {
    clearBookmarks();
    setConfirmingClear(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-primary">Your Bookmarks</h1>
          <p className="mt-2 text-sm sm:text-base text-secondary leading-relaxed">
            {savedTools.length > 0
              ? `You have ${savedTools.length} saved ${
                  savedTools.length === 1 ? 'tool' : 'tools'
                } stored privately in this browser’s LocalStorage.`
              : 'Save AI tools you want to revisit. Everything is stored locally on your device — no account required.'}
          </p>
        </div>

        {savedTools.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmingClear ? (
              <>
                <span className="text-xs text-muted mr-1">Clear all?</span>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
                >
                  Yes, clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="rounded-xl border border-strong surface-elevated text-secondary hover:text-primary px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-strong surface-elevated hover:border-rose-500/40 hover:text-rose-500 text-secondary px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Saved Grid or Empty State */}
      {savedTools.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="mt-10 rounded-2xl surface-elevated p-4 text-xs text-muted flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>
              Tip: Bookmarks persist across refreshes in this browser, but won’t automatically sync to other devices since AI ToolVerse uses no user accounts.
            </span>
            <Link
              to="/explore"
              className="font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
            >
              Add more tools
            </Link>
          </div>
        </>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="No bookmarked tools yet"
          description="Click the bookmark icon on any AI tool card or detail page to save it here for quick access later."
          actionLabel="Explore AI Tools"
          actionTo="/explore"
        />
      )}
    </div>
  );
}
