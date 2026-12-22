import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import SearchBar from '../components/SearchBar';

export default function NotFound() {
  useSEO({
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist on AI ToolVerse.',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center animate-fade-up">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl surface-elevated text-violet-500 dark:text-violet-400 mb-6">
        <Compass className="w-7 h-7" strokeWidth={1.6} />
      </div>
      <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 mb-2">
        404 — Page not found
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold text-primary">
        We couldn’t locate that page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
        The link may be outdated or mistyped. Search for an AI tool below or head back to the directory.
      </p>

      <div className="mt-8 text-left">
        <SearchBar size="lg" placeholder="Search AI tools..." />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/explore"
          className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-medium"
        >
          Explore Tools
        </Link>
      </div>
    </div>
  );
}
