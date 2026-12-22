import { X, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { categories } from '../data/categories';
import { PRICING_OPTIONS, SORT_OPTIONS } from '../utils/constants';
import CategoryIcon from './CategoryIcon';

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  selectedPricing,
  onPricingChange,
  sortBy,
  onSortChange,
  categoryCounts = {},
  totalCount = 0,
  hasActiveFilters = false,
  onClearFilters,
  mobileOpen = false,
  onCloseMobile,
}) {
  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-violet-500 dark:text-violet-400" />
          <h2 className="text-sm font-semibold text-primary">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Sort selector (especially convenient on mobile drawer) */}
      <div>
        <label
          htmlFor="sidebar-sort"
          className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2"
        >
          Sort by
        </label>
        <select
          id="sidebar-sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full h-10 rounded-xl border border-subtle bg-white dark:bg-[#171720] px-3 text-sm text-primary focus:border-[#7c6cf8] focus:outline-none cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Pricing filter */}
      <div>
        <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2.5">
          Pricing model
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {PRICING_OPTIONS.map((option) => {
            const active = selectedPricing === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onPricingChange(option)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors duration-180 cursor-pointer ${
                  active
                    ? 'bg-[#4f46e5] dark:bg-[#5946d3] border-[#4f46e5] dark:border-[#5946d3] text-white'
                    : 'border-subtle text-secondary hover:text-primary hover:border-strong surface-elevated'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filter */}
      <div>
        <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2.5">
          Categories
        </h3>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onCloseMobile?.();
              }}
              aria-pressed={selectedCategory === 'all'}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-violet-500/14 text-violet-700 dark:text-violet-300 font-medium'
                  : 'text-secondary hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span>All Categories</span>
              <span className="text-xs text-muted">{totalCount}</span>
            </button>
          </li>
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange(cat.id);
                    onCloseMobile?.();
                  }}
                  aria-pressed={active}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-500/14 text-violet-700 dark:text-violet-300 font-medium'
                      : 'text-secondary hover:text-primary hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <CategoryIcon
                      name={cat.icon}
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-violet-500 dark:text-violet-300' : cat.iconColor
                      }`}
                    />
                    <span className="truncate">{cat.name}</span>
                  </span>
                  <span className="text-xs text-muted shrink-0">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Filter tools"
        className="hidden lg:block w-64 shrink-0 self-start sticky top-24 surface-card rounded-2xl p-5"
      >
        {filterContent}
      </aside>

      {/* Mobile Filter Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter AI tools"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative ml-auto w-full max-w-xs h-full bg-white dark:bg-[#09090d] border-l border-subtle p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-subtle">
              <span className="text-base font-semibold text-primary">Filter & Sort</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterContent}
            <div className="mt-6 pt-4 border-t border-subtle">
              <button
                type="button"
                onClick={onCloseMobile}
                className="btn-primary w-full rounded-xl py-2.5 text-sm font-medium cursor-pointer"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
