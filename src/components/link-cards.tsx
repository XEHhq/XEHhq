import Link from "next/link";
import { cards } from "@/config/site";

function CornerArrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 10 10 2M4 2h6v6" />
    </svg>
  );
}

/**
 * Four link cards under the hero, in the frame order.
 */
export function LinkCards() {
  return (
    <section aria-label="Site map">
      <div className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="r-card group flex flex-col border border-neutral-200 p-6 transition-colors hover:border-neutral-400"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-primary text-sm text-neutral-950">{card.title}</h2>
              <CornerArrow className="h-4 w-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">{card.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
