import * as React from "react";
import { Check, Copy, ExternalLink, MapPin, Phone } from "lucide-react";
import {
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  PHOTO_SLOTS,
  buildWhatsAppInquiryText,
  buildWhatsAppInquiryUrl,
  normalizeIndianPhone,
  validateReservation,
} from "../lib/jharokha-data";
import {
  ActionConfirmButton,
  GrandReveal,
  HairlineRule,
  ResilientImage,
  ShakeField,
  StepProgress,
} from "./ui/MotionPrimitives";
import { DatePickerPopover, SelectControl, pushToast } from "./ui/AccessibleControls";

export type ReservationSectionProps = {
  experience: string;
  guests: string;
  onExperienceChange: (val: string) => void;
  onGuestsChange: (val: string) => void;
};

const TIME_SLOTS = [
  "3:00 PM",
  "4:30 PM",
  "6:00 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
  "10:30 PM",
  "Flexible Banquet Timing",
];

const QUICK_EVENING_CHIPS = ["7:00 PM", "7:30 PM", "8:30 PM", "9:30 PM"] as const;

const GUEST_OPTIONS = [
  "2 Guests",
  "4 Guests",
  "6 Guests",
  "10 Guests",
  "20–40 Group",
  "200–250 Banquet",
];

const EXPERIENCE_OPTIONS = [
  "Rooftop Dining",
  "Indoor Fine Dining",
  "AC Banquet Hall (200–250 Guests)",
];

export function ReservationSection({
  experience,
  guests,
  onExperienceChange,
  onGuestsChange,
}: ReservationSectionProps) {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [date, setDate] = React.useState<string | null>("2026-12-16");
  const [time, setTime] = React.useState("7:30 PM");
  const [notes, setNotes] = React.useState("");

  const [step, setStep] = React.useState(0);
  const [attempt, setAttempt] = React.useState(0);
  const [nameError, setNameError] = React.useState("");
  const [phoneError, setPhoneError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmedRef, setConfirmedRef] = React.useState<string | null>(null);
  const [confirmedUrl, setConfirmedUrl] = React.useState<string | null>(null);
  const [confirmedText, setConfirmedText] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const check = validateReservation({ name, phone });
    setNameError(check.errors.name);
    setPhoneError(check.errors.phone);

    if (!check.valid) {
      setAttempt((a) => a + 1);
      setStep(0);
      setConfirmedRef(null);
      setConfirmedUrl(null);
      pushToast({
        variant: "problem",
        title: "Missing guest details",
        description: "Please provide your name and a 10-digit phone number.",
      });
      return;
    }

    setSubmitting(true);
    const payload = { name, phone, date, time, guests, experience, notes };
    const url = buildWhatsAppInquiryUrl(payload);
    const messageText = buildWhatsAppInquiryText(payload);
    const refId = `JHR-${String(Date.now()).slice(-4)}`;

    /* Doherty Threshold: respond immediately without artificial lag */
    setSubmitting(false);
    setStep(2);
    setConfirmedRef(refId);
    setConfirmedUrl(url);
    setConfirmedText(messageText);
    pushToast({
      variant: "success",
      title: `Booking #${refId} prepared`,
      description: `${name.trim()} · ${experience} (${guests})`,
    });
  }

  async function handleCopy() {
    if (!confirmedText) return;
    try {
      await navigator.clipboard.writeText(confirmedText);
      setCopied(true);
      pushToast({
        variant: "success",
        title: "Inquiry copied",
        description: "Paste directly into WhatsApp if needed.",
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast({
        variant: "problem",
        title: "Copy unavailable",
        description: "Use the Open WhatsApp button below.",
      });
    }
  }

  return (
    <section id="reserve" className="border-b border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <GrandReveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
            Reserve in 30 Seconds · Concierge Desk
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Reserve your table or{" "}
            <span className="italic font-normal text-primary">banquet date</span>
          </h2>
          <HairlineRule className="mt-8" />
        </GrandReveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <GrandReveal delay={0.06} className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Send rooftop, indoor fine-dining, or 200–250 guest AC banquet requests directly to
                our hospitality desk on WhatsApp. Peak rooftop seating (7:30 PM – 9:30 PM) fills early.
              </p>

              <div className="relative mt-6 overflow-hidden rounded-[var(--radius)] border border-primary/35 bg-[#110E0B] p-1.5 shadow-lg">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius)-4px)]">
                  <ResilientImage
                    src={PHOTO_SLOTS.banquet}
                    alt="Jharokha Fine Dine indoor dining and AC banquet hall"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-3.5 size-3.5 border-l border-t border-[#CFA962]/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-3.5 size-3.5 border-r border-t border-[#CFA962]/70"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
              <p className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{JHAROKHA_INFO.address}</span>
              </p>
              <p className="flex flex-wrap items-center gap-2.5 text-foreground">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href={JHAROKHA_LINKS.phoneHref} className="font-mono text-sm font-medium underline underline-offset-4">
                  {JHAROKHA_LINKS.phoneLabel}
                </a>
                <span aria-hidden="true" className="text-muted-foreground">·</span>
                <a
                  href={JHAROKHA_LINKS.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Google Maps
                </a>
              </p>
            </div>
          </GrandReveal>

          <GrandReveal delay={0.12} className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-card p-6 shadow-md sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/25 to-transparent"
              />
              <StepProgress
                steps={["Guest Details", "Date & Space", "WhatsApp Ready"]}
                value={step}
                className="mb-6"
              />

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ShakeField
                    label="Full Name *"
                    placeholder="e.g. Aarav Mehta"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (e.target.value.trim()) setNameError("");
                      if (step === 0 && e.target.value.trim() && phone.trim()) setStep(1);
                    }}
                    error={nameError}
                    attempt={attempt}
                    autoComplete="name"
                    className="[&_input]:min-h-11"
                  />
                  <div>
                    <ShakeField
                      label="Phone Number *"
                      type="tel"
                      inputMode="tel"
                      placeholder="e.g. 94251 45777 or +91 ..."
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (normalizeIndianPhone(e.target.value).valid) setPhoneError("");
                        if (step === 0 && name.trim() && e.target.value.trim()) setStep(1);
                      }}
                      error={phoneError}
                      attempt={attempt}
                      autoComplete="tel"
                      className="[&_input]:min-h-11"
                    />
                    {!phoneError && (
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Spaces, leading 0, or +91 accepted automatically.
                      </p>
                    )}
                  </div>
                </div>

                {/* Tesler's Law: one-tap smart evening seating chips */}
                <div>
                  <span className="block text-xs font-medium text-foreground">
                    Popular Evening Seating Slots
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label="Popular evening seating times">
                    {QUICK_EVENING_CHIPS.map((slot) => {
                      const active = time === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setTime(slot);
                            setStep((s) => Math.max(s, 1));
                          }}
                          className={`inline-flex min-h-11 items-center rounded-[var(--radius)] border px-3.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-input bg-background text-foreground hover:bg-accent"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-1.5">
                    <label htmlFor="res-date" className="text-xs font-medium text-foreground">
                      Preferred Date
                    </label>
                    <DatePickerPopover
                      id="res-date"
                      today="2026-12-15"
                      min="2026-12-15"
                      value={date}
                      onValueChange={(iso) => {
                        setDate(iso);
                        setStep((s) => Math.max(s, 1));
                      }}
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <label htmlFor="res-time" className="text-xs font-medium text-foreground">
                      Or Select Any Service Time
                    </label>
                    <SelectControl
                      id="res-time"
                      label="Preferred time"
                      value={time}
                      onValueChange={(val) => {
                        setTime(val);
                        setStep((s) => Math.max(s, 1));
                      }}
                      options={TIME_SLOTS}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-1.5">
                    <label htmlFor="res-guests" className="text-xs font-medium text-foreground">
                      Number of Guests
                    </label>
                    <SelectControl
                      id="res-guests"
                      label="Number of guests"
                      value={guests}
                      onValueChange={onGuestsChange}
                      options={GUEST_OPTIONS}
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <label htmlFor="res-experience" className="text-xs font-medium text-foreground">
                      Experience Type
                    </label>
                    <SelectControl
                      id="res-experience"
                      label="Experience type"
                      value={experience}
                      onValueChange={onExperienceChange}
                      options={EXPERIENCE_OPTIONS}
                    />
                  </div>
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="res-notes" className="text-xs font-medium text-foreground">
                    Dietary / Event Notes
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Jain preparation required, birthday table setup, or custom banquet menu..."
                    className="w-full rounded-[var(--radius)] border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ActionConfirmButton loading={submitting} done={Boolean(confirmedUrl)}>
                    Prepare WhatsApp Inquiry
                  </ActionConfirmButton>
                </div>
              </form>

              {confirmedUrl && confirmedRef && (
                <div
                  data-testid="whatsapp-confirmation"
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-[var(--radius)] border border-primary/50 bg-secondary/70 p-4 sm:p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    Host Desk Confirmation · #{confirmedRef}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-foreground">
                    We look forward to hosting you, {name.trim()}.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Your {experience} summary for {guests} ({date ?? "Flexible"} · {time}) is ready for WhatsApp ({JHAROKHA_LINKS.whatsappLabel}).
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap rounded border border-border bg-background/80 p-3 font-mono text-xs leading-relaxed text-muted-foreground">
                    {confirmedText}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={confirmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius)] bg-primary px-4 text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>Open WhatsApp Inquiry</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {copied ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                      <span>{copied ? "Copied" : "Copy Inquiry Text"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </GrandReveal>
        </div>
      </div>
    </section>
  );
}
