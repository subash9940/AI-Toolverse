import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { tools } from '../data/tools';
import { categoryById } from '../data/categories';
import { SORT_OPTIONS } from '../utils/constants';
import { filterAndSortTools, getCategoryCounts } from '../utils/filterTools';
import { useSEO } from '../hooks/useSEO';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import ToolCard from '../components/ToolCard';
import ToolCardSkeleton from '../components/ToolCardSkeleton';
import EmptyState from '../components/EmptyState';

export default function Explore() {
  useSEO({
    title: 'Explore AI Tools',
    description:
      'Browse, search, filter, and sort 60+ real AI tools by category and pricing model (Free, Freemium, Paid).',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const query = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || 'all';
  const selectedPricing = searchParams.get('pricing') || 'All';
  const sortBy = searchParams.get('sort') || 'popular';

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedCategory !== 'all' ||
    selectedPricing !== 'All' ||
    sortBy !== 'popular';

  const categoryCounts = useMemo(() => getCategoryCounts(tools), []);

  const results = useMemo(
    () =>
      filterAndSortTools(tools, {
        query,
        category: selectedCategory,
        pricing: selectedPricing,
        sort: sortBy,
      }),
    [query, selectedCategory, selectedPricing, sortBy]
  );

  // Brief, subtle skeleton transition on category/pricing/sort switch for polished UX
  useEffect(() => {
    setIsTransitioning(true);
    const id = setTimeout(() => setIsTransitioning(false), 120);
    return () => clearTimeout(id);
  }, [selectedCategory, selectedPricing, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-up">
      {/* Page Header */}
      <div className="max-w-2xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary">Explore AI Tools</h1>
        <p className="mt-2 text-sm sm:text-base text-secondary leading-relaxed">
          Search across {tools.length} verified AI tools. Combine category, pricing, and keyword filters to narrow down the right product fast.
        </p>
      </div>

      {/* Main layout: Sidebar + Directory Grid */}
      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar
          selectedCategory={selectedCategory}
          onCategoryChange={(val) => updateParam('category', val, 'all')}
          selectedPricing={selectedPricing}
          onPricingChange={(val) => updateParam('pricing', val, 'All')}
          sortBy={sortBy}
          onSortChange={(val) => updateParam('sort', val, 'popular')}
          categoryCounts={categoryCounts}
          totalCount={tools.length}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearAllFilters}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <div className="flex-1 min-w-0">
          {/* Search + Mobile Filter Trigger + Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1">
              <SearchBar
                value={query}
                onChange={(val) => updateParam('q', val, '')}
                onSubmit={(val) => updateParam('q', val, '')}
                showSuggestionsDropdown={false}
                enableGlobalShortcut
                placeholder="Filter by name, description, feature, or pricing..."
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 h-11 px-4 rounded-2xl border border-strong surface-elevated text-sm font-medium text-primary cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-violet-500" />
                Filters
              </button>

              <div className="relative">
                <label htmlFor="desktop-sort" className="sr-only">
                  Sort tools
                </label>
                <select
                  id="desktop-sort"
                  value={sortBy}
                  onChange={(e) => updateParam('sort', e.target.value, 'popular')}
                  className="h-11 rounded-2xl border border-strong bg-white dark:bg-[#111117] px-3.5 pr-8 text-sm text-primary focus:border-[#7c6cf8] focus:outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count & Active Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 min-h-[32px]">
            <p className="text-sm text-secondary" aria-live="polite">
              Showing <span className="font-semibold text-primary">{results.length}</span>{' '}
              {results.length === 1 ? 'tool' : 'tools'}
              {sortBy === 'popular' && (
                <span className="text-muted text-xs ml-2">(editorial curation order)</span>
              )}
            </p>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => updateParam('category', 'all', 'all')}
                    className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300 cursor-pointer"
                  >
                    {categoryById[selectedCategory]?.name || selectedCategory}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {selectedPricing !== 'All' && (
                  <button
                    type="button"
                    onClick={() => updateParam('pricing', 'All', 'All')}
                    className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300 cursor-pointer"
                  >
                    Pricing: {selectedPricing}
                    <X className="w-3 h-3" />
                  </button>
                )}
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => updateParam('q', '', '')}
                    className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300 cursor-pointer"
                  >
                    “{query.trim()}”
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-primary px-1.5 py-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* Grid / Skeleton / Empty State */}
          {isTransitioning ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: Math.min(results.length || 6, 6) }).map((_, i) => (
                <ToolCardSkeleton key={i} />
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {results.map((tool) => (
                <ToolCard key={tool.id} tool={tool} showFeaturedTag />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching AI tools found"
              description={`We couldn’t find any tools matching your current filters${
                query.trim() ? ` for “${query.trim()}”` : ''
              }. Try broadening your search or clearing active filters.`}
              actionLabel="Clear all filters"
              onAction={clearAllFilters}
            />
          )}
        </div>
      </div>
    </div>
  );
}
