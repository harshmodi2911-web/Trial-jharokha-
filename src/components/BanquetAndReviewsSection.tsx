import * as React from "react";
import {
  DINING_TIERS,
  GUEST_REVIEWS,
  JHAROKHA_INFO,
  PHOTO_SLOTS,
} from "../lib/jharokha-data";
import { PerspectiveCarousel, ResilientImage } from "./ui/MotionPrimitives";
import { AccordionList, type AccordionEntry } from "./ui/AccessibleControls";

export type BanquetAndReviewsSectionProps = {
  onSelectTier: (experience: string, guests: string) => void;
};

const FAQ_ENTRIES: AccordionEntry[] = [
  {
    id: "jain-kitchen",
    question: "How are 100% pure-veg and Jain-friendly dishes prepared?",
    meta: "Strict Kitchen Standard",
    answer:
      "Jharokha operates a 100% pure-vegetarian kitchen. Upon request, Jain dishes are prepared separately without onion, garlic, or root vegetables across starters, curries, rice, and chaat.",
  },
  {
    id: "banquet-capacity",
    question: "What capacity and timings does the AC banquet hall support?",
    meta: "200 – 250 Guests",
    answer:
      "Our climate-controlled AC banquet hall comfortably hosts 200 to 250 guests for weddings, receptions, milestone birthdays, and corporate gatherings, with flexible event timings and bespoke menus.",
  },
  {
    id: "hours-location",
    question: "What are your regular dining hours and landmark in Burhanpur?",
    meta: "3:00 PM – 11:00 PM",
    answer: `We are open daily from ${JHAROKHA_INFO.hours} at ${JHAROKHA_INFO.address}.`,
  },
];

export function BanquetAndReviewsSection({ onSelectTier }: BanquetAndReviewsSectionProps) {
  const [mode, setMode] = React.useState<"standard" | "event">("standard");

  function chooseTier(experience: string, guests: string) {
    onSelectTier(experience, guests);
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  }

  const carouselSlides = [
    ...GUEST_REVIEWS.map((review) => (
      <article
        key={review.name}
        className="flex h-56 flex-col justify-between rounded-[var(--radius)] border border-border bg-card p-5 shadow-sm"
      >
        <p className="text-sm leading-relaxed text-foreground">
          &ldquo;{review.quote}&rdquo;
        </p>
        <div className="flex items-center gap-3 border-t border-border pt-3.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-mono text-xs font-semibold text-secondary-foreground">
            {review.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{review.name}</p>
            <p className="truncate text-xs text-muted-foreground">{review.context}</p>
          </div>
        </div>
      </article>
    )),
    <article
      key="rooftop-slide"
      className="h-56 overflow-hidden rounded-[var(--radius)] border border-border bg-card"
    >
      <div className="h-36 w-full overflow-hidden">
        <ResilientImage src={PHOTO_SLOTS.rooftop} alt="Open-air rooftop dining terrace" />
      </div>
      <div className="p-3.5">
        <p className="font-display text-lg font-semibold text-foreground">Open-Air Rooftop</p>
        <p className="text-xs text-muted-foreground">Sunset &amp; starlit seating · 3:00 PM – 11:00 PM</p>
      </div>
    </article>,
    <article
      key="banquet-slide"
      className="h-56 overflow-hidden rounded-[var(--radius)] border border-border bg-card"
    >
      <div className="h-36 w-full overflow-hidden">
        <ResilientImage src={PHOTO_SLOTS.banquet} alt="AC Banquet Hall 200 to 250 guests" />
      </div>
      <div className="p-3.5">
        <p className="font-display text-lg font-semibold text-foreground">AC Banquet Hall</p>
        <p className="text-xs text-muted-foreground">Private events for 200 – 250 guests</p>
      </div>
    </article>,
  ];

  return (
    <>
      <section id="banquet" className="border-b border-border bg-background py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Dining Formats &amp; Banquet Events
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                From intimate tables to 250-guest celebrations
              </h2>
            </div>

            <div
              role="group"
              aria-label="Pricing display mode"
              className="inline-flex self-start rounded-[var(--radius)] border border-border bg-muted p-1"
            >
              <button
                type="button"
                aria-pressed={mode === "standard"}
                onClick={() => setMode("standard")}
                className={`rounded-[calc(var(--radius)-2px)] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === "standard"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Standard Dining
              </button>
              <button
                type="button"
                aria-pressed={mode === "event"}
                onClick={() => setMode("event")}
                className={`rounded-[calc(var(--radius)-2px)] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  mode === "event"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Group &amp; Banquet
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {DINING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-[var(--radius)] border bg-card p-6 ${
                  tier.featured ? "border-primary" : "border-border"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="text-xs font-medium text-primary">{tier.badge}</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                  <p className="mt-5 font-mono text-xl font-semibold tabular-nums text-foreground">
                    {mode === "standard" ? tier.standardLabel : tier.eventLabel}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-foreground/90">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => chooseTier(tier.experienceValue, tier.guestDefault)}
                  className={`mt-7 h-10 w-full rounded-[var(--radius)] px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    tier.featured
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-input bg-background text-foreground hover:bg-accent"
                  }`}
                >
                  Select {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="border-b border-border bg-background py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Guest Impressions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Burhanpur families &amp; hosts
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Drag or use Prev and Next to read verified dining and banquet impressions.
            </p>
          </div>

          <PerspectiveCarousel items={carouselSlides} className="mt-6" />

          <div className="mt-12">
            <h3 className="mb-4 font-display text-2xl font-semibold text-foreground">
              Kitchen standards &amp; visiting notes
            </h3>
            <AccordionList entries={FAQ_ENTRIES} />
          </div>
        </div>
      </section>
    </>
  );
}
