import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { tools } from '../data/tools';
import { categories, categoryById } from '../data/categories';
import { SUGGESTED_SEARCHES } from '../utils/constants';
import { filterAndSortTools } from '../utils/filterTools';
import ToolLogo from './ToolLogo';
import CategoryIcon from './CategoryIcon';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search AI tools by name, category, or use case...',
  showSuggestionsDropdown = true,
  enableGlobalShortcut = false,
  size = 'md',
  autoFocus = false,
}) {
  const navigate = useNavigate();
  const [internalQuery, setInternalQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const setQuery = (next) => {
    if (!isControlled) setInternalQuery(next);
    if (onChange) onChange(next);
  };

  // Global keyboard shortcut (Cmd/Ctrl+K or '/')
  useEffect(() => {
    if (!enableGlobalShortcut) return;
    const handleKey = (e) => {
      const target = e.target;
      const isTyping =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [enableGlobalShortcut]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const instantResults = useMemo(() => {
    if (!showSuggestionsDropdown || !query.trim()) return [];
    return filterAndSortTools(tools, { query, sort: 'popular' }).slice(0, 6);
  }, [query, showSuggestionsDropdown]);

  const popularCategories = useMemo(() => categories.slice(0, 4), []);

  const submitSearch = (overrideQuery) => {
    const finalQuery = (overrideQuery !== undefined ? overrideQuery : query).trim();
    setIsOpen(false);
    setActiveIndex(-1);
    if (onSubmit) {
      onSubmit(finalQuery);
    } else if (finalQuery) {
      navigate(`/explore?q=${encodeURIComponent(finalQuery)}`);
    } else {
      navigate('/explore');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
      return;
    }

    if (showSuggestionsDropdown && isOpen && instantResults.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % instantResults.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev <= 0 ? instantResults.length - 1 : prev - 1));
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        const chosen = instantResults[activeIndex];
        setIsOpen(false);
        setActiveIndex(-1);
        navigate(`/tools/${chosen.id}`);
        return;
      }
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      submitSearch();
    }
  };

  const isLarge = size === 'lg';

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
        role="search"
        aria-label="Search AI tools"
        className="relative flex items-center"
      >
        <Search
          className={`pointer-events-none absolute left-4 text-muted ${
            isLarge ? 'w-5 h-5' : 'w-4 h-4'
          }`}
          strokeWidth={1.9}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          type="search"
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search AI tools"
          autoComplete="off"
          className={`w-full rounded-2xl border border-strong bg-white dark:bg-[#111117] text-primary placeholder:text-[#64748b] dark:placeholder:text-[#787889] focus:border-[#7c6cf8] focus:ring-0 focus:outline-none transition-colors duration-180 [&::-webkit-search-cancel-button]:hidden ${
            isLarge ? 'h-14 pl-12 pr-28 text-[14px]' : 'h-11 pl-11 pr-20 text-sm'
          }`}
        />

        <div className="absolute right-3 flex items-center gap-2">
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-muted hover:text-primary hover:bg-[#f1f3f7] dark:hover:bg-[#171720] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {enableGlobalShortcut && !query && (
            <kbd className="hidden sm:inline-flex items-center justify-center rounded-md border border-subtle bg-[#f1f3f7] dark:bg-[#171720] px-2 py-0.5 font-mono-meta text-[12px] font-medium text-[#64748b] dark:text-[#a1a1b0] select-none">
              /
            </kbd>
          )}

          {isLarge && (
            <button
              type="submit"
              className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 h-9 text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              Search
            </button>
          )}
        </div>
      </form>

      {/* Instant Dropdown */}
      {showSuggestionsDropdown && isOpen && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-2xl border border-strong bg-white dark:bg-[#111117] shadow-2xl overflow-hidden">
          {query.trim() ? (
            instantResults.length > 0 ? (
              <div className="p-2">
                <div className="px-3 py-1.5 text-[11px] font-medium text-muted uppercase tracking-wider">
                  Instant matches
                </div>
                <ul role="listbox">
                  {instantResults.map((tool, index) => {
                    const active = index === activeIndex;
                    return (
                      <li key={tool.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => {
                            setIsOpen(false);
                            navigate(`/tools/${tool.id}`);
                          }}
                          className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-violet-500/12 text-primary'
                              : 'hover:bg-black/5 dark:hover:bg-white/5'
                          }`}
                        >
                          <ToolLogo tool={tool} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-primary truncate">
                                {tool.name}
                              </span>
                              <span className="text-[11px] text-muted truncate">
                                {categoryById[tool.category]?.shortName}
                              </span>
                            </div>
                            <p className="text-xs text-secondary truncate">
                              {tool.shortDescription}
                            </p>
                          </div>
                          <CornerDownLeft className="w-3.5 h-3.5 text-muted shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => submitSearch()}
                  className="mt-1 w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-violet-600 dark:text-violet-300 hover:bg-violet-500/10 transition-colors cursor-pointer border-t border-subtle"
                >
                  <span>View all results for “{query.trim()}”</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="p-6 text-center">
                <p className="text-sm font-medium text-primary">
                  No direct matches for “{query.trim()}”
                </p>
                <p className="mt-1 text-xs text-secondary">
                  Try searching for broader terms like “video”, “coding”, “free”, or “research”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  className="mt-3 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            )
          ) : (
            <div className="p-4 space-y-4">
              <div>
                <p className="text-[11px] font-medium text-muted uppercase tracking-wider px-1 mb-2">
                  Suggested searches
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        submitSearch(term);
                      }}
                      className="rounded-lg border border-subtle surface-elevated px-2.5 py-1 text-xs font-medium text-secondary hover:text-primary hover:border-strong transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-medium text-muted uppercase tracking-wider px-1 mb-2">
                  Popular categories
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {popularCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/categories/${cat.slug}`);
                      }}
                      className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-secondary hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <CategoryIcon name={cat.icon} className={`w-4 h-4 ${cat.iconColor}`} />
                      <span className="truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
