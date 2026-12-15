import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  Check,
  Copy,
  ExternalLink,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  JHAROKHA_INFO,
  JHAROKHA_LINKS,
  buildWhatsAppOrderText,
  buildWhatsAppOrderUrl,
  calculateCartSummary,
  normalizeIndianPhone,
  type CartItem,
  type OrderCustomerInput,
} from "../lib/jharokha-data";
import { pushToast } from "./ui/AccessibleControls";

export type StickyCartBarProps = {
  items: CartItem[];
  onOpenCart: () => void;
};

export function StickyCartBar({ items, onOpenCart }: StickyCartBarProps) {
  const summary = calculateCartSummary(items);
  if (summary.itemCount === 0) return null;

  return (
    <div
      data-testid="sticky-cart-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/45 bg-card/95 px-4 py-2 backdrop-blur-md shadow-[0_-8px_28px_rgba(0,0,0,0.28)] sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground sm:text-sm">
            <span className="font-mono tabular-nums text-primary">
              {summary.itemCount} {summary.itemCount === 1 ? "dish" : "dishes"}
            </span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span className="font-mono tabular-nums">₹{summary.subtotal}</span>
            <span className="hidden text-xs font-normal text-muted-foreground sm:inline">
              {summary.dessertUnlocked
                ? `Complimentary ${JHAROKHA_INFO.complimentaryDessertName} unlocked`
                : `Add ₹${summary.amountToDessert} more for complimentary ${JHAROKHA_INFO.complimentaryDessertName}`}
            </span>
          </div>
          <p className="truncate text-[11px] text-muted-foreground sm:hidden">
            {summary.dessertUnlocked
              ? `Free ${JHAROKHA_INFO.complimentaryDessertName} unlocked`
              : `₹${summary.amountToDessert} away from free Gulab Jamun`}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-92 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          <span>View Order Bag</span>
        </button>
      </div>
    </div>
  );
}

export type OrderCartDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onClearCart: () => void;
};

const ORDER_MODES: OrderCustomerInput["mode"][] = [
  "Dine-In Pre-Order",
  "Takeaway Pickup",
  "Burhanpur Local Delivery",
];

export function OrderCartDrawer({
  open,
  onOpenChange,
  items,
  onUpdateQuantity,
  onClearCart,
}: OrderCartDrawerProps) {
  const summary = calculateCartSummary(items);

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [mode, setMode] = React.useState<OrderCustomerInput["mode"]>("Takeaway Pickup");
  const [notes, setNotes] = React.useState("");
  const [nameError, setNameError] = React.useState("");
  const [phoneError, setPhoneError] = React.useState("");
  const [confirmedRef, setConfirmedRef] = React.useState<string | null>(null);
  const [confirmedUrl, setConfirmedUrl] = React.useState<string | null>(null);
  const [confirmedText, setConfirmedText] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (items.length === 0) {
      setConfirmedRef(null);
      setConfirmedUrl(null);
      setConfirmedText("");
    }
  }, [items.length]);

  function handlePrepareOrder(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = name.trim();
    const phoneCheck = normalizeIndianPhone(phone);

    const nextNameErr = cleanName ? "" : "Please enter your name for the kitchen ticket.";
    const nextPhoneErr = phoneCheck.valid
      ? ""
      : "Enter any 10-digit mobile number (+91, 0, or spaces accepted).";

    setNameError(nextNameErr);
    setPhoneError(nextPhoneErr);

    if (nextNameErr || nextPhoneErr) {
      pushToast({
        variant: "problem",
        title: "Missing order details",
        description: "Add your name and 10-digit mobile number to confirm.",
      });
      return;
    }

    const payload: OrderCustomerInput = { name: cleanName, phone, mode, notes };
    const url = buildWhatsAppOrderUrl(items, payload);
    const text = buildWhatsAppOrderText(items, payload);
    const refId = `JHR-${String(Date.now()).slice(-4)}`;

    setConfirmedRef(refId);
    setConfirmedUrl(url);
    setConfirmedText(text);

    pushToast({
      variant: "success",
      title: `Order #${refId} prepared`,
      description: `Total ₹${summary.total} · Ready to send on WhatsApp`,
    });
  }

  async function handleCopyOrder() {
    if (!confirmedText) return;
    try {
      await navigator.clipboard.writeText(confirmedText);
      setCopied(true);
      pushToast({
        variant: "success",
        title: "Order summary copied",
        description: "Ready to paste in WhatsApp if needed.",
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast({
        variant: "problem",
        title: "Copy unavailable",
        description: "Use the Open WhatsApp Order button below.",
      });
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs" />
        <DialogPrimitive.Content
          aria-label="Order Bag"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-popover text-popover-foreground shadow-2xl focus-visible:outline-none"
        >
          {/* Drawer Header */}
          <div className="flex items-start justify-between border-b border-border px-5 py-4">
            <div>
              <DialogPrimitive.Title className="font-display text-2xl font-semibold text-foreground">
                Your Pure-Veg Order Bag
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-0.5 text-xs text-muted-foreground">
                {JHAROKHA_INFO.shortAddress} · 100% Pure-Veg &amp; Jain Kitchen
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label="Close order bag"
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          {/* Goal-Gradient Progress Bar */}
          <div className="border-b border-border bg-secondary/45 px-5 py-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <Gift className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                {summary.dessertUnlocked ? (
                  <span>
                    Unlocked: Complimentary {JHAROKHA_INFO.complimentaryDessertName}
                  </span>
                ) : (
                  <span>
                    Add <strong className="font-mono tabular-nums text-primary">₹{summary.amountToDessert}</strong> for free{" "}
                    {JHAROKHA_INFO.complimentaryDessertName}
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                {summary.dessertProgressPct}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Complimentary Gulab Jamun progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={summary.dessertProgressPct}
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border"
            >
              <div
                className="h-full bg-primary transition-[width] duration-300 ease-out"
                style={{ width: `${summary.dessertProgressPct}%` }}
              />
            </div>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto px-5 py-5">
            {items.length === 0 ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-center">
                <ShoppingBag className="mx-auto size-8 text-primary/70" aria-hidden="true" />
                <p className="mt-3 font-display text-xl font-semibold text-foreground">
                  Your order bag is empty
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Add tandoor starters, sizzlers, biryani, or chaat from the menu—direct orders of ₹{JHAROKHA_INFO.complimentaryDessertThreshold}+ receive complimentary {JHAROKHA_INFO.complimentaryDessertName}.
                </p>
                <a
                  href="#menu"
                  onClick={() => onOpenChange(false)}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] bg-primary px-5 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Browse Pure-Veg Menu
                </a>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Itemized Dishes */}
                <ul aria-label="Selected dishes" className="divide-y divide-border rounded-[var(--radius)] border border-border bg-card">
                  {items.map(({ dish, quantity }) => (
                    <li key={dish.id} className="flex items-center justify-between gap-3 p-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-base font-semibold text-foreground">
                          {dish.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
                          ₹{dish.price} each · Line ₹{dish.price * quantity}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(dish.id, -1)}
                          aria-label={`Decrease quantity of ${dish.name}`}
                          className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-input bg-background text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="size-3.5 text-muted-foreground" aria-hidden="true" />
                          ) : (
                            <Minus className="size-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <span
                          aria-label={`${dish.name} quantity`}
                          className="w-7 text-center font-mono text-sm font-semibold tabular-nums text-foreground"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(dish.id, 1)}
                          aria-label={`Increase quantity of ${dish.name}`}
                          className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] border border-input bg-background text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}

                  {summary.dessertUnlocked && (
                    <li className="flex items-center justify-between gap-3 bg-primary/10 px-3.5 py-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-foreground">
                          {JHAROKHA_INFO.complimentaryDessertName}
                        </p>
                        <p className="text-[11px] text-primary">
                          Unlocked at ₹{JHAROKHA_INFO.complimentaryDessertThreshold}+ direct order
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-primary">FREE</span>
                    </li>
                  )}
                </ul>

                {/* Tesler's Law Auto-Calculated Summary */}
                <dl className="space-y-1.5 rounded-[var(--radius)] border border-border bg-card p-4 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <dt>Item Subtotal</dt>
                    <dd className="font-mono tabular-nums text-foreground">₹{summary.subtotal}</dd>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <dt>Restaurant GST (5%)</dt>
                    <dd className="font-mono tabular-nums text-foreground">₹{summary.gstAmount}</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold text-foreground">
                    <dt>Total Payable</dt>
                    <dd className="font-mono tabular-nums text-primary">₹{summary.total}</dd>
                  </div>
                </dl>

                {/* Peak-End Confirmation OR 3-Field Quick Checkout */}
                {confirmedRef && confirmedUrl ? (
                  <div
                    data-testid="order-confirmation"
                    role="status"
                    aria-live="polite"
                    className="rounded-[var(--radius)] border border-primary/55 bg-secondary/75 p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                      Kitchen Ticket Ready · #{confirmedRef}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-foreground">
                      Thank you, {name.trim()} — your fresh pure-veg order is set.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Estimated kitchen prep: 20–25 mins ({mode}). Tap below to send directly to {JHAROKHA_LINKS.whatsappLabel}.
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap rounded border border-border bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {confirmedText}
                    </pre>
                    <div className="mt-4 flex flex-col gap-2">
                      <a
                        href={confirmedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Send Order on WhatsApp</span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={handleCopyOrder}
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[var(--radius)] border border-input bg-card px-3 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {copied ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                          <span>{copied ? "Copied" : "Copy Order"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClearCart();
                            setConfirmedRef(null);
                            setConfirmedUrl(null);
                          }}
                          className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-input bg-card px-3 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Start Fresh
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePrepareOrder} noValidate className="space-y-3.5">
                    <div>
                      <span className="block text-xs font-medium text-foreground">
                        Order Format
                      </span>
                      <div className="mt-1.5 grid gap-1.5">
                        {ORDER_MODES.map((m) => {
                          const selected = mode === m;
                          return (
                            <button
                              key={m}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setMode(m)}
                              className={`flex min-h-11 items-center justify-between rounded-[var(--radius)] border px-3.5 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                selected
                                  ? "border-primary bg-primary/15 text-foreground"
                                  : "border-input bg-card text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              <span>{m}</span>
                              {selected && <Check className="size-3.5 text-primary" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-1.5">
                      <label htmlFor="cart-guest-name" className="text-xs font-medium text-foreground">
                        Your Name *
                      </label>
                      <input
                        id="cart-guest-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (e.target.value.trim()) setNameError("");
                        }}
                        placeholder="e.g. Aarav Mehta"
                        className="min-h-11 w-full rounded-[var(--radius)] border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      {nameError && (
                        <p role="alert" className="text-xs font-medium text-crimson dark:text-[#f29b9b]">
                          {nameError}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-1.5">
                      <label htmlFor="cart-guest-phone" className="text-xs font-medium text-foreground">
                        Mobile Number *
                      </label>
                      <input
                        id="cart-guest-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (normalizeIndianPhone(e.target.value).valid) setPhoneError("");
                        }}
                        placeholder="94251 45777 or +91 ..."
                        className="min-h-11 w-full rounded-[var(--radius)] border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      <p className="text-[11px] text-muted-foreground">
                        Spaces, leading 0, or +91 accepted automatically.
                      </p>
                      {phoneError && (
                        <p role="alert" className="text-xs font-medium text-crimson dark:text-[#f29b9b]">
                          {phoneError}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-1.5">
                      <label htmlFor="cart-notes" className="text-xs font-medium text-foreground">
                        Jain / Spice Preference (Optional)
                      </label>
                      <input
                        id="cart-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Strictly Jain no onion/garlic, mild spice"
                        className="min-h-11 w-full rounded-[var(--radius)] border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius)] bg-primary px-5 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Prepare WhatsApp Order · ₹{summary.total}
                    </button>
                  </form>
                )}

                <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
                  <span>Prefer app delivery?</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={JHAROKHA_LINKS.zomatoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      Zomato
                    </a>
                    <a
                      href={JHAROKHA_LINKS.swiggyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      Swiggy
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
