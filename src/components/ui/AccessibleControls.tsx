import * as React from "react";
import {
  Accordion as AccordionPrimitive,
  Dialog as DialogPrimitive,
  Popover as PopoverPrimitive,
  Select as SelectPrimitive,
  Toast as ToastPrimitive,
} from "radix-ui";
import { CalendarDays, Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "../../lib/utils";

/* ---------------- Toast System ---------------- */
export type ToastVariant = "plain" | "success" | "problem";
export type ToastOptions = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
};

type StoredToast = ToastOptions & { id: string };
const toastListeners = new Set<(items: StoredToast[]) => void>();
let toastQueue: StoredToast[] = [];

export function pushToast(options: ToastOptions) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  toastQueue = [...toastQueue, { ...options, id }];
  toastListeners.forEach((fn) => fn(toastQueue));
}

export function ToastViewport() {
  const [items, setItems] = React.useState<StoredToast[]>(toastQueue);

  React.useEffect(() => {
    toastListeners.add(setItems);
    return () => {
      toastListeners.delete(setItems);
    };
  }, []);

  function dismiss(id: string) {
    toastQueue = toastQueue.filter((item) => item.id !== id);
    toastListeners.forEach((fn) => fn(toastQueue));
  }

  return (
    <ToastPrimitive.Provider label="Notifications" duration={4500}>
      {items.map((item) => (
        <ToastPrimitive.Root
          key={item.id}
          duration={item.duration ?? 4500}
          onOpenChange={(open) => {
            if (!open) dismiss(item.id);
          }}
          className={cn(
            "rounded-[var(--radius)] border bg-popover p-4 text-popover-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            item.variant === "problem" ? "border-crimson" : "border-border"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <ToastPrimitive.Title className="text-sm font-semibold text-foreground">
                {item.title}
              </ToastPrimitive.Title>
              {item.description && (
                <ToastPrimitive.Description className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </ToastPrimitive.Description>
              )}
            </div>
            <ToastPrimitive.Close
              aria-label="Dismiss notification"
              className="rounded-[var(--radius)] p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-3.5" aria-hidden="true" />
            </ToastPrimitive.Close>
          </div>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0" />
    </ToastPrimitive.Provider>
  );
}

/* ---------------- Select Control ---------------- */
export function SelectControl({
  id,
  value,
  onValueChange,
  options,
  label,
}: {
  id?: string;
  value: string;
  onValueChange: (val: string) => void;
  options: string[];
  label?: string;
}) {
  return (
    <SelectPrimitive.Root value={value} onValueChange={onValueChange}>
      <SelectPrimitive.Trigger
        id={id}
        aria-label={label}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-[var(--radius)] border border-input bg-background px-3 text-left text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon>
          <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className="z-50 max-h-64 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[var(--radius)] border border-border bg-popover p-1 text-popover-foreground shadow-lg"
        >
          <SelectPrimitive.Viewport>
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt}
                value={opt}
                className="relative flex cursor-pointer select-none items-center justify-between rounded-[calc(var(--radius)-2px)] px-2.5 py-2 text-sm text-foreground outline-none data-[highlighted]:bg-accent"
              >
                <SelectPrimitive.ItemText>{opt}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator>
                  <Check className="size-4 text-primary" aria-hidden="true" />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

/* ---------------- Calendar Date Picker ---------------- */
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function addDays(iso: string, delta: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + delta)).toISOString().slice(0, 10);
}

function addMonths(ym: string, delta: number): string {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + delta, 1)).toISOString().slice(0, 7);
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function DatePickerPopover({
  id,
  today,
  min,
  value,
  onValueChange,
}: {
  id?: string;
  today: string;
  min?: string;
  value: string | null;
  onValueChange: (iso: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [activeMonth, setActiveMonth] = React.useState((value ?? today).slice(0, 7));

  const [y, m] = activeMonth.split("-").map(Number);
  const firstIso = `${activeMonth}-01`;
  const [fy, fm, fd] = firstIso.split("-").map(Number);
  const firstDow = new Date(Date.UTC(fy, fm - 1, fd)).getUTCDay();
  const gridStart = addDays(firstIso, -firstDow);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          id={id}
          type="button"
          className="flex h-10 w-full items-center justify-between rounded-[var(--radius)] border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{value ? formatReadableDate(value) : "Pick a date"}</span>
          <CalendarDays className="size-4 text-muted-foreground" aria-hidden="true" />
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content align="start" sideOffset={6} className="z-50 focus-visible:outline-none">
          <div className="w-72 rounded-[var(--radius)] border border-border bg-popover p-3 text-popover-foreground shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setActiveMonth(addMonths(activeMonth, -1))}
                className="rounded-[calc(var(--radius)-2px)] border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent"
              >
                Prev
              </button>
              <span className="text-sm font-semibold">
                {MONTHS[m - 1]} {y}
              </span>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setActiveMonth(addMonths(activeMonth, 1))}
                className="rounded-[calc(var(--radius)-2px)] border border-border px-2.5 py-1 text-xs font-medium hover:bg-accent"
              >
                Next
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((wd) => (
                <div key={wd} className="pb-1 text-[11px] font-medium text-muted-foreground">
                  {wd}
                </div>
              ))}
              {cells.map((iso) => {
                const inMonth = iso.startsWith(activeMonth);
                const disabled = Boolean(min && iso < min);
                const selected = value === iso;
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    aria-pressed={selected}
                    aria-label={formatReadableDate(iso)}
                    onClick={() => {
                      onValueChange(iso);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex h-8 items-center justify-center rounded-[calc(var(--radius)-3px)] font-mono text-xs tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                      !inMonth && !selected && "text-muted-foreground/45",
                      disabled && "cursor-not-allowed opacity-35"
                    )}
                  >
                    {Number(iso.slice(8))}
                  </button>
                );
              })}
            </div>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/* ---------------- Accordion List ---------------- */
export type AccordionEntry = {
  id: string;
  question: string;
  meta: string;
  answer: string;
};

export function AccordionList({ entries }: { entries: AccordionEntry[] }) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={entries[0]?.id}
      className="divide-y divide-border rounded-[var(--radius)] border border-border bg-card"
    >
      {entries.map((entry) => (
        <AccordionPrimitive.Item key={entry.id} value={entry.id}>
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&[data-state=open]>span>svg]:rotate-180">
              <span>{entry.question}</span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="hidden text-xs text-muted-foreground sm:inline">{entry.meta}</span>
                <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200" aria-hidden="true" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="grid overflow-hidden text-sm text-muted-foreground transition-[grid-template-rows] duration-200 data-[state=closed]:grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]">
            <div className="min-h-0">
              <p className="px-5 pb-4 pt-0.5 leading-relaxed">{entry.answer}</p>
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

/* ---------------- Quick Command Palette ---------------- */
export type CommandAction = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  onSelect: () => void;
};

export function CommandPaletteModal({
  open,
  onOpenChange,
  actions,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actions: CommandAction[];
}) {
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) =>
      `${a.label} ${a.hint ?? ""} ${a.group}`.toLowerCase().includes(q)
    );
  }, [actions, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <DialogPrimitive.Content
          aria-label="Quick search"
          className="fixed left-1/2 top-20 z-50 w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-[var(--radius)] border border-border bg-popover text-popover-foreground shadow-2xl focus-visible:outline-none"
        >
          <DialogPrimitive.Title className="sr-only">Quick menu and action search</DialogPrimitive.Title>
          <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
            <Search className="size-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" && filtered.length) {
                  e.preventDefault();
                  setActiveIndex((i) => (i + 1) % filtered.length);
                } else if (e.key === "ArrowUp" && filtered.length) {
                  e.preventDefault();
                  setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
                } else if (e.key === "Enter" && filtered[activeIndex]) {
                  e.preventDefault();
                  filtered[activeIndex].onSelect();
                  onOpenChange(false);
                }
              }}
              placeholder="Search dishes, banquet, Zomato, or actions..."
              aria-label="Search dishes or actions"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <div className="max-h-72 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center text-xs text-muted-foreground">
                No matches for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.onSelect();
                    onOpenChange(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-[calc(var(--radius)-2px)] px-3 py-2 text-left text-sm transition-colors",
                    idx === activeIndex ? "bg-accent text-foreground" : "text-foreground/85"
                  )}
                >
                  <span className="truncate font-medium">{item.label}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.hint ?? item.group}
                  </span>
                </button>
              ))
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/* ---------------- Slide-Over Concierge / Mobile Drawer ---------------- */
export function ConciergeDrawer({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-popover text-popover-foreground shadow-2xl focus-visible:outline-none">
          <div className="flex items-start justify-between border-b border-border px-5 py-4">
            <div>
              <DialogPrimitive.Title className="font-display text-xl font-semibold text-foreground">
                {title}
              </DialogPrimitive.Title>
              {subtitle && (
                <DialogPrimitive.Description className="mt-0.5 text-xs text-muted-foreground">
                  {subtitle}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close
              aria-label="Close drawer"
              className="rounded-[var(--radius)] border border-border p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
