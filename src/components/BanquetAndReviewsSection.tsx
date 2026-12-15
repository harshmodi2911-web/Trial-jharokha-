import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  DINING_TIERS,
  GUEST_REVIEWS,
  JHAROKHA_INFO,
  PHOTO_SLOTS,
} from "../lib/jharokha-data";
import {
  GrandReveal,
  HairlineRule,
  PerspectiveCarousel,
  ResilientImage,
} from "./ui/MotionPrimitives";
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
  const reduced = useReducedMotion();
  const [mode, setMode] = React.useState<"standard" | "event">("standard");

  function chooseTier(experience: string, guests: string) {
    onSelectTier(experience, guests);
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  }

  const carouselSlides = [
    ...GUEST_REVIEWS.map((review) => (
      <article
        key={review.name}
        className="flex h-60 flex-col justify-between rounded-[var(--radius)] border border-border bg-card p-6 shadow-md"
      >
        <div>
          <span aria-hidden="true" className="font-display text-3xl leading-none text-primary/70">
            &ldquo;
          </span>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {review.quote}
          </p>
        </div>
        <div className="flex items-center gap-3 border-t border-border pt-3.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-secondary font-mono text-xs font-semibold text-secondary-foreground">
            {review.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{review.name}</p>
            <p className="truncate font-mono text-[11px] text-muted-foreground">{review.context}</p>
          </div>
        </div>
      </article>
    )),
    <article
      key="rooftop-slide"
      className="h-60 overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-md"
    >
      <div className="h-40 w-full overflow-hidden">
        <ResilientImage src={PHOTO_SLOTS.rooftop} alt="Open-air rooftop dining terrace" />
      </div>
      <div className="p-4">
        <p className="font-display text-xl font-semibold text-foreground">Open-Air Rooftop</p>
        <p className="font-mono text-[11px] text-muted-foreground">Sunset &amp; starlit seating · 3:00 PM – 11:00 PM</p>
      </div>
    </article>,
    <article
      key="banquet-slide"
      className="h-60 overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-md"
    >
      <div className="h-40 w-full overflow-hidden">
        <ResilientImage src={PHOTO_SLOTS.banquet} alt="AC Banquet Hall 200 to 250 guests" />
      </div>
      <div className="p-4">
        <p className="font-display text-xl font-semibold text-foreground">AC Banquet Hall</p>
        <p className="font-mono text-[11px] text-muted-foreground">Private events for 200 – 250 guests</p>
      </div>
    </article>,
  ];

  return (
    <>
      <section id="banquet" className="border-b border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GrandReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
                  Dining Editions &amp; Private Banquets
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  From intimate tables to{" "}
                  <span className="italic font-normal text-primary">250-guest</span> celebrations
                </h2>
              </div>

              <div
                role="group"
                aria-label="Pricing display mode"
                className="relative inline-flex self-start rounded-[var(--radius)] border border-border bg-muted p-1"
              >
                {(
                  [
                    { id: "standard", label: "Standard Dining" },
                    { id: "event", label: "Group & Banquet" },
                  ] as const
                ).map((item) => {
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMode(item.id)}
                      className={`relative rounded-[calc(var(--radius)-2px)] px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="banquet-mode-pill"
                          transition={
                            reduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 360, damping: 30 }
                          }
                          className="absolute inset-0 rounded-[calc(var(--radius)-2px)] border border-border bg-card shadow-xs"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <HairlineRule className="mt-8" />
          </GrandReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {DINING_TIERS.map((tier, idx) => (
              <GrandReveal key={tier.id} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius)] border p-7 transition-colors ${
                    tier.featured
                      ? "border-primary/70 bg-gradient-to-b from-card via-card to-secondary/50 shadow-lg"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  {tier.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
                    />
                  )}
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                        Edition 0{idx + 1}
                      </span>
                      {tier.badge && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tier.description}
                    </p>
                    <p className="mt-6 font-mono text-2xl font-semibold tabular-nums text-foreground">
                      {mode === "standard" ? tier.standardLabel : tier.eventLabel}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-foreground/90">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rotate-45 bg-primary"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => chooseTier(tier.experienceValue, tier.guestDefault)}
                    className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius)] px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      tier.featured
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-input bg-background text-foreground hover:border-primary/60 hover:bg-accent"
                    }`}
                  >
                    <span>Select {tier.name}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </GrandReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="border-b border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GrandReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
                  Guest Impressions &amp; Hospitality Notes
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Trusted by Burhanpur families &amp; hosts
                </h2>
              </div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
                Drag or step through guest notes
              </p>
            </div>
            <HairlineRule className="mt-8" />
          </GrandReveal>

          <PerspectiveCarousel items={carouselSlides} className="mt-8" />

          <GrandReveal className="mt-14">
            <h3 className="mb-5 font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Kitchen standards &amp; visiting notes
            </h3>
            <AccordionList entries={FAQ_ENTRIES} />
          </GrandReveal>
        </div>
      </section>
    </>
  );
}
