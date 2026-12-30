/**
 * Personal mark: three graph nodes joined by edges, a nod to the GCN research
 * and the "Deep Graph" concept from the first version of this portfolio.
 */
export default function Wordmark({ size = 28 }: { size?: number }) {
  return (
    <svg className="wordmark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="currentColor" strokeOpacity="0.28" />
      <path d="M9 22.5 16 9.5l7 13M11.5 18h9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="9.5" r="2.4" fill="var(--accent)" />
      <circle cx="9" cy="22.5" r="1.9" fill="currentColor" />
      <circle cx="23" cy="22.5" r="1.9" fill="currentColor" />
    </svg>
  );
}
