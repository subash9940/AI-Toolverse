import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryIcon from './CategoryIcon';

export default function CategoryCard({ category, count = 0 }) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="surface-card group relative flex flex-col rounded-2xl p-5 overflow-hidden h-full"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${category.accent} opacity-50 group-hover:opacity-85 transition-opacity`}
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-3">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl surface-elevated">
          <CategoryIcon name={category.icon} className={`w-5 h-5 ${category.iconColor}`} />
        </div>
        <span className="font-mono-meta text-xs font-medium text-secondary rounded-full px-2.5 py-0.5 surface-elevated whitespace-nowrap">
          {count} {count === 1 ? 'tool' : 'tools'}
        </span>
      </div>

      <h3 className="relative mt-4 text-base font-semibold text-primary group-hover:text-[#4f46e5] dark:group-hover:text-[#8d7fff] transition-colors">
        {category.name}
      </h3>
      <p className="relative mt-1.5 text-sm text-secondary leading-relaxed line-clamp-2 flex-1">
        {category.description}
      </p>

      <div className="relative mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent-link">
        Explore category
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
