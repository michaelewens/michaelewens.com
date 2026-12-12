import { ArrowRight } from "lucide-react";
import { BOOK_SITE_URL, BOOK_AMAZON_URL } from "@/components/BookBanner";

const TITLE = "Opening Private Markets";
const SUBTITLE = "Alternative Assets and the Individual Investor";
const DATE = "June 2027";

// Placeholder until the cover image arrives.
function CoverPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`aspect-[2/3] bg-muted border border-border flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground ${className}`}
    >
      Cover
    </div>
  );
}

function Buttons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={BOOK_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center h-11 px-6 font-mono text-xs tracking-wider bg-foreground text-background hover:bg-primary transition-colors"
      >
        LEARN MORE <ArrowRight className="ml-2 h-4 w-4" />
      </a>
      <a
        href={BOOK_AMAZON_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center h-11 px-6 font-mono text-xs tracking-wider border border-foreground/20 text-foreground hover:bg-secondary transition-colors"
      >
        PRE-ORDER
      </a>
    </div>
  );
}

// Homepage book panel: "New book · date" centered on top, cover on the left,
// title, subtitle and buttons on the right. Sits under the bio.
export default function BookPanel() {
  return (
    <section className="py-8 px-6 border-b border-border">
      <div className="container mx-auto max-w-5xl">
        <div className="border border-border border-l-4 border-l-primary bg-background p-5 shadow-sm">
          <p className="text-center font-mono text-xs tracking-widest uppercase text-primary font-bold mb-5">
            New book · {DATE}
          </p>
          <div className="flex flex-row items-start gap-5">
            <CoverPlaceholder className="w-20 sm:w-24 shrink-0" />
            <div className="space-y-1 min-w-0">
              <h2 className="font-heading text-xl sm:text-2xl font-bold">{TITLE}</h2>
              <p className="text-muted-foreground">{SUBTITLE}</p>
              <div className="pt-3">
                <Buttons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
