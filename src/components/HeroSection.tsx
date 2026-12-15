import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Moon, PhoneCall, Search, Sun } from "lucide-react";
import { JHAROKHA_INFO, JHAROKHA_LINKS, PHOTO_SLOTS } from "../lib/jharokha-data";
import { MarqueeTicker, ResilientImage } from "./ui/MotionPrimitives";

export type HeroSectionProps = {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenConcierge: () => void;
  onOpenCart: () => void;
  cartCount: number;
};

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_STAGES = [
  {
    id: "rooftop",
    index: "01",
    label: "Rooftop",
    title: "Starlit Evening Terrace",
    subtitle: "Open-air lantern tables above Sindhi Basti · 3:00 PM – 11:00 PM",
    mainSrc: PHOTO_SLOTS.rooftop,
    mainAlt: "Open-air evening rooftop dining terrace with warm string lights at Jharokha Fine Dine Restaurant",
    insetSrc: PHOTO_SLOTS["cashew-curry"],
    insetAlt: "Sabnam Ki Moti in velvety cashew-saffron gravy served with tandoori rotis",
    insetLabel: "House Signature · Sabnam Ki Moti",
  },
  {
    id: "signature",
    index: "02",
    label: "Culinary",
    title: "100% Pure-Veg & Jain Craft",
    subtitle: "Hand-tempered saffron gravies, sizzling platters & slow-steamed biryani",
    mainSrc: PHOTO_SLOTS.biryani,
    mainAlt: "Subz Dum Biryani garnished with roasted cashews and herbs at Jharokha",
    insetSrc: PHOTO_SLOTS.manchurian,
    insetAlt: "Sizzling Veg Manchurian on cast-iron platter",
    insetLabel: "Sizzling Platter · ₹280",
  },
  {
    id: "banquet",
    index: "03",
    label: "Banquet",
    title: "Grand AC Banquet Hall",
    subtitle: "Climate-controlled private sanctuary for 200 to 250 celebration guests",
    mainSrc: PHOTO_SLOTS.banquet,
    mainAlt: "Climate-controlled fine dining hall and AC banquet venue at Jharokha in Sindhi Basti",
    insetSrc: PHOTO_SLOTS["garlic-bread"],
    insetAlt: "Toasted cheesy herb garlic bread from Jharokha continental kitchen",
    insetLabel: "Artisanal Continental · ₹160",
  },
] as const;

const RIBBON_ITEMS = [
  "100% Pure-Vegetarian Kitchen",
  "Custom Jain Preparation",
  "Open-Air Rooftop Terrace",
  "AC Banquet · 200–250 Guests",
  "Sindhi Basti, Burhanpur",
  "Open Daily · 3:00 PM – 11:00 PM",
];

export function HeroSection({
  dark,
  onToggleTheme,
  onOpenPalette,
  onOpenConcierge,
  onOpenCart,
  cartCount,
}: HeroSectionProps) {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = React.useState<(typeof HERO_STAGES)[number]["id"]>("rooftop");
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = HERO_STAGES.findIndex((s) => s.id === prev);
        return HERO_STAGES[(idx + 1) % HERO_STAGES.length].id;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  const stage = HERO_STAGES.find((s) => s.id === activeId) ?? HERO_STAGES[0];

  return (
    <section
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[calc(100vh-4.5rem)] flex-col justify-between overflow-hidden bg-[#090807] text-[#F7F1E6]"
    >
      {/* Full-bleed dark atmospheric backdrop with slow Ken Burns motion */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
            animate={reduced ? { opacity: 1 } : { opacity: 0.44, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: LUXURY_EASE },
              scale: { duration: 9, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <img
              src={stage.mainSrc}
              alt={stage.mainAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Multi-layered editorial obsidian scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(207,169,98,0.14)_0%,rgba(9,8,7,0.72)_45%,rgba(9,8,7,0.96)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,#090807_0%,rgba(9,8,7,0.9)_44%,rgba(9,8,7,0.52)_78%,rgba(9,8,7,0.76)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090807] via-[#090807]/75 to-transparent"
        />
      </div>

      {/* Main Grand Split Editorial Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Typography & Concierge Actions */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#CFA962]" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#CFA962]">
              Sindhi Basti · Burhanpur · Pure-Veg Fine Dine
            </p>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(3rem,5.6vw,5.1rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-[#FAF5EC]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: LUXURY_EASE }}
              >
                Grand Pure-Veg.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.78, delay: 0.18, ease: LUXURY_EASE }}
              >
                Crafted for{" "}
                <span className="italic font-normal text-[#DFBC79]">Burhanpur.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D0C3] sm:text-[1.0625rem]"
          >
            An evening sanctuary pairing open-air rooftop hospitality, dedicated Jain-customizable
            culinary craft, and a climate-controlled 250-guest banquet hall—served daily from
            3:00 PM to 11:00 PM.
          </motion.p>

          {/* Primary Booking & Menu Action Row (Von Restorff & Fitts 48px targets) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#reserve"
              className="group inline-flex min-h-12 items-center gap-2 rounded-[var(--radius)] bg-[#CFA962] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#14100B] shadow-lg shadow-[#CFA962]/15 transition-all hover:bg-[#DFBC79] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              <span>Reserve in 30s</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {cartCount > 0 ? (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex min-h-12 items-center rounded-[var(--radius)] border border-[#CFA962]/70 bg-[#1B1610] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF5EC] transition-colors hover:bg-[#272017] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
              >
                Order Online ({cartCount})
              </button>
            ) : (
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center rounded-[var(--radius)] border border-white/25 bg-white/[0.04] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF5EC] backdrop-blur-sm transition-colors hover:border-[#CFA962]/60 hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
              >
                Order Online
              </a>
            )}

            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius)] border border-[#CFA962]/35 bg-[#16120E]/85 px-4 text-xs font-medium text-[#EFE6D7] backdrop-blur-sm transition-colors hover:border-[#CFA962] hover:bg-[#1E1812] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              <Search className="size-3.5 text-[#CFA962]" aria-hidden="true" />
              <span>Quick Find</span>
              <kbd className="rounded border border-white/15 bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-[#CFC6B8]">
                Ctrl+K
              </kbd>
            </button>
          </motion.div>

          {/* Honest Scarcity & Social Proof Lead Line */}
          <p className="mt-4 text-xs text-[#DFBC79]/90">
            Peak rooftop hours (7:30 PM – 9:30 PM) fill early · ★ 4.9 guest favorite in Burhanpur
          </p>

          {/* Subtle Concierge & Delivery Utility Strip */}
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.52, ease: LUXURY_EASE }}
            className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-[#C6BEB0]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
              Direct Concierge:
            </span>
            <button
              type="button"
              onClick={onOpenConcierge}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius)] border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-[#EFE6D7] transition-colors hover:border-white/30 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              <PhoneCall className="size-3 text-[#CFA962]" aria-hidden="true" />
              <span>Quick Desk</span>
            </button>
            <a
              href={JHAROKHA_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-[var(--radius)] border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-[#EFE6D7] transition-colors hover:border-white/30 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              Zomato
            </a>
            <a
              href={JHAROKHA_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-[var(--radius)] border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-[#EFE6D7] transition-colors hover:border-white/30 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              Swiggy
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius)] border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-[#EFE6D7] transition-colors hover:border-white/30 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962]"
            >
              {dark ? (
                <Sun className="size-3.5 text-[#CFA962]" aria-hidden="true" />
              ) : (
                <Moon className="size-3.5 text-[#CFA962]" aria-hidden="true" />
              )}
              <span>{dark ? "Daylight" : "Evening"}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Architectural Framed Stage + Floating Culinary Inset */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Stage selector tabs above frame */}
          <div
            role="group"
            aria-label="Featured restaurant showcase"
            className="mb-3 flex items-center justify-between border-b border-white/12 pb-2"
          >
            {HERO_STAGES.map((item) => {
              const selected = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveId(item.id);
                    setPaused(true);
                  }}
                  className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA962] ${
                    selected ? "text-[#FAF5EC]" : "text-[#9A9081] hover:text-[#DFD6C7]"
                  }`}
                >
                  <span>
                    {item.index} {item.label}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="hero-stage-underline"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-[#CFA962]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Framed Portrait Stage */}
          <div className="relative">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[var(--radius)] border border-[#CFA962]/35 bg-[#14110D] shadow-2xl shadow-black/65">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.6, ease: LUXURY_EASE }}
                  className="h-full w-full"
                >
                  <ResilientImage src={stage.mainSrc} alt={stage.mainAlt} priority />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/20 to-transparent"
              />

              {/* Subtle architectural corner markers */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 size-4 border-l border-t border-[#CFA962]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 size-4 border-r border-t border-[#CFA962]/65"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 sm:pr-48">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CFA962]">
                  Chapter {stage.index} / 03
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#FAF5EC] sm:text-[1.7rem]">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#CFC6B8]">
                  {stage.subtitle}
                </p>
              </div>
            </div>

            {/* Overlapping Floating Culinary Inset Plate */}
            <div
              className={`pointer-events-none absolute -bottom-5 -right-4 hidden w-44 overflow-hidden rounded-[var(--radius)] border border-[#CFA962]/50 bg-[#120F0C] p-1.5 shadow-2xl shadow-black/80 sm:block ${
                reduced ? "" : "animate-jharokha-float"
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[calc(var(--radius)-4px)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage.insetSrc}
                    initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="h-full w-full"
                  >
                    <ResilientImage src={stage.insetSrc} alt={stage.insetAlt} priority />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-1.5 truncate px-1 font-mono text-[10px] tracking-wide text-[#E7D8BA]">
                {stage.insetLabel}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Architectural Key Facts Bar + Scrolling Hospitality Ribbon */}
      <div className="relative z-10 border-t border-white/12 bg-[#0D0B09]/92 backdrop-blur-md">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/10 px-4 sm:px-6 lg:grid-cols-4">
          <div className="py-4 pr-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
              Evening Service
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-[#FAF5EC] sm:text-sm">
              {JHAROKHA_INFO.hours}
            </dd>
          </div>
          <div className="px-4 py-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
              Curated Dining
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-[#FAF5EC] sm:text-sm">
              {JHAROKHA_INFO.priceRange}
            </dd>
          </div>
          <div className="border-t border-white/10 py-4 pr-4 lg:border-t-0 lg:px-4">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
              AC Banquet Hall
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-[#FAF5EC] sm:text-sm">
              {JHAROKHA_INFO.banquetCapacity}
            </dd>
          </div>
          <div className="border-t border-white/10 px-4 py-4 lg:border-t-0 lg:pr-0">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
              Call &amp; WhatsApp
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium tabular-nums text-[#CFA962] sm:text-sm">
              <a href={JHAROKHA_LINKS.phoneHref} className="hover:underline underline-offset-4">
                {JHAROKHA_LINKS.phoneLabel}
              </a>
            </dd>
          </div>
        </dl>

        <MarqueeTicker items={RIBBON_ITEMS} />
      </div>
    </section>
  );
}
