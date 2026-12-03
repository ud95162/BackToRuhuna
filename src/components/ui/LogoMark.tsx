/**
 * Back to Ruhuna logo mark. SAMPLE: an original placeholder mark (a sun rising
 * over the southern sea, in the brand maroon and gold) for client review.
 * Replace with the approved logo artwork. Do not use the University emblem here
 * without the University's permission.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`size-9 flex-none sm:size-11 ${className}`}>
      <circle cx="24" cy="24" r="23" fill="var(--color-maroon-700)" />
      <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-gold-500)" strokeWidth="0.75" opacity="0.7" />
      {/* Rising sun */}
      <path d="M15 28a9 9 0 0 1 18 0z" fill="var(--color-gold-500)" />
      <g stroke="var(--color-gold-500)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M14.5 22.5l-2.2-1.25M18.5 18.5l-1.25-2.2M24 17v-2.5M29.5 18.5l1.25-2.2M33.5 22.5l2.2-1.25" />
      </g>
      {/* Sea */}
      <g fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round">
        <path d="M11 32q3.25-2 6.5 0t6.5 0 6.5 0 6.5 0" />
        <path d="M15 36.5q2.25-1.5 4.5 0t4.5 0 4.5 0 4.5 0" opacity="0.7" />
      </g>
    </svg>
  );
}
