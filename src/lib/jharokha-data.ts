export const JHAROKHA_LINKS = {
  phoneLabel: "+91 94251 45777",
  phoneHref: "tel:+919425145777",
  whatsappLabel: "+91 94251 45777",
  whatsappBase: "https://wa.me/919425145777",
  instagramLabel: "@jharokhafinedine",
  instagramHref: "https://www.instagram.com/jharokhafinedine?avpt=amFpNTRseDB0emtq",
  mapsHref: "https://share.google/ppmeuKp62EfYwCSjt",
  zomatoHref: "https://www.zomato.com/search?q=Jharokha+Fine+Dine+Burhanpur",
  swiggyHref: "https://www.swiggy.com/search?query=Jharokha+Fine+Dine+Burhanpur",
} as const;

export const JHAROKHA_INFO = {
  brand: "Jharokha",
  fullBrand: "Jharokha Fine Dine Restaurant",
  tagline: "100% Pure-Veg & Jain-Friendly Fine Dining, Rooftop & AC Banquet",
  address:
    "Sindhi Basti (near Rajasthani Bhavan, New Rana Ji Building), Burhanpur, Madhya Pradesh 450331",
  shortAddress: "Sindhi Basti, Burhanpur",
  hours: "3:00 PM – 11:00 PM",
  priceRange: "₹90 – ₹280",
  banquetCapacity: "200 – 250 Guests",
  complimentaryDessertThreshold: 500,
  complimentaryDessertName: "Warm Gulab Jamun (2 pcs)",
  gstRate: 0.05,
} as const;

export const PHOTO_SLOTS = {
  rooftop: "./assets/aistudio/rooftop-evening_ebc11ebd_ebc11ebd.jpg",
  banquet: "./assets/aistudio/banquet-hall_4b0ec7de_4b0ec7de.jpg",
  "cashew-curry": "./assets/aistudio/cashew-curry_d92a3237_d92a3237.jpg",
  manchurian: "./assets/aistudio/veg-manchurian_7c25596c_7c25596c.jpg",
  biryani: "./assets/aistudio/veg-biryani_97e12b61_97e12b61.jpg",
  "garlic-bread": "./assets/aistudio/garlic-bread_e168b54c_e168b54c.jpg",
} as const;

export type MenuCategory =
  | "Tandoor & Starters"
  | "Sizzlers & Continental"
  | "Royal Rice & Biryani"
  | "Soups"
  | "Chaat & Desserts";

export const MENU_CATEGORIES: Array<"All" | MenuCategory> = [
  "All",
  "Tandoor & Starters",
  "Sizzlers & Continental",
  "Royal Rice & Biryani",
  "Soups",
  "Chaat & Desserts",
];

export type Dish = {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  jainFriendly: boolean;
  glutenFree: boolean;
  spiceLevel: "Mild" | "Medium" | "Signature";
  rating: string;
  badge?: "Chef's Special" | "Bestseller";
  spotlight?: boolean;
  imageKey?: keyof typeof PHOTO_SLOTS;
};

/* Serial Position Effect: highest-margin signatures & bestsellers placed at start & end of each category */
export const DISHES: Dish[] = [
  // 1. Tandoor & Starters (Signature first & last)
  {
    id: "sabnam-ki-moti",
    name: "Sabnam Ki Moti",
    price: 280,
    category: "Tandoor & Starters",
    description:
      "Chef's royal stuffed medallions steeped in a velvety cashew-saffron spice gravy and warm aromatics.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Signature",
    rating: "4.9",
    badge: "Chef's Special",
    spotlight: true,
    imageKey: "cashew-curry",
  },
  {
    id: "hara-bhara-kebab",
    name: "Hara Bhara Kebab",
    price: 190,
    category: "Tandoor & Starters",
    description:
      "Crisp pan-seared spinach, green pea, and roasted lentil medallions served with fresh mint chutney.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.7",
  },
  {
    id: "paneer-tikka-angara",
    name: "Paneer Tikka Angara",
    price: 240,
    category: "Tandoor & Starters",
    description:
      "Char-grilled cottage cheese cubes marinated in smoked Kashmiri chili, yogurt, and charred bell peppers.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Medium",
    rating: "4.8",
  },
  {
    id: "malai-paneer-tikka",
    name: "Malai Paneer Tikka",
    price: 260,
    category: "Tandoor & Starters",
    description:
      "Creamy cashew, green cardamom, and dairy cream glazed paneer skewers roasted over charcoal.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.9",
    badge: "Bestseller",
  },

  // 2. Sizzlers & Continental (Signature first & last)
  {
    id: "sizzling-veg-manchurian",
    name: "Sizzling Veg Manchurian",
    price: 280,
    category: "Sizzlers & Continental",
    description:
      "Crisp garden-vegetable dumplings tossed in savory dark soy glaze on a smoking cast-iron sizzler platter.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Signature",
    rating: "4.9",
    badge: "Bestseller",
    spotlight: true,
    imageKey: "manchurian",
  },
  {
    id: "baked-pasta-alfredo",
    name: "Baked Pasta Alfredo",
    price: 250,
    category: "Sizzlers & Continental",
    description:
      "Penne folded into silky cream sauce with sweet corn, olives, and oven-gratinated mozzarella.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Mild",
    rating: "4.7",
  },
  {
    id: "cheesy-garlic-bread",
    name: "Cheesy Herb Garlic Bread",
    price: 160,
    category: "Sizzlers & Continental",
    description:
      "Toasted artisanal baguette brushed with herb butter and bubbling mozzarella; Jain herb cheese bread on request.",
    jainFriendly: false,
    glutenFree: false,
    spiceLevel: "Mild",
    rating: "4.8",
    badge: "Bestseller",
    spotlight: true,
    imageKey: "garlic-bread",
  },
  {
    id: "classic-veg-sizzler",
    name: "Classic Veg Sizzler",
    price: 270,
    category: "Sizzlers & Continental",
    description:
      "Herb-grilled paneer steak, crisp vegetable cutlets, buttered greens, and house cracked-pepper sauce.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Medium",
    rating: "4.8",
  },
  {
    id: "sizzling-chilli-paneer",
    name: "Sizzling Chilli Paneer",
    price: 280,
    category: "Sizzlers & Continental",
    description:
      "Wok-tossed cottage cheese and crisp bell peppers served sizzling in a tangy chili-soy reduction.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Signature",
    rating: "4.9",
    badge: "Chef's Special",
  },

  // 3. Royal Rice & Biryani (Signature first & last)
  {
    id: "subz-dum-biryani",
    name: "Subz Dum Biryani",
    price: 220,
    category: "Royal Rice & Biryani",
    description:
      "Aged saffron basmati layered with seasonal vegetables, fresh mint, and toasted cashews, served with chilled raita.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Signature",
    rating: "4.9",
    badge: "Bestseller",
    spotlight: true,
    imageKey: "biryani",
  },
  {
    id: "royal-kashmiri-pulao",
    name: "Royal Kashmiri Pulao",
    price: 210,
    category: "Royal Rice & Biryani",
    description:
      "Fragrant basmati rice studded with roasted cashews, almonds, raisins, and saffron strands.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.7",
  },
  {
    id: "butter-jeera-khichdi",
    name: "Butter Jeera Khichdi",
    price: 185,
    category: "Royal Rice & Biryani",
    description:
      "Slow-simmered lentils and basmati rice tempered with roasted cumin and clarified butter.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.8",
  },
  {
    id: "hyderabadi-paneer-biryani",
    name: "Hyderabadi Paneer Biryani",
    price: 230,
    category: "Royal Rice & Biryani",
    description:
      "Slow-steamed basmati rice and tandoori paneer infused with whole garam masala and fresh herbs.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Medium",
    rating: "4.9",
    badge: "Chef's Special",
  },

  // 4. Soups (Signature first & last)
  {
    id: "lemon-coriander-soup",
    name: "Lemon Coriander Soup",
    price: 130,
    category: "Soups",
    description:
      "Light, restorative clear vegetable broth brightened with fresh coriander stems and lime.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.8",
    badge: "Chef's Special",
  },
  {
    id: "sweet-corn-soup",
    name: "Sweet Corn Soup",
    price: 110,
    category: "Soups",
    description:
      "Velvety golden sweet corn broth crafted with tender seasonal vegetables and white pepper.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Mild",
    rating: "4.7",
  },
  {
    id: "manchow-soup",
    name: "Manchow Soup",
    price: 120,
    category: "Soups",
    description:
      "Savory vegetable broth simmered with fresh coriander, crushed black pepper, and crisp noodles.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Medium",
    rating: "4.8",
    badge: "Bestseller",
  },

  // 5. Chaat & Desserts (Signature first & last)
  {
    id: "crispy-kabuli-channa-chaat",
    name: "Crispy Kabuli Channa Chaat",
    price: 160,
    category: "Chaat & Desserts",
    description:
      "Crunchy chickpeas tossed with roasted cumin, fresh lime, tamarind drizzle, and crisp sev.",
    jainFriendly: true,
    glutenFree: true,
    spiceLevel: "Medium",
    rating: "4.8",
    badge: "Chef's Special",
  },
  {
    id: "raj-kachori",
    name: "Raj Kachori",
    price: 130,
    category: "Chaat & Desserts",
    description:
      "Crisp golden shell filled with spiced lentils, chilled yogurt, tamarind glaze, and fine sev.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Medium",
    rating: "4.7",
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    price: 90,
    category: "Chaat & Desserts",
    description:
      "Melt-in-the-mouth golden khoya dumplings steeped in warm cardamom and rose sugar syrup.",
    jainFriendly: true,
    glutenFree: false,
    spiceLevel: "Mild",
    rating: "4.9",
  },
  {
    id: "sizzling-brownie",
    name: "Sizzling Brownie",
    price: 160,
    category: "Chaat & Desserts",
    description:
      "Warm chocolate brownie served on a sizzling skillet with vanilla ice cream and fudge sauce.",
    jainFriendly: false,
    glutenFree: false,
    spiceLevel: "Mild",
    rating: "4.9",
    badge: "Bestseller",
  },
];

export type GuestReview = {
  initials: string;
  name: string;
  context: string;
  quote: string;
};

export const GUEST_REVIEWS: GuestReview[] = [
  {
    initials: "AM",
    name: "Aarav Mehta",
    context: "Rooftop Dining Guest",
    quote:
      "Hands down the best pure-veg fine dining experience in Burhanpur. The Sizzling Veg Manchurian and Sabnam Ki Moti are must-tries.",
  },
  {
    initials: "PS",
    name: "Priya & Rajesh Shah",
    context: "Indoor Fine Dining",
    quote:
      "Finding genuine Jain-friendly fine dining with this level of ambiance is rare. The staff understood every dietary detail effortlessly.",
  },
  {
    initials: "SA",
    name: "Sneha Agrawal",
    context: "AC Banquet Event · 220 Guests",
    quote:
      "Hosted our family function in their AC banquet hall for 220 guests. Seamless service, flexible timings, and every guest praised the food.",
  },
  {
    initials: "RD",
    name: "Rohan Deshmukh",
    context: "Evening Regular",
    quote:
      "The rooftop vibe after sunset is unmatched. Great pricing between ₹90 and ₹280 for true fine-dine quality.",
  },
];

export type DiningTier = {
  id: string;
  name: string;
  description: string;
  standardLabel: string;
  eventLabel: string;
  badge?: string;
  featured?: boolean;
  experienceValue: string;
  guestDefault: string;
  features: string[];
};

export const DINING_TIERS: DiningTier[] = [
  {
    id: "alacarte",
    name: "A La Carte Fine Dining",
    description: "Everyday pure-veg and Jain dining across indoor and rooftop tables.",
    standardLabel: "₹90 – ₹280",
    eventLabel: "₹90 – ₹280",
    experienceValue: "Indoor Fine Dining",
    guestDefault: "4 Guests",
    features: [
      "Full tandoor, sizzler, biryani, soup, and chaat menu",
      "Customizable Jain preparation without root vegetables",
      "Open daily 3:00 PM – 11:00 PM",
    ],
  },
  {
    id: "banquet",
    name: "AC Banquet Hall",
    description: "Private air-conditioned event hall built for 200 to 250 wedding or family guests.",
    standardLabel: "200 – 250 Guests",
    eventLabel: "Custom Menu",
    badge: "Most Popular for Events",
    featured: true,
    experienceValue: "AC Banquet Hall (200–250 Guests)",
    guestDefault: "200–250 Banquet",
    features: [
      "Climate-controlled private hall for weddings & receptions",
      "Tailored pure-veg & Jain buffet menus",
      "Flexible event hours beyond evening service",
    ],
  },
  {
    id: "rooftop-group",
    name: "Rooftop Group Celebration",
    description: "Reserved open-air terrace sections for birthdays, anniversaries, and family dinners.",
    standardLabel: "10 – 40 Guests",
    eventLabel: "Set Platter",
    experienceValue: "Rooftop Dining",
    guestDefault: "10 Guests",
    features: [
      "Open-air rooftop terrace overlooking Burhanpur dusk",
      "Pre-set starter, sizzler, and biryani courses",
      "Dedicated table hospitality",
    ],
  },
];

export type DishFilterOptions = {
  category: "All" | MenuCategory;
  jainOnly: boolean;
  glutenFreeOnly?: boolean;
  specialsOnly?: boolean;
  search: string;
};

export function filterDishes(dishes: Dish[], options: DishFilterOptions): Dish[] {
  const query = options.search.trim().toLowerCase();
  return dishes.filter((dish) => {
    if (options.category !== "All" && dish.category !== options.category) return false;
    if (options.jainOnly && !dish.jainFriendly) return false;
    if (options.glutenFreeOnly && !dish.glutenFree) return false;
    if (options.specialsOnly && !dish.badge) return false;
    if (query) {
      return (
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query) ||
        (dish.badge?.toLowerCase().includes(query) ?? false)
      );
    }
    return true;
  });
}

/* Postel's Law: accept +91, leading 0, spaces, hyphens, parentheses gracefully */
export function normalizeIndianPhone(raw: string): {
  valid: boolean;
  normalized: string;
  digits: string;
} {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  const valid = digits.length >= 10;
  const formatted =
    digits.length === 10
      ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
      : raw.trim();
  return { valid, normalized: formatted, digits };
}

export type ReservationInput = {
  name: string;
  phone: string;
  date: string | null;
  time: string;
  guests: string;
  experience: string;
  notes: string;
};

export type ReservationErrors = {
  name: string;
  phone: string;
};

export function validateReservation(input: Pick<ReservationInput, "name" | "phone">): {
  valid: boolean;
  errors: ReservationErrors;
} {
  const cleanName = input.name.trim();
  const phoneCheck = normalizeIndianPhone(input.phone);
  const errors: ReservationErrors = {
    name: cleanName ? "" : "Please enter a name so our host desk can greet you.",
    phone: phoneCheck.valid
      ? ""
      : "Enter any 10-digit mobile number (spaces or +91 accepted).",
  };
  return {
    valid: !errors.name && !errors.phone,
    errors,
  };
}

export function buildWhatsAppInquiryText(input: ReservationInput): string {
  const cleanPhone = normalizeIndianPhone(input.phone).normalized;
  return [
    "Jharokha Fine Dine — Reservation / Banquet Inquiry",
    `Name: ${input.name.trim()}`,
    `Phone: ${cleanPhone}`,
    `Date: ${input.date ?? "Flexible"}`,
    `Time: ${input.time}`,
    `Guests: ${input.guests}`,
    `Experience: ${input.experience}`,
    `Dietary / Event Notes: ${input.notes.trim() || "None"}`,
  ].join("\n");
}

export function buildWhatsAppInquiryUrl(input: ReservationInput): string {
  const message = buildWhatsAppInquiryText(input);
  return `${JHAROKHA_LINKS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

/* Order Cart Logic (Tesler's Law + Goal-Gradient Effect) */
export type CartItem = {
  dish: Dish;
  quantity: number;
};

export type CartSummary = {
  itemCount: number;
  subtotal: number;
  gstAmount: number;
  total: number;
  dessertUnlocked: boolean;
  amountToDessert: number;
  dessertProgressPct: number;
};

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const gstAmount = Math.round(subtotal * JHAROKHA_INFO.gstRate);
  const total = subtotal + gstAmount;
  const threshold = JHAROKHA_INFO.complimentaryDessertThreshold;
  const dessertUnlocked = subtotal >= threshold;
  const amountToDessert = Math.max(0, threshold - subtotal);
  const dessertProgressPct = Math.min(100, Math.round((subtotal / threshold) * 100));

  return {
    itemCount,
    subtotal,
    gstAmount,
    total,
    dessertUnlocked,
    amountToDessert,
    dessertProgressPct,
  };
}

export type OrderCustomerInput = {
  name: string;
  phone: string;
  mode: "Dine-In Pre-Order" | "Takeaway Pickup" | "Burhanpur Local Delivery";
  notes: string;
};

export function buildWhatsAppOrderText(
  items: CartItem[],
  customer: OrderCustomerInput
): string {
  const summary = calculateCartSummary(items);
  const cleanPhone = normalizeIndianPhone(customer.phone).normalized;
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.dish.name} — ₹${item.dish.price * item.quantity}`
  );
  if (summary.dessertUnlocked) {
    lines.push(`• 1x ${JHAROKHA_INFO.complimentaryDessertName} — Complimentary`);
  }

  return [
    "Jharokha Fine Dine — Direct Pure-Veg Order",
    `Guest: ${customer.name.trim()} (${cleanPhone})`,
    `Order Type: ${customer.mode}`,
    "",
    ...lines,
    "",
    `Subtotal: ₹${summary.subtotal}`,
    `GST (5%): ₹${summary.gstAmount}`,
    `Total Payable: ₹${summary.total}`,
    `Notes / Jain Request: ${customer.notes.trim() || "Standard 100% Pure-Veg"}`,
  ].join("\n");
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer: OrderCustomerInput
): string {
  return `${JHAROKHA_LINKS.whatsappBase}?text=${encodeURIComponent(
    buildWhatsAppOrderText(items, customer)
  )}`;
}

export type QuickFindSearchable = {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  hint?: string;
  keywords?: string;
};

export function filterQuickFindItems<T extends QuickFindSearchable>(items: T[], query: string): T[] {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return items;
  return items.filter((item) => {
    const haystack = `${item.label} ${item.subtitle ?? ""} ${item.hint ?? ""} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}
