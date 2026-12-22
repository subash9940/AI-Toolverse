import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bookmark, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_LINKS, APP_NAME } from '../utils/constants';

export default function Navbar() {
  const { isDark, toggleTheme, bookmarkCount } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-subtle bg-[#f8f9fb]/95 dark:bg-[#09090d]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo (Crisp Stitch solid primary square + single-color wordmark) */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`${APP_NAME} Home`}
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#4f46e5] dark:bg-[#5946d3] text-white">
            <Sparkles className="w-4 h-4" strokeWidth={2.1} aria-hidden="true" />
          </span>
          <span className="text-[16px] font-semibold tracking-[-0.02em] text-primary">
            {APP_NAME}
          </span>
        </Link>

        {/* Center Single-Line Navigation with Stitch bottom-border active indicator */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-1 text-sm font-medium whitespace-nowrap transition-colors duration-180 border-b-2 ${
                  isActive
                    ? 'text-primary border-[#7c6cf8]'
                    : 'text-secondary border-transparent hover:text-primary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Bookmarks + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <NavLink
            to="/bookmarks"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 rounded-xl border px-3 h-10 text-xs font-medium whitespace-nowrap transition-colors duration-180 ${
                isActive
                  ? 'bg-[#f1f3f7] dark:bg-[#171720] border-[#7c6cf8] text-primary'
                  : 'bg-[#f1f3f7] dark:bg-[#171720] border-subtle hover:border-strong text-primary'
              }`
            }
            aria-label={`Bookmarks (${bookmarkCount} saved)`}
          >
            <Bookmark
              className="w-4 h-4 text-[#7c6cf8]"
              fill={bookmarkCount > 0 ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Bookmarks</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 rounded-full bg-white dark:bg-[#111117] border border-subtle px-1.5 font-mono-meta text-[11px] font-medium text-secondary">
              {bookmarkCount}
            </span>
          </NavLink>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#f1f3f7] dark:bg-[#171720] border border-subtle hover:border-strong text-secondary hover:text-primary transition-all duration-120 active:scale-[0.98] cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#f1f3f7] dark:bg-[#171720] border border-subtle text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#f8f9fb] dark:bg-[#09090d] border-t border-subtle overflow-y-auto p-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-[15px] font-medium transition-colors border ${
                    isActive
                      ? 'bg-[#f1f3f7] dark:bg-[#171720] border-[#7c6cf8]/50 text-primary'
                      : 'border-transparent text-secondary hover:text-primary hover:bg-[#f1f3f7] dark:hover:bg-[#111117]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/bookmarks"
              className={({ isActive }) =>
                `mt-1 flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-colors border ${
                  isActive
                    ? 'bg-[#f1f3f7] dark:bg-[#171720] border-[#7c6cf8]/50 text-primary'
                    : 'border-transparent text-secondary hover:text-primary hover:bg-[#f1f3f7] dark:hover:bg-[#111117]'
                }`
              }
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-[#7c6cf8]" />
                Bookmarks
              </span>
              <span className="font-mono-meta text-xs font-medium rounded-full px-2 py-0.5 bg-white dark:bg-[#111117] border border-subtle text-secondary">
                {bookmarkCount}
              </span>
            </NavLink>
          </nav>

          <div className="mt-6 pt-5 border-t border-subtle px-2">
            <p className="text-xs text-muted leading-relaxed">
              Free public AI tools directory. Bookmarks and theme preferences are saved locally in your browser — no login required.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
