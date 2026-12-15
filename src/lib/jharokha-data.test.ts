import test from "node:test";
import assert from "node:assert/strict";
import {
  DISHES,
  JHAROKHA_LINKS,
  PHOTO_SLOTS,
  buildWhatsAppInquiryUrl,
  buildWhatsAppOrderUrl,
  calculateCartSummary,
  filterDishes,
  filterQuickFindItems,
  normalizeIndianPhone,
  validateReservation,
} from "./jharokha-data";

test("filterDishes filters by category, Jain, Gluten-Free, Specials, and search query", () => {
  const sizzlers = filterDishes(DISHES, {
    category: "Sizzlers & Continental",
    jainOnly: false,
    search: "",
  });
  assert.equal(sizzlers.length, 5);
  // Serial Position Effect check: first and last items carry Chef's Special / Bestseller badges
  assert.ok(sizzlers[0]?.badge);
  assert.ok(sizzlers[sizzlers.length - 1]?.badge);

  const jainSizzlers = filterDishes(DISHES, {
    category: "Sizzlers & Continental",
    jainOnly: true,
    search: "",
  });
  assert.equal(jainSizzlers.some((d) => d.id === "cheesy-garlic-bread"), false);
  assert.equal(jainSizzlers.some((d) => d.id === "sizzling-veg-manchurian"), true);

  const gf = filterDishes(DISHES, {
    category: "All",
    jainOnly: false,
    glutenFreeOnly: true,
    search: "",
  });
  assert.ok(gf.every((d) => d.glutenFree));
  assert.ok(gf.length >= 9);

  const specials = filterDishes(DISHES, {
    category: "All",
    jainOnly: false,
    specialsOnly: true,
    search: "",
  });
  assert.ok(specials.every((d) => Boolean(d.badge)));
  assert.ok(specials.length >= 8);

  const sabnam = filterDishes(DISHES, {
    category: "All",
    jainOnly: false,
    search: "sabnam",
  });
  assert.equal(sabnam.length, 1);
  assert.equal(sabnam[0]?.price, 280);
});

test("normalizeIndianPhone and validateReservation accept flexible formats (Postel's Law)", () => {
  const withPrefix = normalizeIndianPhone("+91 98765-43210");
  assert.equal(withPrefix.valid, true);
  assert.equal(withPrefix.normalized, "+91 98765 43210");

  const withZero = normalizeIndianPhone("09876543210");
  assert.equal(withZero.valid, true);
  assert.equal(withZero.normalized, "+91 98765 43210");

  const invalid = validateReservation({ name: "  ", phone: "12345" });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name.length > 0);
  assert.ok(invalid.errors.phone.length > 0);

  const valid = validateReservation({ name: "Aarav Mehta", phone: "+91 98765 43210" });
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.name, "");
  assert.equal(valid.errors.phone, "");
});

test("calculateCartSummary computes subtotal, 5% GST, and ₹500 complimentary dessert threshold", () => {
  const sabnam = DISHES.find((d) => d.id === "sabnam-ki-moti")!;
  const biryani = DISHES.find((d) => d.id === "subz-dum-biryani")!;

  const partial = calculateCartSummary([{ dish: sabnam, quantity: 1 }]);
  assert.equal(partial.subtotal, 280);
  assert.equal(partial.gstAmount, 14);
  assert.equal(partial.total, 294);
  assert.equal(partial.dessertUnlocked, false);
  assert.equal(partial.amountToDessert, 220);

  const unlocked = calculateCartSummary([
    { dish: sabnam, quantity: 1 },
    { dish: biryani, quantity: 1 },
  ]);
  assert.equal(unlocked.subtotal, 500);
  assert.equal(unlocked.gstAmount, 25);
  assert.equal(unlocked.total, 525);
  assert.equal(unlocked.dessertUnlocked, true);
  assert.equal(unlocked.amountToDessert, 0);
  assert.equal(unlocked.dessertProgressPct, 100);
});

test("buildWhatsAppInquiryUrl and buildWhatsAppOrderUrl target unified +91 94251 45777 cleanly", () => {
  const resUrl = buildWhatsAppInquiryUrl({
    name: "Priya Shah",
    phone: "09876543210",
    date: "2026-12-20",
    time: "7:30 PM",
    guests: "200–250 Banquet",
    experience: "AC Banquet Hall (200–250 Guests)",
    notes: "Pure Jain buffet menu",
  });
  assert.ok(resUrl.startsWith(JHAROKHA_LINKS.whatsappBase));
  assert.ok(resUrl.includes(encodeURIComponent("+91 98765 43210")));

  const sabnam = DISHES.find((d) => d.id === "sabnam-ki-moti")!;
  const orderUrl = buildWhatsAppOrderUrl([{ dish: sabnam, quantity: 2 }], {
    name: "Rohan",
    phone: "9876543210",
    mode: "Takeaway Pickup",
    notes: "Jain prep",
  });
  assert.ok(orderUrl.startsWith(JHAROKHA_LINKS.whatsappBase));
  assert.ok(orderUrl.includes(encodeURIComponent("Complimentary")));
});

test("JHAROKHA_LINKS retains updated Instagram URL, unified phone/WhatsApp number, and attached assets", () => {
  assert.equal(JHAROKHA_LINKS.phoneLabel, "+91 94251 45777");
  assert.equal(JHAROKHA_LINKS.whatsappLabel, "+91 94251 45777");
  assert.equal(JHAROKHA_LINKS.whatsappBase, "https://wa.me/919425145777");
  assert.equal(
    JHAROKHA_LINKS.instagramHref,
    "https://www.instagram.com/jharokhafinedine?avpt=amFpNTRseDB0emtq"
  );
  for (const path of Object.values(PHOTO_SLOTS)) {
    assert.ok(path.startsWith("./assets/aistudio/"));
  }
});

test("filterQuickFindItems matches across dishes, contacts, and socials with multi-word queries", () => {
  const sampleItems = [
    {
      id: "call",
      group: "Contacts & Location",
      label: `Call ${JHAROKHA_LINKS.phoneLabel}`,
      keywords: "phone contact number",
    },
    {
      id: "ig",
      group: "Socials & Delivery",
      label: `Instagram (${JHAROKHA_LINKS.instagramLabel})`,
      keywords: "social follow",
    },
    ...DISHES.map((d) => ({
      id: d.id,
      group: `Menu · ${d.category}`,
      label: d.name,
      subtitle: d.description,
      hint: `₹${d.price}`,
      keywords: d.jainFriendly ? "jain friendly" : "jain on request",
    })),
  ];

  assert.equal(filterQuickFindItems(sampleItems, "instagram").length, 1);
  assert.equal(filterQuickFindItems(sampleItems, "phone").length, 1);
  assert.equal(filterQuickFindItems(sampleItems, "gulab 90").length, 1);
  assert.equal(filterQuickFindItems(sampleItems, "jain manchurian").length, 1);
});
