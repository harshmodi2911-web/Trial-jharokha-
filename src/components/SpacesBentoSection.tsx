import { ArrowUpRight } from "lucide-react";
import { JHAROKHA_INFO, PHOTO_SLOTS } from "../lib/jharokha-data";
import { GrandReveal, HairlineRule, ResilientImage } from "./ui/MotionPrimitives";

export type SpacesBentoSectionProps = {
  onSelectExperience: (experience: string, guests: string) => void;
};

export function SpacesBentoSection({ onSelectExperience }: SpacesBentoSectionProps) {
  function jumpToReserve(experience: string, guests: string) {
    onSelectExperience(experience, guests);
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="spaces" className="relative border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <GrandReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
                Architectural Sanctuaries · Sindhi Basti
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Three distinct settings, one{" "}
                <span className="italic font-normal text-primary">pure-vegetarian</span> kitchen
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Select a dining setting below to prefill your reservation or private banquet inquiry
              directly with our hospitality desk.
            </p>
          </div>
          <HairlineRule className="mt-8" />
        </GrandReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* 01. Open-Air Rooftop Terrace */}
          <GrandReveal delay={0.05} className="lg:col-span-7">
            <button
              type="button"
              onClick={() => jumpToReserve("Rooftop Dining", "4 Guests")}
              className="group relative block w-full overflow-hidden rounded-[var(--radius)] border border-border bg-[#110E0B] text-left transition-colors duration-300 hover:border-primary/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ResilientImage
                    src={PHOTO_SLOTS.rooftop}
                    alt="Open-air evening rooftop dining terrace with warm lantern glow"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/35 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 size-4 border-l border-t border-[#CFA962]/65"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CFA962]">
                    01 · Evening Terrace
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF5EC] sm:text-3xl">
                    Open-Air Rooftop Dining
                  </h3>
                  <p className="mt-1 text-xs text-[#D5CCBE]">
                    Sunset &amp; starlit lantern tables · Daily {JHAROKHA_INFO.hours}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF5EC] transition-colors group-hover:text-[#CFA962] whitespace-nowrap shrink-0">
                  <span>Book Rooftop</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </GrandReveal>

          {/* 02. Pure-Veg & Jain Kitchen */}
          <GrandReveal delay={0.12} className="lg:col-span-5">
            <a
              href="#menu"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius)] border border-border bg-[#110E0B] text-left transition-colors duration-300 hover:border-primary/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ResilientImage
                    src={PHOTO_SLOTS["cashew-curry"]}
                    alt="100% pure-vegetarian and Jain-friendly cashew-saffron gravy with tandoori rotis"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/42 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 size-4 border-r border-t border-[#CFA962]/65"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CFA962]">
                  02 · Culinary Standard
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF5EC] sm:text-3xl">
                  Pure-Veg &amp; Jain Kitchen
                </h3>
                <p className="mt-1 text-xs text-[#D5CCBE]">
                  Dedicated prep · Customizable without root vegetables
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF5EC] transition-colors group-hover:text-[#CFA962]">
                  <span>Explore Menu ({JHAROKHA_INFO.priceRange})</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </GrandReveal>

          {/* 03. AC Banquet Hall */}
          <GrandReveal delay={0.16} className="lg:col-span-7">
            <button
              type="button"
              onClick={() => jumpToReserve("AC Banquet Hall (200–250 Guests)", "200–250 Banquet")}
              className="group relative block w-full overflow-hidden rounded-[var(--radius)] border border-border bg-[#110E0B] text-left transition-colors duration-300 hover:border-primary/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ResilientImage
                    src={PHOTO_SLOTS.banquet}
                    alt="Private air-conditioned banquet hall and fine dining room for 200 to 250 guests"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/35 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 size-4 border-l border-t border-[#CFA962]/65"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CFA962]">
                    03 · Grand Celebrations
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF5EC] sm:text-3xl">
                    AC Banquet Hall (200–250 Guests)
                  </h3>
                  <p className="mt-1 text-xs text-[#D5CCBE]">
                    Weddings, receptions &amp; family functions · Flexible event hours
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FAF5EC] transition-colors group-hover:text-[#CFA962] whitespace-nowrap shrink-0">
                  <span>Inquire Banquet</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </GrandReveal>

          {/* 04. Climate-Controlled Indoor Fine Dining */}
          <GrandReveal delay={0.22} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[var(--radius)] border border-border bg-card p-7 shadow-sm">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
                    04 · Indoor Sanctuary
                  </p>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    3:00 PM – 11:00 PM
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold leading-tight text-foreground">
                  Unhurried family evenings
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Situated near Rajasthani Bhavan, New Rana Ji Building in Sindhi Basti. Calm
                  climate-controlled seating crafted for multi-generational dinners, attentive
                  service, and relaxed evening hospitality.
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Kitchen Policy
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-foreground">
                      100% Pure-Veg
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Jain Standard
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-foreground">
                      Separate Prep
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => jumpToReserve("Indoor Fine Dining", "4 Guests")}
                className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Reserve Indoor Table</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </GrandReveal>
        </div>
      </div>
    </section>
  );
}
