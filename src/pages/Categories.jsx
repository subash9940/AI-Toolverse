import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { categories, categoryBySlug } from '../data/categories';
import { tools } from '../data/tools';
import { PRICING_OPTIONS, SORT_OPTIONS } from '../utils/constants';
import { filterAndSortTools, getCategoryCounts } from '../utils/filterTools';
import { useSEO } from '../hooks/useSEO';
import CategoryCard from '../components/CategoryCard';
import CategoryIcon from '../components/CategoryIcon';
import ToolCard from '../components/ToolCard';
import EmptyState from '../components/EmptyState';

export default function Categories() {
  const { slug } = useParams();
  const activeCategory = slug ? categoryBySlug[slug] : null;

  const [pricingFilter, setPricingFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const categoryCounts = useMemo(() => getCategoryCounts(tools), []);

  useSEO({
    title: activeCategory ? activeCategory.name : 'AI Tool Categories',
    description: activeCategory
      ? activeCategory.description
      : 'Browse all 12 AI tool categories including chatbots, writing, image generation, video, coding, productivity, research, design, audio, education, marketing, and automation.',
  });

  const filteredTools = useMemo(() => {
    if (!activeCategory) return [];
    return filterAndSortTools(tools, {
      category: activeCategory.id,
      pricing: pricingFilter,
      sort: sortBy,
    });
  }, [activeCategory, pricingFilter, sortBy]);

  // Unknown category slug state
  if (slug && !activeCategory) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Category not found"
          description="We couldn’t find that category. Explore all 12 AI ToolVerse categories below."
          actionLabel="View All Categories"
          actionTo="/categories"
        />
      </div>
    );
  }

  // Single Category Detail View
  if (activeCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-up">
        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-sm text-secondary hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          All Categories
        </Link>

        {/* Category Header Banner */}
        <div className="surface-card relative rounded-3xl p-6 sm:p-8 overflow-hidden mb-8">
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${activeCategory.accent} opacity-65`}
            aria-hidden="true"
          />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl surface-elevated shrink-0">
                <CategoryIcon
                  name={activeCategory.icon}
                  className={`w-6 h-6 ${activeCategory.iconColor}`}
                />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                  {activeCategory.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-secondary leading-relaxed">
                  {activeCategory.longDescription}
                </p>
              </div>
            </div>

            <span className="self-start md:self-center rounded-full surface-elevated px-3.5 py-1.5 text-xs font-semibold text-primary whitespace-nowrap">
              {categoryCounts[activeCategory.id] || 0} tools listed
            </span>
          </div>
        </div>

        {/* Category Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          {categories.map((cat) => {
            const active = cat.id === activeCategory.id;
            return (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                onClick={() => setPricingFilter('All')}
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#4f46e5] dark:bg-[#5946d3] border-[#4f46e5] dark:border-[#5946d3] text-white'
                    : 'border-subtle surface-elevated text-secondary hover:text-primary hover:border-strong'
                }`}
              >
                {cat.shortName}
              </Link>
            );
          })}
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {PRICING_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setPricingFilter(option)}
                aria-pressed={pricingFilter === option}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  pricingFilter === option
                    ? 'bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300'
                    : 'border-subtle surface-elevated text-secondary hover:text-primary'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted whitespace-nowrap">
              {filteredTools.length} {filteredTools.length === 1 ? 'result' : 'results'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort category tools"
              className="h-9 rounded-xl border border-strong bg-white dark:bg-[#111117] px-3 text-xs font-medium text-primary focus:border-[#7c6cf8] focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} showFeaturedTag />
            ))}
          </div>
        ) : (
          <EmptyState
            title={`No ${pricingFilter} tools in ${activeCategory.name}`}
            description="Try switching the pricing filter back to All to inspect every tool in this category."
            actionLabel="Show all in category"
            onAction={() => setPricingFilter('All')}
          />
        )}
      </div>
    );
  }

  // All Categories Hub View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-up">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary">
          Browse by Category
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-secondary leading-relaxed">
          Explore {categories.length} focused AI categories covering {tools.length} real tools — from everyday writing and coding assistants to specialized research and automation platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            count={categoryCounts[cat.id] || 0}
          />
        ))}
      </div>
    </div>
  );
}
