import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, RotateCcw } from "lucide-react";
import {
  DISHES,
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  MENU_CATEGORIES,
  PHOTO_SLOTS,
  filterDishes,
  type MenuCategory,
} from "../lib/jharokha-data";
import { ZoomMediaCard } from "./ui/MotionPrimitives";

export type MenuShowcaseSectionProps = {
  activeCategory: "All" | MenuCategory;
  onCategoryChange: (cat: "All" | MenuCategory) => void;
  jainOnly: boolean;
  onJainOnlyChange: React.Dispatch<React.SetStateAction<boolean>>;
  search: string;
  onSearchChange: (value: string) => void;
  highlightedDishId?: string | null;
};

export function MenuShowcaseSection({
  activeCategory,
  onCategoryChange,
  jainOnly,
  onJainOnlyChange,
  search,
  onSearchChange,
  highlightedDishId,
}: MenuShowcaseSectionProps) {
  const reduced = useReducedMotion();

  const spotlightDishes = DISHES.filter((d) => d.imageKey);
  const filteredDishes = React.useMemo(
    () => filterDishes(DISHES, { category: activeCategory, jainOnly, search }),
    [activeCategory, jainOnly, search]
  );

  React.useEffect(() => {
    if (!highlightedDishId) return;
    const timer = window.setTimeout(() => {
      const card = document.querySelector<HTMLElement>(`[data-dish-id="${highlightedDishId}"]`);
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedDishId, activeCategory]);

  function resetFilters() {
    onCategoryChange("All");
    onJainOnlyChange(false);
    onSearchChange("");
  }

  return (
    <section id="menu" className="border-b border-border bg-background py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Curated Pure-Veg Menu · {JHAROKHA_INFO.priceRange}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Signature spotlights &amp; full dining selection
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={JHAROKHA_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Order on Zomato
            </a>
            <a
              href={JHAROKHA_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Order on Swiggy
            </a>
          </div>
        </div>

        {/* 4 Photographic Signature Dish Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {spotlightDishes.map((dish) => (
            <ZoomMediaCard
              key={dish.id}
              src={PHOTO_SLOTS[dish.imageKey!]}
              alt={dish.name}
              title={dish.name}
              meta={`${dish.category} · ${dish.jainFriendly ? "Jain Option" : "Jain on Request"}`}
              price={`₹${dish.price}`}
              actionLabel="Filter"
              onClick={() => onCategoryChange(dish.category)}
            />
          ))}
        </div>

        {/* Interactive Menu Explorer */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-3">
            <nav aria-label="Menu categories" className="flex flex-wrap gap-1.5 lg:flex-col">
              {MENU_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === "All"
                    ? DISHES.length
                    : DISHES.filter((d) => d.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCategoryChange(category)}
                    className={`relative flex items-center justify-between gap-3 rounded-[var(--radius)] px-3.5 py-2.5 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-cat-indicator"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[var(--radius)] border border-primary/50 bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span className="relative z-10 font-mono text-xs tabular-nums text-muted-foreground">
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search dishes (e.g. Sabnam, Manchurian, Biryani, Chaat)"
                  aria-label="Search menu dishes"
                  className="h-10 w-full rounded-[var(--radius)] border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <button
                type="button"
                aria-pressed={jainOnly}
                onClick={() => onJainOnlyChange((v) => !v)}
                className={`h-10 rounded-[var(--radius)] border px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  jainOnly
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-card text-foreground hover:bg-accent"
                }`}
              >
                {jainOnly ? "Jain-Friendly Only (Active)" : "Filter: Jain-Friendly"}
              </button>
            </div>

            {filteredDishes.length === 0 ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-8 text-center">
                <p className="font-display text-xl font-semibold text-foreground">
                  No dishes match your filter
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try clearing your search or switching back to all pure-veg categories.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>Reset filters</span>
                </button>
              </div>
            ) : (
              <div
                data-testid="menu-dish-grid"
                className="grid gap-3.5 sm:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {filteredDishes.map((dish) => {
                    const isHighlighted = highlightedDishId === dish.id;
                    return (
                    <motion.article
                      key={dish.id}
                      data-dish-id={dish.id}
                      layout={!reduced}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className={`rounded-[var(--radius)] border bg-card p-4 transition-colors ${
                        isHighlighted
                          ? "border-primary ring-2 ring-primary/60"
                          : dish.spotlight
                            ? "border-primary/70"
                            : "border-border"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-foreground">
                          {dish.name}
                        </h3>
                        <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-primary">
                          ₹{dish.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {dish.description}
                      </p>
                      <p className="mt-3 text-[11px] text-muted-foreground">
                        <span>{dish.category}</span>
                        {dish.jainFriendly && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="text-foreground/90">Jain-friendly</span>
                          </>
                        )}
                        {dish.spotlight && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-primary">House Signature</span>
                          </>
                        )}
                      </p>
                    </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
