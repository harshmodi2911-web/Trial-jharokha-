import { Menu } from "lucide-react";

export type NavbarProps = {
  onOpenMenuDrawer: () => void;
};

const NAV_LINKS = [
  { label: "Spaces", href: "#spaces" },
  { label: "Menu", href: "#menu" },
  { label: "Banquet", href: "#banquet" },
  { label: "Reviews", href: "#reviews" },
  { label: "Reserve", href: "#reserve" },
];

export function Navbar({ onOpenMenuDrawer }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-foreground whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Jharokha
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reserve"
            className="hidden rounded-[var(--radius)] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 md:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Reserve a Table
          </a>
          <button
            type="button"
            onClick={onOpenMenuDrawer}
            aria-label="Open navigation and quick booking menu"
            className="inline-flex size-10 items-center justify-center rounded-[var(--radius)] border border-border bg-card text-foreground hover:bg-accent md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
