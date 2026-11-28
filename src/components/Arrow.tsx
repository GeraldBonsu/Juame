export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1 group-active:translate-x-0.5 ${className}`}
    >
      →
    </span>
  );
}
