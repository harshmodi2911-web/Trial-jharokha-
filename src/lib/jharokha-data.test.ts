import test from "node:test";
import assert from "node:assert/strict";
import {
  DISHES,
  JHAROKHA_LINKS,
  PHOTO_SLOTS,
  buildWhatsAppInquiryUrl,
  filterDishes,
  filterQuickFindItems,
  validateReservation,
} from "./jharokha-data";

test("filterDishes filters by category, Jain option, and search query", () => {
  const sizzlers = filterDishes(DISHES, {
    category: "Sizzlers & Continental",
    jainOnly: false,
    search: "",
  });
  assert.equal(sizzlers.length, 5);

  const jainSizzlers = filterDishes(DISHES, {
    category: "Sizzlers & Continental",
    jainOnly: true,
    search: "",
  });
  assert.equal(jainSizzlers.some((d) => d.id === "cheesy-garlic-bread"), false);
  assert.equal(jainSizzlers.some((d) => d.id === "sizzling-veg-manchurian"), true);

  const sabnam = filterDishes(DISHES, {
    category: "All",
    jainOnly: false,
    search: "sabnam",
  });
  assert.equal(sabnam.length, 1);
  assert.equal(sabnam[0]?.price, 280);
});

test("validateReservation enforces name and 10-digit phone number", () => {
  const invalid = validateReservation({ name: "  ", phone: "12345" });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name.length > 0);
  assert.ok(invalid.errors.phone.length > 0);

  const valid = validateReservation({ name: "Aarav Mehta", phone: "+91 98765 43210" });
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.name, "");
  assert.equal(valid.errors.phone, "");
});

test("buildWhatsAppInquiryUrl encodes reservation fields cleanly", () => {
  const url = buildWhatsAppInquiryUrl({
    name: "Priya Shah",
    phone: "9876543210",
    date: "2026-12-20",
    time: "7:30 PM",
    guests: "200–250 Banquet",
    experience: "AC Banquet Hall (200–250 Guests)",
    notes: "Pure Jain buffet menu",
  });

  assert.ok(url.startsWith(JHAROKHA_LINKS.whatsappBase));
  assert.ok(url.includes(encodeURIComponent("Priya Shah")));
  assert.ok(url.includes(encodeURIComponent("Pure Jain buffet menu")));
});

test("JHAROKHA_LINKS retains updated Instagram URL and PHOTO_SLOTS uses attached assets", () => {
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
