/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { MotionConfig } from "motion/react";
import {
  DISHES,
  DINING_TIERS,
  GUEST_REVIEWS,
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  MENU_CATEGORIES,
  type CartItem,
  type Dish,
  type MenuCategory,
} from "./lib/jharokha-data";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SpacesBentoSection } from "./components/SpacesBentoSection";
import { MenuShowcaseSection } from "./components/MenuShowcaseSection";
import { BanquetAndReviewsSection } from "./components/BanquetAndReviewsSection";
import { ReservationSection } from "./components/ReservationSection";
import { FooterSection } from "./components/FooterSection";
import { OrderCartDrawer, StickyCartBar } from "./components/OrderCartDrawer";
import {
  CommandPaletteModal,
  ConciergeDrawer,
  ToastViewport,
  type CommandAction,
} from "./components/ui/AccessibleControls";

export default function App() {
  const [dark, setDark] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState<"All" | MenuCategory>("All");
  const [jainOnly, setJainOnly] = React.useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = React.useState(false);
  const [specialsOnly, setSpecialsOnly] = React.useState(false);
  const [menuSearch, setMenuSearch] = React.useState("");
  const [highlightedDishId, setHighlightedDishId] = React.useState<string | null>(null);
  const [experience, setExperience] = React.useState("Rooftop Dining");
  const [guests, setGuests] = React.useState("4 Guests");
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const cartCount = React.useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  function handleAddDish(dish: Dish) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(dishId: string, delta: number) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleSelectSpaceOrTier(nextExperience: string, nextGuests: string) {
    setExperience(nextExperience);
    setGuests(nextGuests);
  }

  const paletteActions: CommandAction[] = React.useMemo(
    () => [
      {
        id: "cmd-order-bag",
        group: "Order & Dining Bag",
        label:
          cartCount > 0
            ? `Open Order Bag (${cartCount} ${cartCount === 1 ? "dish" : "dishes"})`
            : "Open Direct Order Bag",
        subtitle: `Complimentary ${JHAROKHA_INFO.complimentaryDessertName} on orders ₹${JHAROKHA_INFO.complimentaryDessertThreshold}+`,
        hint: "Bag",
        keywords: "cart bag order online checkout takeaway delivery gulab jamun",
        onSelect: () => setCartOpen(true),
      },
      {
        id: "cmd-call",
        group: "Contacts & Location",
        label: `Call Restaurant Desk (${JHAROKHA_LINKS.phoneLabel})`,
        subtitle: "Direct phone line for table reservations & banquet inquiries",
        hint: "Call",
        keywords: "phone telephone mobile number contact call desk 9425145777",
        href: JHAROKHA_LINKS.phoneHref,
      },
      {
        id: "cmd-whatsapp",
        group: "Contacts & Location",
        label: `WhatsApp Inquiry (${JHAROKHA_LINKS.whatsappLabel})`,
        subtitle: "Instant messaging for bookings, Jain notes & banquet dates",
        hint: "WhatsApp",
        keywords: "whatsapp chat message contact number booking 9425145777",
        href: JHAROKHA_LINKS.whatsappBase,
        external: true,
      },
      {
        id: "cmd-maps",
        group: "Contacts & Location",
        label: "Google Maps Directions — Sindhi Basti, Burhanpur",
        subtitle: JHAROKHA_INFO.address,
        hint: "Directions",
        keywords: "map directions location address rajasthani bhavan rana ji building burhanpur 450331",
        href: JHAROKHA_LINKS.mapsHref,
        external: true,
      },
      {
        id: "cmd-hours",
        group: "Contacts & Location",
        label: `Opening Hours · Daily ${JHAROKHA_INFO.hours}`,
        subtitle: `${JHAROKHA_INFO.shortAddress} · Open every evening`,
        hint: "Hours",
        keywords: "timings open close hours evening afternoon schedule",
        onSelect: () => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "cmd-desk",
        group: "Contacts & Location",
        label: "Open Quick Desk Drawer",
        subtitle: "View all phone, WhatsApp, delivery, and social shortcuts",
        hint: "Drawer",
        keywords: "concierge quick desk shortcuts contact",
        onSelect: () => setDrawerOpen(true),
      },
      {
        id: "cmd-instagram",
        group: "Socials & Delivery",
        label: `Instagram (${JHAROKHA_LINKS.instagramLabel})`,
        subtitle: "Follow Jharokha Fine Dine photos, reels & updates",
        hint: "Instagram",
        keywords: "instagram social media insta profile follow photos",
        href: JHAROKHA_LINKS.instagramHref,
        external: true,
      },
      {
        id: "cmd-zomato",
        group: "Socials & Delivery",
        label: "Order Online on Zomato",
        subtitle: "Jharokha Fine Dine Restaurant, Burhanpur",
        hint: "Zomato",
        keywords: "zomato food delivery order online pure veg",
        href: JHAROKHA_LINKS.zomatoHref,
        external: true,
      },
      {
        id: "cmd-swiggy",
        group: "Socials & Delivery",
        label: "Order Online on Swiggy",
        subtitle: "Jharokha Fine Dine Restaurant, Burhanpur",
        hint: "Swiggy",
        keywords: "swiggy food delivery order online pure veg",
        href: JHAROKHA_LINKS.swiggyHref,
        external: true,
      },
      {
        id: "cmd-reserve",
        group: "Spaces & Booking",
        label: "Reserve a Table or Banquet Date",
        subtitle: "Prefill WhatsApp inquiry in 30s for rooftop, indoor, or banquet",
        hint: "Form",
        keywords: "book table reservation inquiry date time",
        onSelect: () => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "cmd-rooftop",
        group: "Spaces & Booking",
        label: "Open-Air Rooftop Terrace",
        subtitle: "Sunset & starlit tables · 3:00 PM – 11:00 PM",
        hint: "Book Rooftop",
        keywords: "rooftop terrace outdoor evening dinner",
        onSelect: () => {
          handleSelectSpaceOrTier("Rooftop Dining", "4 Guests");
          document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "cmd-indoor",
        group: "Spaces & Booking",
        label: "Climate-Controlled Indoor Fine Dining",
        subtitle: "Calm AC dining hall for families & multi-generational dinners",
        hint: "Book Indoor",
        keywords: "indoor dining ac room family dinner",
        onSelect: () => {
          handleSelectSpaceOrTier("Indoor Fine Dining", "4 Guests");
          document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "cmd-banquet",
        group: "Spaces & Booking",
        label: "AC Banquet Hall (200–250 Guests)",
        subtitle: "Weddings, receptions, custom pure-veg & Jain menus",
        hint: "Inquire",
        keywords: "banquet hall party wedding reception event celebration 200 250",
        onSelect: () => {
          handleSelectSpaceOrTier("AC Banquet Hall (200–250 Guests)", "200–250 Banquet");
          document.getElementById("banquet")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      ...DINING_TIERS.map((tier) => ({
        id: `cmd-tier-${tier.id}`,
        group: "Dining Formats",
        label: tier.name,
        subtitle: tier.description,
        hint: tier.standardLabel,
        keywords: tier.features.join(" "),
        onSelect: () => {
          handleSelectSpaceOrTier(tier.experienceValue, tier.guestDefault);
          document.getElementById("banquet")?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      {
        id: "cmd-reviews",
        group: "Spaces & Booking",
        label: "Guest Reviews & Jain Kitchen FAQ",
        subtitle: `${GUEST_REVIEWS.length} verified guest impressions & dietary notes`,
        hint: "Reviews",
        keywords: "reviews testimonials ratings jain kitchen faq questions",
        onSelect: () => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "cmd-theme",
        group: "Appearance",
        label: dark ? "Switch to Daylight Theme" : "Switch to Evening Theme",
        subtitle: "Toggle between light and dark dining palette",
        hint: "Theme",
        keywords: "dark light mode theme appearance daylight evening",
        onSelect: () => setDark((d) => !d),
      },
      {
        id: "cmd-specials-filter",
        group: "Menu Categories",
        label: "Chef's Specials & Top Bestsellers",
        subtitle: "Curated highest-rated signature pure-veg dishes",
        hint: "Specials",
        keywords: "chef special bestseller signature recommended top rated",
        onSelect: () => {
          setActiveCategory("All");
          setSpecialsOnly(true);
          setJainOnly(false);
          setGlutenFreeOnly(false);
          setMenuSearch("");
          setHighlightedDishId(null);
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "cmd-jain-filter",
        group: "Menu Categories",
        label: "Show Jain-Friendly Menu Only",
        subtitle: "Dishes prepared without onion, garlic, or root vegetables",
        hint: "Jain Filter",
        keywords: "jain pure veg no onion garlic fasting dietary menu",
        onSelect: () => {
          setActiveCategory("All");
          setJainOnly(true);
          setGlutenFreeOnly(false);
          setSpecialsOnly(false);
          setMenuSearch("");
          setHighlightedDishId(null);
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "cmd-gf-filter",
        group: "Menu Categories",
        label: "Show Gluten-Free Pure-Veg Menu",
        subtitle: "Curated curries, tandoor skewers, rice & chaat without wheat",
        hint: "Gluten-Free",
        keywords: "gluten free gf rice paneer tandoor soup chaat dietary",
        onSelect: () => {
          setActiveCategory("All");
          setGlutenFreeOnly(true);
          setJainOnly(false);
          setSpecialsOnly(false);
          setMenuSearch("");
          setHighlightedDishId(null);
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      ...MENU_CATEGORIES.map((category) => ({
        id: `cmd-cat-${category}`,
        group: "Menu Categories",
        label: category === "All" ? "Full Pure-Veg Menu (All Categories)" : category,
        subtitle: `Browse ${
          category === "All"
            ? DISHES.length
            : DISHES.filter((d) => d.category === category).length
        } dishes · ${JHAROKHA_INFO.priceRange}`,
        hint: "Category",
        keywords: `menu category ${category} dishes food`,
        onSelect: () => {
          setActiveCategory(category);
          setJainOnly(false);
          setGlutenFreeOnly(false);
          setSpecialsOnly(false);
          setMenuSearch("");
          setHighlightedDishId(null);
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      ...DISHES.map((dish) => ({
        id: `cmd-dish-${dish.id}`,
        group: `Menu · ${dish.category}`,
        label: dish.name,
        subtitle: dish.description,
        hint: `₹${dish.price}`,
        keywords: [
          "menu",
          "dish",
          "food",
          "pure veg",
          dish.category,
          dish.jainFriendly ? "jain friendly" : "jain on request",
          dish.glutenFree ? "gluten free" : "",
          dish.badge ?? "",
        ].join(" "),
        onSelect: () => {
          setActiveCategory(dish.category);
          setJainOnly(false);
          setGlutenFreeOnly(false);
          setSpecialsOnly(false);
          setMenuSearch("");
          setHighlightedDishId(dish.id);
        },
      })),
    ],
    [dark, cartCount]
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

        <OrderCartDrawer
          open={cartOpen}
          onOpenChange={setCartOpen}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onClearCart={() => setCartItems([])}
        />

        <ConciergeDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          title="Jharokha Concierge"
          subtitle={`${JHAROKHA_INFO.shortAddress} · ${JHAROKHA_INFO.hours}`}
        >
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setPaletteOpen(true);
            }}
            className="mb-3 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground hover:bg-accent"
          >
            Quick Find (Menu, Contacts &amp; Socials)
          </button>

          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setCartOpen(true);
            }}
            className="mb-4 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius)] bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Open Order Bag ({cartCount})
          </button>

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
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              WhatsApp {JHAROKHA_LINKS.whatsappLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.phoneHref}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Call {JHAROKHA_LINKS.phoneLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.zomatoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Order on Zomato
            </a>
            <a
              href={JHAROKHA_LINKS.swiggyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Order on Swiggy
            </a>
            <a
              href={JHAROKHA_LINKS.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Instagram {JHAROKHA_LINKS.instagramLabel}
            </a>
            <a
              href={JHAROKHA_LINKS.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-4 text-sm font-medium text-foreground"
            >
              Google Maps Directions
            </a>
          </div>
        </ConciergeDrawer>

        <Navbar
          onOpenMenuDrawer={() => setDrawerOpen(true)}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="overflow-x-clip">
          <HeroSection
            dark={dark}
            onToggleTheme={() => setDark((d) => !d)}
            onOpenPalette={() => setPaletteOpen(true)}
            onOpenConcierge={() => setDrawerOpen(true)}
            onOpenCart={() => setCartOpen(true)}
            cartCount={cartCount}
          />
          <SpacesBentoSection onSelectExperience={handleSelectSpaceOrTier} />
          <MenuShowcaseSection
            activeCategory={activeCategory}
            onCategoryChange={(cat) => {
              setActiveCategory(cat);
              setHighlightedDishId(null);
            }}
            jainOnly={jainOnly}
            onJainOnlyChange={setJainOnly}
            glutenFreeOnly={glutenFreeOnly}
            onGlutenFreeOnlyChange={setGlutenFreeOnly}
            specialsOnly={specialsOnly}
            onSpecialsOnlyChange={setSpecialsOnly}
            search={menuSearch}
            onSearchChange={(val) => {
              setMenuSearch(val);
              setHighlightedDishId(null);
            }}
            highlightedDishId={highlightedDishId}
            cartItems={cartItems}
            onAddDish={handleAddDish}
            onUpdateQuantity={handleUpdateQuantity}
            onOpenCart={() => setCartOpen(true)}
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

        {!cartOpen && (
          <StickyCartBar items={cartItems} onOpenCart={() => setCartOpen(true)} />
        )}
      </div>
    </MotionConfig>
  );
}
