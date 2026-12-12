import { ArrowRight } from "lucide-react";

export const BOOK_SITE_URL = "https://openingprivatemarkets.com";
export const BOOK_AMAZON_URL = "https://www.amazon.com/dp/1394467036";

// Thin strip shown above the main navigation on every page. Its height (h-9) is matched
// by the spacer in App.tsx so page content is not hidden under the fixed header.
export default function BookBanner() {
  return (
    <a
      href={BOOK_SITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-9 items-center justify-center gap-2 bg-primary px-4 font-mono text-xs tracking-wide text-primary-foreground/90 hover:text-primary-foreground transition-colors"
    >
      <span className="truncate">
        BOOK RELEASE: &ldquo;Opening Private Markets&rdquo;
        <span className="text-primary-foreground/60"> · </span>
        JUNE 2027
        <span className="text-primary-foreground/60"> · </span>
        LEARN MORE
      </span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
