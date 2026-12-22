import { categoryById } from '../data/categories.js';

/**
 * Filters and sorts the AI tools dataset cleanly in-memory.
 */
export function filterAndSortTools(
  allTools,
  { query = '', category = 'all', pricing = 'All', sort = 'popular' } = {}
) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = allTools.filter((tool) => {
    if (category && category !== 'all' && tool.category !== category) {
      return false;
    }

    if (pricing && pricing !== 'All' && tool.pricing !== pricing) {
      return false;
    }

    if (normalizedQuery) {
      const catName = categoryById[tool.category]?.name?.toLowerCase() || '';
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.description,
        tool.pricing,
        catName,
        ...(tool.features || []),
        ...(tool.useCases || []),
      ]
        .join(' ')
        .toLowerCase();

      // Match every search term so multi-word queries like "free research" work intuitively
      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      return terms.every((term) => haystack.includes(term));
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'az':
        return a.name.localeCompare(b.name);
      case 'za':
        return b.name.localeCompare(a.name);
      case 'recent':
        return new Date(b.addedDate) - new Date(a.addedDate);
      case 'popular':
      default:
        return b.popularity - a.popularity || a.name.localeCompare(b.name);
    }
  });

  return sorted;
}

/**
 * Returns related tools prioritizing the same category and similar pricing.
 */
export function getRelatedTools(allTools, targetTool, limit = 3) {
  if (!targetTool) return [];
  return allTools
    .filter((t) => t.id !== targetTool.id && t.category === targetTool.category)
    .sort((a, b) => {
      const aMatch = a.pricing === targetTool.pricing ? 1 : 0;
      const bMatch = b.pricing === targetTool.pricing ? 1 : 0;
      return bMatch - aMatch || b.popularity - a.popularity;
    })
    .slice(0, limit);
}

/**
 * Computes tool counts per category id.
 */
export function getCategoryCounts(allTools) {
  return allTools.reduce((acc, tool) => {
    acc[tool.category] = (acc[tool.category] || 0) + 1;
    return acc;
  }, {});
}
