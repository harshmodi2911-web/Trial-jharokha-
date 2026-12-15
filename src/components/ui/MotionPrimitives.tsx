import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, UtensilsCrossed } from "lucide-react";
import { cn } from "../../lib/utils";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function GrandReveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div aria-hidden="true" className={cn("h-px w-full bg-primary/40", className)} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={cn("h-px w-full origin-left bg-gradient-to-r from-primary/70 via-primary/25 to-transparent", className)}
    />
  );
}

export function MarqueeTicker({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden border-y border-white/12 bg-[#070605] py-3 text-[#D9C7A3]",
        className
      )}
    >
      <div className="flex w-max items-center">
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            className={cn(
              "flex shrink-0 items-center gap-8 pr-8",
              !reduced && "animate-jharokha-marquee"
            )}
          >
            {items.map((text, idx) => (
              <span
                key={`${loopIndex}-${idx}`}
                className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.26em] whitespace-nowrap"
              >
                <span>{text}</span>
                <span className="size-1 rotate-45 bg-[#CFA962]/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export type ResilientImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function ResilientImage({ src, alt, className, priority = false }: ResilientImageProps) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary via-muted to-background p-4 text-center",
          className
        )}
      >
        <UtensilsCrossed className="size-6 text-primary/70" aria-hidden="true" />
        <span className="max-w-[20ch] text-xs text-muted-foreground">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      decoding={priority ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

export type ZoomMediaCardProps = {
  src: string;
  alt: string;
  title: string;
  meta: string;
  price?: string;
  actionLabel?: string;
  aspectClass?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
};

export function ZoomMediaCard({
  src,
  alt,
  title,
  meta,
  price,
  actionLabel = "Explore",
  aspectClass = "aspect-[4/3]",
  onClick,
  href,
  className,
}: ZoomMediaCardProps) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);

  const inner = (
    <>
      <div className={cn("overflow-hidden rounded-[calc(var(--radius)-2px)] bg-muted", aspectClass)}>
        <div
          className="h-full w-full"
          style={{
            transform: hovered && !reduced ? "scale(1.06)" : "scale(1)",
            transition: reduced ? "none" : "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <ResilientImage src={src} alt={alt} />
        </div>
      </div>
      <div className="mt-3.5 px-1 pb-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
            {title}
          </p>
          {price ? (
            <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-primary">
              {price}
            </span>
          ) : (
            <span
              className="shrink-0 text-xs font-medium text-muted-foreground transition-opacity duration-200"
              style={{ opacity: hovered ? 1 : 0.7 }}
            >
              {actionLabel}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{meta}</p>
      </div>
    </>
  );

  const sharedClass = cn(
    "group block w-full rounded-[var(--radius)] border border-border bg-card p-3 text-left transition-colors duration-200 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className
  );

  if (href) {
    return (
      <a
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={sharedClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={sharedClass}
    >
      {inner}
    </button>
  );
}

export type PerspectiveCarouselProps = {
  items: React.ReactNode[];
  label?: string;
  className?: string;
};

export function PerspectiveCarousel({
  items,
  label = "Guest impressions and venue highlights",
  className,
}: PerspectiveCarouselProps) {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [dragOffset, setDragOffset] = React.useState(0);
  const dragStart = React.useRef<number | null>(null);
  const count = items.length;

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + count) % count);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative select-none", className)}
    >
      <div
        onPointerDown={(e) => {
          if (reduced) return;
          dragStart.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (reduced || dragStart.current === null) return;
          setDragOffset(e.clientX - dragStart.current);
        }}
        onPointerUp={() => {
          if (dragStart.current !== null) {
            if (dragOffset < -45) step(1);
            else if (dragOffset > 45) step(-1);
          }
          dragStart.current = null;
          setDragOffset(0);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
          setDragOffset(0);
        }}
        className="relative flex min-h-[268px] items-center justify-center overflow-hidden py-4 touch-pan-y"
      >
        {items.map((node, i) => {
          let offset = i - activeIndex;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const isVisible = abs <= 2;

          return (
            <motion.div
              key={i}
              aria-hidden={offset !== 0}
              initial={false}
              animate={{
                x: offset * 290 + (offset === 0 ? dragOffset * 0.35 : 0),
                scale: offset === 0 ? 1 : abs === 1 ? 0.9 : 0.8,
                opacity: !isVisible ? 0 : offset === 0 ? 1 : abs === 1 ? 0.72 : 0.32,
                zIndex: 10 - abs,
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 28 }
              }
              className="absolute w-[min(86vw,356px)]"
              style={{ pointerEvents: offset === 0 ? "auto" : "none" }}
            >
              {node}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous slide"
          className="inline-flex h-9 items-center gap-1 rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="size-3.5" aria-hidden="true" />
          <span>Prev</span>
        </button>
        <span className="font-mono text-xs tabular-nums text-muted-foreground" aria-live="polite">
          {activeIndex + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next slide"
          className="inline-flex h-9 items-center gap-1 rounded-[var(--radius)] border border-input bg-card px-4 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap shrink-0"
        >
          <span>Next</span>
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function StepProgress({
  steps,
  value,
  label = "Booking progress",
  className,
}: {
  steps: string[];
  value: number;
  label?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <ol aria-label={label} className={cn("flex items-center gap-2", className)}>
      {steps.map((stepName, i) => {
        const done = i < value;
        const current = i === value;
        const reached = i <= value;

        return (
          <li
            key={stepName}
            aria-current={current ? "step" : undefined}
            className={cn("flex items-center gap-2", i < steps.length - 1 && "flex-1")}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium tabular-nums transition-colors duration-200",
                  reached
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-xs font-medium sm:inline whitespace-nowrap",
                  reached ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {stepName}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="relative h-px flex-1 overflow-hidden bg-border" aria-hidden="true">
                <div
                  className="h-full w-full origin-left bg-primary"
                  style={{
                    transform: done ? "scaleX(1)" : "scaleX(0)",
                    transition: reduced ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export type ShakeFieldProps = Omit<React.ComponentProps<"input">, "ref"> & {
  label: string;
  error?: string;
  attempt?: number;
};

export function ShakeField({
  label,
  error = "",
  attempt = 0,
  className,
  id,
  ...rest
}: ShakeFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;

  React.useEffect(() => {
    if (attempt === 0 || !error || !inputRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames: Keyframe[] = [
      { transform: "translateX(0px)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(-3px)" },
      { transform: "translateX(2px)" },
      { transform: "translateX(0px)" },
    ];
    const anim = inputRef.current.animate(frames, { duration: 320, easing: "linear" });
    return () => anim.cancel();
  }, [attempt, error]);

  const invalid = Boolean(error);

  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={fieldId} className="text-xs font-medium text-foreground">
        {label}
      </label>
      <input
        ref={inputRef}
        id={fieldId}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className={cn(
          "h-10 w-full rounded-[var(--radius)] border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          invalid ? "border-crimson" : "border-input focus:border-primary/70"
        )}
        {...rest}
      />
      {invalid && (
        <p id={errorId} role="alert" className="text-xs font-medium text-crimson dark:text-[#f29b9b]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ActionConfirmButton({
  loading,
  done,
  children,
  doneLabel = "Inquiry Ready",
  className,
}: {
  loading: boolean;
  done: boolean;
  children: React.ReactNode;
  doneLabel?: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:opacity-92 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap shrink-0",
        className
      )}
    >
      {loading ? (
        <>
          <svg viewBox="0 0 24 24" className="size-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" className="opacity-25" />
            <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
          </svg>
          <span>Preparing...</span>
        </>
      ) : done ? (
        <>
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 8.5l3.2 3.2L13 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{doneLabel}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
