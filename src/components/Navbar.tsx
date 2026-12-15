import * as React from "react";
import { Menu, ShoppingBag } from "lucide-react";

export type NavbarProps = {
  onOpenMenuDrawer: () => void;
  cartCount: number;
  onOpenCart: () => void;
};

const LEFT_LINKS = [
  { label: "Spaces", href: "#spaces" },
  { label: "Menu", href: "#menu" },
  { label: "Banquet", href: "#banquet" },
];

export function Navbar({ onOpenMenuDrawer, cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-background/94 backdrop-blur-md shadow-xs"
          : "border-b border-white/10 bg-[#0B0907]/92 text-[#F5EFE4] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[4.5rem] sm:px-6 md:grid md:grid-cols-3 md:gap-8">
        {/* Zone 1: Left navigation */}
        <div className="flex items-center md:justify-self-start">
          <button
            type="button"
            onClick={onOpenMenuDrawer}
            aria-label="Open navigation and quick booking menu"
            className={`inline-flex size-11 items-center justify-center rounded-[var(--radius)] border transition-colors md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              scrolled
                ? "border-border bg-card text-foreground hover:bg-accent"
                : "border-white/20 bg-white/5 text-[#FAF5EC] hover:bg-white/12"
            }`}
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {LEFT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-[#D9D0C2] hover:text-[#FAF5EC]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#CFA962] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>
        </div>

        {/* Zone 2: Centered architectural luxury wordmark */}
        <a
          href="#top"
          className="group flex flex-col items-center md:justify-self-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            className={`font-display text-lg font-semibold uppercase tracking-[0.14em] transition-colors sm:text-[1.65rem] sm:tracking-[0.22em] ${
              scrolled ? "text-foreground" : "text-[#FAF5EC]"
            }`}
          >
            Jharokha
          </span>
          <span
            className={`hidden font-mono text-[9px] uppercase tracking-[0.34em] sm:block ${
              scrolled ? "text-primary" : "text-[#CFA962]"
            }`}
          >
            Fine Dine · Burhanpur
          </span>
        </a>

        {/* Zone 3: Right secondary link + Bag + Primary CTA */}
        <div className="flex items-center justify-end gap-2 sm:gap-4 md:justify-self-end">
          <a
            href="#reviews"
            className={`group relative hidden py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 lg:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-[#D9D0C2] hover:text-[#FAF5EC]"
            }`}
          >
            <span>Reviews</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#CFA962] transition-transform duration-300 group-hover:scale-x-100"
            />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order bag (${cartCount} items)`}
            className={`relative inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-[var(--radius)] border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              scrolled
                ? "border-border bg-card text-foreground hover:bg-accent"
                : "border-white/20 bg-white/5 text-[#FAF5EC] hover:bg-white/12"
            }`}
          >
            <ShoppingBag className="size-4 text-[#CFA962]" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span
                data-testid="header-cart-count"
                className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#CFA962] px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#14100B]"
              >
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#reserve"
            className={`inline-flex min-h-11 items-center rounded-[var(--radius)] px-3 text-[11px] font-semibold uppercase tracking-[0.1em] transition-all whitespace-nowrap shrink-0 sm:px-5 sm:text-xs sm:tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              scrolled
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "border border-[#CFA962]/65 bg-[#CFA962] text-[#14100B] hover:bg-[#DCB974]"
            }`}
          >
            <span className="sm:hidden">Reserve</span>
            <span className="hidden sm:inline">Reserve Table</span>
          </a>
        </div>
      </div>
    </header>
  );
}
