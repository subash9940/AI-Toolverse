import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { APP_NAME } from '../utils/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#4f46e5] dark:bg-[#5946d3] text-white">
                <Sparkles className="w-4 h-4" strokeWidth={2.1} aria-hidden="true" />
              </span>
              <span className="text-[16px] font-semibold tracking-[-0.02em] text-primary">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm text-secondary leading-relaxed max-w-sm">
              A free, open directory for discovering real AI tools across writing, coding, research, design, audio, video, and automation. No accounts, no paywalls, zero clutter.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-secondary hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-secondary hover:text-primary transition-colors">
                  Explore Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-secondary hover:text-primary transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/bookmarks" className="text-secondary hover:text-primary transition-colors">
                  Bookmarks
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary hover:text-primary transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
              Popular Categories
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
              More Topics
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {categories.slice(6, 12).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-12 pt-6 border-t border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {year} {APP_NAME}. Free to explore without login. Bookmarks stay in your browser’s LocalStorage.
          </p>
          <p className="max-w-lg sm:text-right leading-relaxed">
            Disclaimer: {APP_NAME} is an independent directory. Third-party AI tools maintain their own pricing, terms of service, and privacy policies. Verify details on each official site.
          </p>
        </div>
      </div>
    </footer>
  );
}
