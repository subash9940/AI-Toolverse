export function formatAddedDate(isoDate) {
  if (!isoDate) return '';
  try {
    const date = new Date(`${isoDate}T00:00:00`);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function getDisplayDomain(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function getPricingBadgeClasses(pricing) {
  switch (pricing) {
    case 'Free':
      return 'bg-[#10b981]/12 text-[#059669] dark:text-[#34d399] border-[#10b981]/30';
    case 'Freemium':
      return 'bg-[#6366f1]/12 text-[#4f46e5] dark:text-[#a5b4fc] border-[#6366f1]/30';
    case 'Paid':
      return 'bg-[#f59e0b]/12 text-[#b45309] dark:text-[#fbbf24] border-[#f59e0b]/30';
    default:
      return 'bg-[#64748b]/12 text-[#475061] dark:text-[#a1a1b0] border-[#64748b]/25';
  }
}
