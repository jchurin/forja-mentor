export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="3" y="18" width="26" height="6" rx="2" fill="currentColor" />
        <path d="M9 24h14l-3 5h-8z" fill="currentColor" opacity=".7" />
        <path d="M16 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-5 1-8z" fill="var(--ember)" />
      </svg>
      <span className={compact ? "max-sm:sr-only" : undefined}>Forja</span>
    </span>
  );
}
