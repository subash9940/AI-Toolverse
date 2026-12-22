import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  Clock,
  Globe,
  LockOpen,
  ShieldCheck,
  Star,
} from 'lucide-react';
import heroVisual from '../assets/hero-visual.jpg';
import { tools } from '../data/tools';
import { categories, categoryById } from '../data/categories';
import { getCategoryCounts } from '../utils/filterTools';
import { formatAddedDate, getPricingBadgeClasses } from '../utils/formatters';
import { useSEO } from '../hooks/useSEO';
import SearchBar from '../components/SearchBar';
import ToolCard from '../components/ToolCard';
import ToolLogo from '../components/ToolLogo';
import CategoryCard from '../components/CategoryCard';

const WHY_ITEMS = [
  {
    icon: LockOpen,
    title: 'Zero Login Required',
    description:
      'Open the site and immediately search, filter, and visit tools. No accounts, popups, or signup walls.',
  },
  {
    icon: ShieldCheck,
    title: 'Curated & Honest',
    description:
      'Every listing points to a real official website with transparent Free, Freemium, or Paid labels.',
  },
  {
    icon: BookmarkCheck,
    title: 'Private Bookmarks',
    description:
      'Save your favorite tools right inside your browser’s LocalStorage. Your list stays private on your device.',
  },
  {
    icon: Globe,
    title: 'Fast & Free Forever',
    description:
      'Pure lightweight static web app designed to load quickly across desktop, tablet, and mobile connections.',
  },
];

export default function Home() {
  useSEO({
    title: null,
    description:
      'Discover, search, filter, and bookmark 60+ real AI tools across 12 categories. Completely free, no login required.',
  });

  const categoryCounts = useMemo(() => getCategoryCounts(tools), []);

  const featuredTools = useMemo(
    () => tools.filter((t) => t.featured).sort((a, b) => b.popularity - a.popularity).slice(0, 6),
    []
  );

  const popularCategories = useMemo(() => categories.slice(0, 6), []);

  const recentlyAdded = useMemo(
    () =>
      [...tools]
        .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
        .slice(0, 6),
    []
  );

  const editorsPicks = useMemo(
    () =>
      tools
        .filter((t) => t.editorsPick && !featuredTools.slice(0, 4).some((f) => f.id === t.id))
        .slice(0, 4),
    [featuredTools]
  );

  const totalFree = useMemo(
    () => tools.filter((t) => t.pricing === 'Free').length,
    []
  );

  return (
    <div className="animate-fade-up">
      {/* 1. HERO SECTION (Google Stitch Asymmetric Split Hero) */}
      <section className="hero-ambient border-b border-subtle">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 rounded-full surface-elevated px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true" />
                <span className="font-mono-meta text-xs font-medium text-secondary">
                  {tools.length} curated tools · {categories.length} categories
                </span>
              </div>

              <h1 className="text-[32px] leading-[38px] tracking-[-0.6px] md:text-[52px] md:leading-[58px] md:tracking-[-1.3px] font-bold text-primary text-balance max-w-2xl">
                Discover the Best AI Tools for Everything.
              </h1>

              <p className="text-[16px] leading-[26px] text-secondary max-w-[60ch] text-pretty">
                A free, open, zero-login directory of curated AI software — filter by category, compare transparent pricing, and bookmark locally.
              </p>

              {/* Prominent 56px Search Bar */}
              <div className="w-full max-w-xl">
                <SearchBar
                  size="lg"
                  enableGlobalShortcut
                  placeholder={`Search ${tools.length} AI tools by name, category, or use case...`}
                />
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/explore"
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium whitespace-nowrap"
                >
                  Explore Tools
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium whitespace-nowrap"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Right Visual (5 cols): Framed Smoked-Glass Monolith */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-subtle bg-[#09090d]">
                <img
                  src={heroVisual}
                  alt="Abstract dark smoked-glass monoliths catching subtle violet and blue light"
                  className="w-full h-auto aspect-[4/3] object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED AI TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Featured AI Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-secondary">
              Standout platforms trusted daily by creators, developers, and teams.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
          >
            View all {tools.length} tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Popular Categories
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-secondary">
              Jump straight into the workflow you want to upgrade.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
          >
            All {categories.length} categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              count={categoryCounts[cat.id] || 0}
            />
          ))}
        </div>
      </section>

      {/* 4. RECENTLY ADDED TOOLS (Compact editorial list grid for visual rhythm) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Recently Added
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-secondary">
              Fresh additions to the directory sorted by date added.
            </p>
          </div>
          <Link
            to="/explore?sort=recent"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
          >
            Sort by newest
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="surface-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {recentlyAdded.map((tool) => {
              const cat = categoryById[tool.category];
              return (
                <Link
                  key={tool.id}
                  to={`/tools/${tool.id}`}
                  className="group flex items-center gap-4 p-4 sm:p-5 hover:bg-black/[0.025] dark:hover:bg-white/[0.03] transition-colors border-b border-subtle last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 md:odd:border-r md:odd:border-subtle"
                >
                  <ToolLogo tool={tool} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-primary group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors truncate">
                        {tool.name}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10.5px] font-medium ${getPricingBadgeClasses(
                          tool.pricing
                        )}`}
                      >
                        {tool.pricing}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-secondary truncate">
                      {tool.shortDescription}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 text-[11.5px] text-muted">
                      <span>{cat?.shortName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Added {formatAddedDate(tool.addedDate)}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-violet-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EDITOR'S PICKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary">
            Editor’s Picks
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-secondary">
            Focused, high-utility tools worth keeping in your permanent workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {editorsPicks.map((tool) => {
            const cat = categoryById[tool.category];
            return (
              <div
                key={tool.id}
                className="surface-card rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start"
              >
                <ToolLogo tool={tool} size="lg" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold text-primary">{tool.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-300">
                      <Star className="w-3 h-3 fill-current" />
                      Pick
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${getPricingBadgeClasses(
                        tool.pricing
                      )}`}
                    >
                      {tool.pricing}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-secondary leading-relaxed">
                    {tool.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                    <span className="text-muted">{cat?.name}</span>
                    <Link
                      to={`/tools/${tool.id}`}
                      className="inline-flex items-center gap-1 font-medium text-violet-600 dark:text-violet-400 hover:underline"
                    >
                      Inspect details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. WHY AI TOOLVERSE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                Built for calm, uncluttered discovery
              </h2>
              <p className="mt-2 text-sm sm:text-base text-secondary leading-relaxed">
                No sponsored popups, no newsletter gates, and no fake live counters. Just well-organized information about real AI software.
              </p>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <div>
                <div className="font-mono-meta text-2xl font-bold text-primary">{tools.length}</div>
                <div className="text-xs text-muted">Curated Tools</div>
              </div>
              <div className="h-8 w-px bg-[#e2e8f0] dark:bg-[#262632]" aria-hidden="true" />
              <div>
                <div className="font-mono-meta text-2xl font-bold text-primary">{categories.length}</div>
                <div className="text-xs text-muted">Categories</div>
              </div>
              <div className="h-8 w-px bg-[#e2e8f0] dark:bg-[#262632]" aria-hidden="true" />
              <div>
                <div className="font-mono-meta text-2xl font-bold text-primary">{totalFree}</div>
                <div className="text-xs text-muted">Completely Free</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_ITEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl surface-elevated p-5 flex flex-col gap-3"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-400">
                  <Icon className="w-4.5 h-4.5" strokeWidth={1.85} aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-primary">{title}</h3>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
