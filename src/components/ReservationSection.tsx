import * as React from "react";
import { Check, Copy, ExternalLink, MapPin, Phone } from "lucide-react";
import {
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  PHOTO_SLOTS,
  buildWhatsAppInquiryText,
  buildWhatsAppInquiryUrl,
  validateReservation,
} from "../lib/jharokha-data";
import {
  ActionConfirmButton,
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
      setConfirmedUrl(null);
      pushToast({
        variant: "problem",
        title: "Missing guest details",
        description: "Please provide your full name and a 10-digit phone number.",
      });
      return;
    }

    setSubmitting(true);
    const payload = { name, phone, date, time, guests, experience, notes };
    const url = buildWhatsAppInquiryUrl(payload);
    const messageText = buildWhatsAppInquiryText(payload);

    window.setTimeout(() => {
      setSubmitting(false);
      setStep(2);
      setConfirmedUrl(url);
      setConfirmedText(messageText);
      pushToast({
        variant: "success",
        title: "WhatsApp inquiry prepared",
        description: `${name.trim()} · ${experience} (${guests})`,
      });
    }, 260);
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
    <section id="reserve" className="border-b border-border bg-background py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Reservations &amp; Banquet Concierge
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Reserve your table or banquet date
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Send rooftop, indoor, or 200–250 guest AC banquet requests directly to our
              hospitality desk on WhatsApp.
            </p>

            <div className="mt-6 overflow-hidden rounded-[var(--radius)] border border-border bg-card">
              <div className="aspect-[16/9] w-full">
                <ResilientImage
                  src={PHOTO_SLOTS.banquet}
                  alt="Jharokha Fine Dine indoor dining and AC banquet hall"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm">
            <p className="flex items-start gap-2.5 text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{JHAROKHA_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-foreground">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={JHAROKHA_LINKS.phoneHref} className="font-medium underline underline-offset-4">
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
        </div>

        <div className="min-w-0 rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8 lg:col-span-7">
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
              />
              <ShakeField
                label="Phone Number *"
                type="tel"
                inputMode="tel"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (e.target.value.replace(/\D/g, "").length >= 10) setPhoneError("");
                  if (step === 0 && name.trim() && e.target.value.trim()) setStep(1);
                }}
                error={phoneError}
                attempt={attempt}
                autoComplete="tel"
              />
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
                  Preferred Time (3:00 PM – 11:00 PM)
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

          {confirmedUrl && (
            <div
              data-testid="whatsapp-confirmation"
              role="status"
              aria-live="polite"
              className="mt-6 rounded-[var(--radius)] border border-primary/50 bg-secondary/70 p-4"
            >
              <p className="text-sm font-semibold text-foreground">
                Your inquiry is ready for WhatsApp ({JHAROKHA_LINKS.whatsappLabel})
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-mono text-xs leading-relaxed text-muted-foreground">
                {confirmedText}
              </pre>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={confirmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius)] bg-primary px-4 text-xs font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Open WhatsApp Inquiry</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius)] border border-input bg-card px-3.5 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {copied ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                  <span>{copied ? "Copied" : "Copy Inquiry Text"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
