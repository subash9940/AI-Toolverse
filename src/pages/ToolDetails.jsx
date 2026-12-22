import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lightbulb,
  Share2,
} from 'lucide-react';
import { tools, toolById } from '../data/tools';
import { categoryById } from '../data/categories';
import { getRelatedTools } from '../utils/filterTools';
import { formatAddedDate, getDisplayDomain, getPricingBadgeClasses } from '../utils/formatters';
import { useApp } from '../context/AppContext';
import { useSEO } from '../hooks/useSEO';
import ToolLogo from '../components/ToolLogo';
import ToolCard from '../components/ToolCard';
import CategoryIcon from '../components/CategoryIcon';
import EmptyState from '../components/EmptyState';

export default function ToolDetails() {
  const { id } = useParams();
  const tool = toolById[id];
  const category = tool ? categoryById[tool.category] : null;
  const { isBookmarked, toggleBookmark, showToast } = useApp();

  useSEO({
    title: tool ? tool.name : 'Tool Not Found',
    description: tool
      ? `${tool.name} (${tool.pricing}) — ${tool.shortDescription}`
      : 'The requested AI tool could not be found in AI ToolVerse.',
  });

  const relatedTools = useMemo(() => getRelatedTools(tools, tool, 3), [tool]);

  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="AI tool not found"
          description="We couldn’t find that listing. It may have been moved or the link may be misspelled."
          actionLabel="Back to Explore Tools"
          actionTo="/explore"
        />
      </div>
    );
  }

  const saved = isBookmarked(tool.id);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(`Copied link to ${tool.name}`, 'info');
    } catch {
      showToast('Copy unavailable in this browser context', 'info');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-up">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Explore Tools
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              to={`/categories/${category.slug}`}
              className="hover:text-primary transition-colors"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-primary font-medium">{tool.name}</span>
      </nav>

      {/* Main Overview Card */}
      <section className="surface-card rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <ToolLogo tool={tool} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl sm:text-4xl font-bold text-primary">{tool.name}</h1>
                <span
                  className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${getPricingBadgeClasses(
                    tool.pricing
                  )}`}
                >
                  {tool.pricing}
                </span>
                {tool.editorsPick && (
                  <span className="inline-flex items-center rounded-md border border-violet-500/30 bg-violet-500/12 px-2.5 py-0.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                    Editor’s Pick
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm text-secondary">
                {category && (
                  <Link
                    to={`/categories/${category.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-violet-500 transition-colors"
                  >
                    <CategoryIcon name={category.icon} className={`w-4 h-4 ${category.iconColor}`} />
                    {category.name}
                  </Link>
                )}
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Globe className="w-4 h-4" />
                  {getDisplayDomain(tool.url)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Calendar className="w-4 h-4" />
                  Added {formatAddedDate(tool.addedDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-medium whitespace-nowrap"
            >
              Visit Official Website
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => toggleBookmark(tool.id)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 h-11 text-sm font-medium transition-all duration-120 active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                saved
                  ? 'border-[#7c6cf8]/60 bg-[#7c6cf8]/15 text-[#4f46e5] dark:text-[#8d7fff]'
                  : 'btn-secondary'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={`Copy share link for ${tool.name}`}
              title="Copy link"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-strong surface-elevated text-secondary hover:text-primary transition-colors active:scale-[0.98] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Full Description */}
        <div className="mt-8 pt-7 border-t border-subtle">
          <h2 className="text-lg font-semibold text-primary">Overview</h2>
          <p className="mt-3 text-base text-secondary leading-relaxed max-w-3xl">
            {tool.description}
          </p>

          {tool.pricingNote && (
            <div className="mt-5 rounded-2xl surface-elevated p-4 flex items-start gap-3 max-w-3xl">
              <AlertCircle className="w-4.5 h-4.5 text-violet-500 dark:text-violet-400 shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed">
                <span className="font-semibold text-primary">Pricing model ({tool.pricing}): </span>
                <span className="text-secondary">{tool.pricingNote}</span>
                {tool.pricingNeedsVerification && (
                  <span className="block mt-1 text-xs text-muted">
                    Note: Plan availability and free allowances change frequently — please verify current pricing directly on the official website.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Features & Use Cases Grid */}
        <div className="mt-8 pt-7 border-t border-subtle grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold text-primary mb-4">Main Features</h2>
            <ul className="space-y-3">
              {(tool.features || []).map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-secondary leading-relaxed">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-primary mb-4">Best Use Cases</h2>
            <ul className="space-y-3">
              {(tool.useCases || []).map((useCase) => (
                <li key={useCase} className="flex items-start gap-2.5 text-sm text-secondary leading-relaxed">
                  <Lightbulb className="w-4.5 h-4.5 text-violet-500 dark:text-violet-400 shrink-0 mt-0.5" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-primary">
                Related {category?.name || 'AI Tools'}
              </h2>
              <p className="mt-1 text-sm text-secondary">
                Similar alternatives you might want to compare.
              </p>
            </div>
            {category && (
              <Link
                to={`/categories/${category.slug}`}
                className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
              >
                View category
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
