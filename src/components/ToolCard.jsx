import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, ArrowUpRight } from 'lucide-react';
import { categoryById } from '../data/categories';
import { useApp } from '../context/AppContext';
import { getPricingBadgeClasses } from '../utils/formatters';
import ToolLogo from './ToolLogo';

export default function ToolCard({ tool, showFeaturedTag = false }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(tool.id);
  const category = categoryById[tool.category];

  return (
    <article className="surface-card group relative flex flex-col rounded-2xl p-5 h-full">
      {/* Top row: Logo, Name/Category, Bookmark */}
      <div className="flex items-start justify-between gap-3">
        <Link
          to={`/tools/${tool.id}`}
          className="flex items-center gap-3.5 min-w-0 focus:outline-none"
        >
          <ToolLogo tool={tool} size="md" />
          <div className="min-w-0">
            <h3 className="text-[15.5px] font-semibold text-primary truncate group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors">
              {tool.name}
            </h3>
            <p className="text-xs text-muted truncate mt-0.5">
              {category?.name || 'AI Tool'}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => toggleBookmark(tool.id)}
          aria-label={saved ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
          aria-pressed={saved}
          title={saved ? 'Remove bookmark' : 'Save bookmark'}
          className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-120 active:scale-[0.98] cursor-pointer ${
            saved
              ? 'bg-[#7c6cf8]/15 border-[#7c6cf8]/50 text-[#7c6cf8] dark:text-[#8d7fff]'
              : 'bg-[#f1f3f7] dark:bg-[#171720] border-subtle text-muted hover:text-primary hover:border-strong'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.85} />
        </button>
      </div>

      {/* Description */}
      <Link to={`/tools/${tool.id}`} className="mt-4 flex-1 focus:outline-none">
        <p className="text-sm text-secondary leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </Link>

      {/* Meta badges */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11.5px] font-medium ${getPricingBadgeClasses(
            tool.pricing
          )}`}
        >
          {tool.pricing}
        </span>
        {showFeaturedTag && tool.editorsPick && (
          <span className="inline-flex items-center rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[11.5px] font-medium text-violet-600 dark:text-violet-300">
            Editor’s Pick
          </span>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-4 border-t border-subtle flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.id}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary transition-colors whitespace-nowrap"
        >
          Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>

        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
        >
          Visit Website
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
