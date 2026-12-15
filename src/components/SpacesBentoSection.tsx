import { PHOTO_SLOTS } from "../lib/jharokha-data";
import { ZoomMediaCard } from "./ui/MotionPrimitives";

export type SpacesBentoSectionProps = {
  onSelectExperience: (experience: string, guests: string) => void;
};

export function SpacesBentoSection({ onSelectExperience }: SpacesBentoSectionProps) {
  function jumpToReserve(experience: string, guests: string) {
    onSelectExperience(experience, guests);
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="spaces" className="border-b border-border bg-background py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Our Spaces &amp; Culinary Standard
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Three distinct settings in Sindhi Basti, one pure-veg kitchen
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Select a dining setting below to prefill your reservation or banquet inquiry.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <ZoomMediaCard
            src={PHOTO_SLOTS.rooftop}
            alt="Open-air evening rooftop dining terrace with warm lantern glow"
            title="01. Open-Air Rooftop Terrace"
            meta="Evening breeze · Sunset & starlit tables · 3:00 PM – 11:00 PM"
            actionLabel="Book Rooftop"
            aspectClass="aspect-[16/9]"
            className="lg:col-span-2"
            onClick={() => jumpToReserve("Rooftop Dining", "4 Guests")}
          />

          <ZoomMediaCard
            src={PHOTO_SLOTS["cashew-curry"]}
            alt="100% pure-vegetarian and Jain-friendly cashew-saffron gravy with tandoori rotis"
            title="02. 100% Pure-Veg & Jain Kitchen"
            meta="Dedicated vegetarian prep · Customizable without root vegetables"
            actionLabel="View Menu"
            aspectClass="aspect-[4/3]"
            href="#menu"
          />

          <ZoomMediaCard
            src={PHOTO_SLOTS.banquet}
            alt="Private air-conditioned banquet hall and fine dining room for 200 to 250 guests"
            title="03. AC Banquet Hall (200–250 Guests)"
            meta="Weddings, receptions & family gatherings · Flexible event hours"
            actionLabel="Inquire Banquet"
            aspectClass="aspect-[16/9]"
            className="lg:col-span-2"
            onClick={() => jumpToReserve("AC Banquet Hall (200–250 Guests)", "200–250 Banquet")}
          />

          <div className="flex flex-col justify-between rounded-[var(--radius)] border border-border bg-card p-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                04. Climate-Controlled Indoor Dining
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                Unhurried family evenings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Located near Rajasthani Bhavan, New Rana Ji Building in Sindhi Basti. Calm indoor
                seating designed for multi-generational dinners and celebrations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToReserve("Indoor Fine Dining", "4 Guests")}
              className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-[var(--radius)] border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Reserve Indoor Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
