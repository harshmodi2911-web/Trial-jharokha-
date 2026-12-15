/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { MotionConfig } from "motion/react";
import { DISHES, JHAROKHA_INFO, JHAROKHA_LINKS, type MenuCategory } from "./lib/jharokha-data";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SpacesBentoSection } from "./components/SpacesBentoSection";
import { MenuShowcaseSection } from "./components/MenuShowcaseSection";
import { BanquetAndReviewsSection } from "./components/BanquetAndReviewsSection";
import { ReservationSection } from "./components/ReservationSection";
import { FooterSection } from "./components/FooterSection";
import {
  CommandPaletteModal,
  ConciergeDrawer,
  ToastViewport,
  type CommandAction,
} from "./components/ui/AccessibleControls";

export default function App() {
  const [dark, setDark] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState<"All" | MenuCategory>("All");
  const [experience, setExperience] = React.useState("Rooftop Dining");
  const [guests, setGuests] = React.useState("4 Guests");
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function handleSelectSpaceOrTier(nextExperience: string, nextGuests: string) {
    setExperience(nextExperience);
    setGuests(nextGuests);
  }

  const paletteActions: CommandAction[] = React.useMemo(
    () => [
      {
        id: "cmd-reserve",
        group: "Actions",
        label: "Reserve Table or AC Banquet",
        hint: "Jump to form",
        onSelect: () => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "cmd-theme",
        group: "Appearance",
        label: dark ? "Switch to Daylight Theme" : "Switch to Evening Theme",
        hint: "Toggle mode",
        onSelect: () => setDark((d) => !d),
      },
      {
        id: "cmd-zomato",
        group: "Delivery",
        label: "Order on Zomato",
        hint: "External link",
        onSelect: () => {
          const el = document.querySelector<HTMLAnchorElement>(`a[href="${JHAROKHA_LINKS.zomatoHref}"]`);
          el?.click();
        },
      },
      {
        id: "cmd-swiggy",
        group: "Delivery",
        label: "Order on Swiggy",
        hint: "External link",
        onSelect: () => {
          const el = document.querySelector<HTMLAnchorElement>(`a[href="${JHAROKHA_LINKS.swiggyHref}"]`);
          el?.click();
        },
      },
      ...DISHES.slice(0, 6).map((dish) => ({
        id: `cmd-dish-${dish.id}`,
        group: dish.category,
        label: dish.name,
        hint: `₹${dish.price}`,
        onSelect: () => {
          setActiveCategory(dish.category);
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        },
      })),
    ],
    [dark]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <ToastViewport />

        <CommandPaletteModal
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          actions={paletteActions}
        />

        <ConciergeDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          title="Jharokha Concierge"
          subtitle={`${JHAROKHA_INFO.shortAddress} · ${JHAROKHA_INFO.hours}`}
        >
          <nav aria-label="Drawer navigation" className="space-y-1 border-b border-border pb-4">
            {[
              { label: "Spaces & Rooftop", href: "#spaces" },
              { label: "Curated Pure-Veg Menu", href: "#menu" },
              { label: "Banquet Packages", href: "#banquet" },
              { label: "Guest Reviews", href: "#reviews" },
              { label: "Reserve a Table", href: "#reserve" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="block rounded-[var(--radius)] px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 grid gap-2.5">
            <a
              href={JHAROKHA_LINKS.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              WhatsApp {JHAROKHA_LINKS.whatsappLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.phoneHref}
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Call {JHAROKHA_LINKS.phoneLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Order on Zomato
            </a>
            <a
              href={JHAROKHA_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Order on Swiggy
            </a>
            <a
              href={JHAROKHA_LINKS.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Instagram {JHAROKHA_LINKS.instagramLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Google Maps Directions
            </a>
          </div>
        </ConciergeDrawer>

        <Navbar onOpenMenuDrawer={() => setDrawerOpen(true)} />

        <main className="overflow-x-clip">
          <HeroSection
            dark={dark}
            onToggleTheme={() => setDark((d) => !d)}
            onOpenPalette={() => setPaletteOpen(true)}
            onOpenConcierge={() => setDrawerOpen(true)}
          />
          <SpacesBentoSection onSelectExperience={handleSelectSpaceOrTier} />
          <MenuShowcaseSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <BanquetAndReviewsSection onSelectTier={handleSelectSpaceOrTier} />
          <ReservationSection
            experience={experience}
            guests={guests}
            onExperienceChange={setExperience}
            onGuestsChange={setGuests}
          />
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}
