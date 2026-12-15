import { motion, useReducedMotion } from "motion/react";
import { Search, Sun, Moon, PhoneCall } from "lucide-react";
import { JHAROKHA_INFO, JHAROKHA_LINKS, PHOTO_SLOTS } from "../lib/jharokha-data";
import { ResilientImage } from "./ui/MotionPrimitives";

export type HeroSectionProps = {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenConcierge: () => void;
};

export function HeroSection({
  dark,
  onToggleTheme,
  onOpenPalette,
  onOpenConcierge,
}: HeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="border-b border-border bg-background py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Secondary utility toolbar (placed below header per Top Bar Contract) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>100% Pure-Veg &amp; Jain-Friendly</span>
            <span>Sindhi Basti, Burhanpur</span>
            <span className="tabular-nums">Daily {JHAROKHA_INFO.hours}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex h-8 items-center gap-2 rounded-[var(--radius)] border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>Quick Find</span>
              <kbd className="hidden rounded border border-border bg-muted px-1 font-mono text-[10px] text-muted-foreground sm:inline">
                Ctrl+K
              </kbd>
            </button>
            <button
              type="button"
              onClick={onOpenConcierge}
              className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius)] border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <PhoneCall className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>Quick Desk</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius)] border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {dark ? <Sun className="size-3.5" aria-hidden="true" /> : <Moon className="size-3.5" aria-hidden="true" />}
              <span>{dark ? "Daylight" : "Evening"}</span>
            </button>
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Jharokha Fine Dine Restaurant
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-foreground">
              Pure-veg &amp; Jain fine dining above Burhanpur
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Dine under evening lantern glow on our open-air rooftop terrace, relax in our
              climate-controlled indoor dining room, or host up to 250 guests in our private AC
              banquet hall in Sindhi Basti.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#reserve"
                className="inline-flex h-11 items-center rounded-[var(--radius)] bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Reserve Your Table
              </a>
              <a
                href={JHAROKHA_LINKS.zomatoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-[var(--radius)] border border-input bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Order on Zomato
              </a>
              <a
                href={JHAROKHA_LINKS.swiggyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-[var(--radius)] border border-input bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Order on Swiggy
              </a>
            </div>
          </motion.div>

          <motion.figure
            initial={reduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-card lg:col-span-6"
          >
            <div className="aspect-[16/10] w-full lg:h-full">
              <ResilientImage
                src={PHOTO_SLOTS.rooftop}
                alt="Evening rooftop fine dining terrace at Jharokha Fine Dine Restaurant in Burhanpur"
                priority
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-medium tracking-wide text-white/80">
                Open-Air Rooftop Terrace · Sindhi Basti, Burhanpur
              </p>
              <p className="mt-1 font-display text-xl font-semibold">
                Evening Service {JHAROKHA_INFO.hours}
              </p>
            </figcaption>
          </motion.figure>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Dining Hours</dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
              {JHAROKHA_INFO.hours}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Curated Menu</dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
              {JHAROKHA_INFO.priceRange}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">AC Banquet Hall</dt>
            <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-foreground">
              {JHAROKHA_INFO.banquetCapacity}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Kitchen Standard</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              100% Pure-Veg &amp; Jain
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
