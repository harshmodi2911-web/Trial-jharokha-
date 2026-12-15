import { JHAROKHA_INFO, JHAROKHA_LINKS } from "../lib/jharokha-data";

export function FooterSection() {
  return (
    <footer className="bg-background py-14 text-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-bold tracking-tight text-foreground">
              {JHAROKHA_INFO.brand}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {JHAROKHA_INFO.tagline} in Burhanpur.
            </p>
            <p className="mt-4 font-mono text-xs tabular-nums text-foreground">
              Open Daily · {JHAROKHA_INFO.hours}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label="Visit and hours">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Visit Us
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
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
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Connect
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a href={JHAROKHA_LINKS.phoneHref} className="hover:underline underline-offset-4">
                    Call {JHAROKHA_LINKS.phoneLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    WhatsApp {JHAROKHA_LINKS.whatsappLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Instagram {JHAROKHA_LINKS.instagramLabel}
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Order online">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Order Online
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={JHAROKHA_LINKS.zomatoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Order on Zomato
                  </a>
                </li>
                <li>
                  <a
                    href={JHAROKHA_LINKS.swiggyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Order on Swiggy
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:underline underline-offset-4">
                    Reserve a Table
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 {JHAROKHA_INFO.fullBrand}, Burhanpur.</p>
          <p>100% Pure-Veg &amp; Jain-Friendly Kitchen</p>
        </div>
      </div>
    </footer>
  );
}
