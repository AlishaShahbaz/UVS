import { company } from '@/content/company';

/**
 * The visible freshness line. Reads the one date in content/company.js, so no
 * page can claim a review date of its own that nobody performed. An audit on
 * 2 Jan 2027 found no freshness signal anywhere outside the blog.
 */
export function ReviewedOn({ className = '' }) {
  const date = new Date(`${company.reviewed}T00:00:00Z`);
  const label = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <p className={`text-prose-soft text-sm ${className}`}>
      This page was last reviewed on <time dateTime={company.reviewed}>{label}</time>.
    </p>
  );
}
