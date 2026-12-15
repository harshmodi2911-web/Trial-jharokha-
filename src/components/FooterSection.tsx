import { JHAROKHA_INFO, JHAROKHA_LINKS } from "../lib/jharokha-data";
import { HairlineRule } from "./ui/MotionPrimitives";

export function FooterSection() {
  return (
    <footer className="bg-background py-16 text-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-3xl font-semibold uppercase tracking-[0.2em] text-foreground">
              {JHAROKHA_INFO.brand}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              Fine Dine Restaurant · Burhanpur
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {JHAROKHA_INFO.tagline} in Sindhi Basti, Burhanpur.
            </p>
            <p className="mt-4 font-mono text-xs tabular-nums text-foreground">
              Open Daily · {JHAROKHA_INFO.hours}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label="Visit and hours">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                Visit Us
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                {JHAROKHA_INFO.address}
              </p>
              <a
                href={JHAROKHA_LINKS.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4 hover:opacity-85"
              >
                View on Google Maps
              </a>
            </nav>

            <nav aria-label="Connect with Jharokha">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={JHAROKHA_LINKS.phoneHref} className="hover:text-primary hover:underline underline-offset-4 transition-colors">
                    Call {JHAROKHA_LINKS.phoneLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    WhatsApp {JHAROKHA_LINKS.whatsappLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    Instagram {JHAROKHA_LINKS.instagramLabel}
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Order online">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                Order Online
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={JHAROKHA_LINKS.zomatoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    Order on Zomato
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.swiggyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary hover:underline underline-offset-4 transition-colors"
                  >
                    Order on Swiggy
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-primary hover:underline underline-offset-4 transition-colors">
                    Reserve a Table
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <HairlineRule className="mt-12" />

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-mono text-[11px]">© 2026 {JHAROKHA_INFO.fullBrand}, Burhanpur.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
            100% Pure-Veg &amp; Jain-Friendly Kitchen
          </p>
        </div>
      </div>
    </footer>
  );
}
