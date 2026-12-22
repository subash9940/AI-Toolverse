/**
 * Deterministic, crisp monogram emblem for each AI tool.
 * Avoids broken external hotlinks and guarantees fast loading
 * and crisp contrast in both dark and light themes.
 */
export default function ToolLogo({ tool, size = 'md' }) {
  const color = tool?.brandColor || '#7c3aed';
  const monogram = tool?.monogram || (tool?.name ? tool.name.slice(0, 2).toUpperCase() : 'AI');

  const sizeClasses = {
    sm: 'w-9 h-9 text-xs rounded-lg',
    md: 'w-11 h-11 text-sm rounded-xl',
    lg: 'w-16 h-16 text-xl rounded-2xl',
  };

  return (
    <div
      className={`relative shrink-0 inline-flex items-center justify-center font-bold tracking-tight select-none border ${
        sizeClasses[size] || sizeClasses.md
      }`}
      style={{
        background: `linear-gradient(145deg, ${color}26, ${color}12)`,
        borderColor: `${color}45`,
        color: color,
      }}
      aria-label={`${tool?.name || 'AI tool'} logo`}
      role="img"
    >
      <span
        className="relative z-10 font-display dark:brightness-125"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {monogram}
      </span>
    </div>
  );
}
