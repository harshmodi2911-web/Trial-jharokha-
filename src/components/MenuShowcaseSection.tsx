import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Plus, RotateCcw, Search, ShoppingBag, Star } from "lucide-react";
import {
  DISHES,
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  MENU_CATEGORIES,
  PHOTO_SLOTS,
  filterDishes,
  type CartItem,
  type Dish,
  type MenuCategory,
} from "../lib/jharokha-data";
import { ResilientImage } from "./ui/MotionPrimitives";

export type MenuShowcaseSectionProps = {
  activeCategory: "All" | MenuCategory;
  onCategoryChange: (cat: "All" | MenuCategory) => void;
  jainOnly: boolean;
  onJainOnlyChange: React.Dispatch<React.SetStateAction<boolean>>;
  glutenFreeOnly: boolean;
  onGlutenFreeOnlyChange: React.Dispatch<React.SetStateAction<boolean>>;
  specialsOnly: boolean;
  onSpecialsOnlyChange: React.Dispatch<React.SetStateAction<boolean>>;
  search: string;
  onSearchChange: (value: string) => void;
  highlightedDishId?: string | null;
  cartItems: CartItem[];
  onAddDish: (dish: Dish) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onOpenCart: () => void;
};

export function MenuShowcaseSection({
  activeCategory,
  onCategoryChange,
  jainOnly,
  onJainOnlyChange,
  glutenFreeOnly,
  onGlutenFreeOnlyChange,
  specialsOnly,
  onSpecialsOnlyChange,
  search,
  onSearchChange,
  highlightedDishId,
  cartItems,
  onAddDish,
  onUpdateQuantity,
  onOpenCart,
}: MenuShowcaseSectionProps) {
  const reduced = useReducedMotion();

  const spotlightDishes = DISHES.filter((d) => d.imageKey);
  const filteredDishes = React.useMemo(
    () =>
      filterDishes(DISHES, {
        category: activeCategory,
        jainOnly,
        glutenFreeOnly,
        specialsOnly,
        search,
      }),
    [activeCategory, jainOnly, glutenFreeOnly, specialsOnly, search]
  );

  const quantityMap = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const item of cartItems) {
      map.set(item.dish.id, item.quantity);
    }
    return map;
  }, [cartItems]);

  const totalBagItems = React.useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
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
    onGlutenFreeOnlyChange(false);
    onSpecialsOnlyChange(false);
    onSearchChange("");
  }

  const hasActiveFilter =
    activeCategory !== "All" || jainOnly || glutenFreeOnly || specialsOnly || Boolean(search.trim());

  return (
    <section id="menu" className="border-b border-border bg-background py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Curated 100% Pure-Veg Menu · {JHAROKHA_INFO.priceRange}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Signature spotlights &amp; full dining selection
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {totalBagItems > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ShoppingBag className="size-3.5" aria-hidden="true" />
                <span>Order Bag ({totalBagItems})</span>
              </button>
            )}
            <a
              href={JHAROKHA_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Order on Zomato
            </a>
            <a
              href={JHAROKHA_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Order on Swiggy
            </a>
          </div>
        </div>

        {/* 4 Photographic Signature Dish Cards (Proximity, Anchoring Rating, Von Restorff & Fitts Add) */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {spotlightDishes.map((dish) => {
            const qty = quantityMap.get(dish.id) ?? 0;
            return (
              <article
                key={dish.id}
                className="group flex flex-col justify-between rounded-[var(--radius)] border border-border bg-card p-3 transition-colors duration-200 hover:border-primary/60"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius)-2px)] bg-muted">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                      <ResilientImage src={PHOTO_SLOTS[dish.imageKey!]} alt={dish.name} />
                    </div>
                    {dish.badge && (
                      <span className="absolute left-2.5 top-2.5 rounded-[calc(var(--radius)-3px)] bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-sm">
                        {dish.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-3.5 px-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-primary">
                        ₹{dish.price}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums text-foreground">
                        <Star className="size-3 fill-primary text-primary" aria-hidden="true" />
                        {dish.rating}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {dish.jainFriendly ? "Jain Option" : "Jain on Request"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/70 px-1 pt-3">
                  <button
                    type="button"
                    onClick={() => onCategoryChange(dish.category)}
                    className="inline-flex min-h-11 items-center rounded-[var(--radius)] px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Filter category
                  </button>

                  {qty > 0 ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(dish.id, -1)}
                        aria-label={`Remove one ${dish.name}`}
                        className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-input bg-background text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums text-foreground">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(dish.id, 1)}
                        aria-label={`Add one more ${dish.name}`}
                        className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddDish(dish)}
                      aria-label={`Add ${dish.name} to order bag`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius)] bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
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
                    className={`relative flex min-h-11 items-center justify-between gap-3 rounded-[var(--radius)] px-3.5 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm ${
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
            {/* Search & Instant Dietary Filters (Hick's Law, Doherty Threshold, Fitts 44px) */}
            <div className="mb-5 space-y-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search dishes (e.g. Sabnam, Manchurian, Biryani, Chaat)"
                  aria-label="Search menu dishes"
                  className="min-h-11 w-full rounded-[var(--radius)] border border-input bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dietary and signature filters">
                  <button
                    type="button"
                    aria-pressed={specialsOnly}
                    onClick={() => onSpecialsOnlyChange((v) => !v)}
                    className={`inline-flex min-h-11 items-center rounded-[var(--radius)] border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      specialsOnly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card text-foreground hover:bg-accent"
                    }`}
                  >
                    Chef&apos;s Specials
                  </button>
                  <button
                    type="button"
                    aria-pressed={jainOnly}
                    onClick={() => onJainOnlyChange((v) => !v)}
                    className={`inline-flex min-h-11 items-center rounded-[var(--radius)] border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      jainOnly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card text-foreground hover:bg-accent"
                    }`}
                  >
                    Jain-Friendly
                  </button>
                  <button
                    type="button"
                    aria-pressed={glutenFreeOnly}
                    onClick={() => onGlutenFreeOnlyChange((v) => !v)}
                    className={`inline-flex min-h-11 items-center rounded-[var(--radius)] border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      glutenFreeOnly
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card text-foreground hover:bg-accent"
                    }`}
                  >
                    Gluten-Free
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-mono tabular-nums">
                    Showing {filteredDishes.length} of {DISHES.length}
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex min-h-11 items-center gap-1 px-2 font-medium text-primary underline underline-offset-4 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <RotateCcw className="size-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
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
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                {filteredDishes.map((dish) => {
                  const isHighlighted = highlightedDishId === dish.id;
                  const qty = quantityMap.get(dish.id) ?? 0;

                  return (
                    <article
                      key={dish.id}
                      data-dish-id={dish.id}
                      className={`flex flex-col justify-between rounded-[var(--radius)] border bg-card p-4 transition-colors duration-150 ${
                        isHighlighted
                          ? "border-primary ring-2 ring-primary/60"
                          : dish.badge
                            ? "border-primary/55"
                            : "border-border"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                              {dish.name}
                            </h3>
                          </div>
                          <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-primary">
                            ₹{dish.price}
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {dish.description}
                        </p>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                        <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                          {dish.badge && (
                            <span className="rounded-[calc(var(--radius)-4px)] border border-primary/50 bg-primary/14 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-primary whitespace-nowrap">
                              {dish.badge}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums text-foreground whitespace-nowrap">
                            <Star className="size-3 fill-primary text-primary" aria-hidden="true" />
                            {dish.rating}
                          </span>
                          {dish.jainFriendly && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-foreground/90 whitespace-nowrap">Jain</span>
                            </>
                          )}
                          {dish.glutenFree && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="whitespace-nowrap">GF</span>
                            </>
                          )}
                        </div>

                        {qty > 0 ? (
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, -1)}
                              aria-label={`Decrease quantity of ${dish.name}`}
                              className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-input bg-background text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Minus className="size-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums text-foreground">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, 1)}
                              aria-label={`Increase quantity of ${dish.name}`}
                              className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Plus className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddDish(dish)}
                            aria-label={`Add ${dish.name} to order bag`}
                            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[var(--radius)] border border-primary/50 bg-primary/12 px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
