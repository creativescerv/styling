export type ColorVariant = {
  name: string;
  hex: string;
  image?: string;
};

export type Review = {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
};

export type CompareRow = {
  label: string;
  values: Record<string, string>;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: string;
  category: "bags" | "straps" | "charms";
  description: string;
  features: string[];
  variants: ColorVariant[];
  defaultVariant: string;
  reviews: Review[];
  relatedSlugs: string[];
};

// ─── BAG REVIEWS (shared pool) ───────────────────────────────────────────────

const bagReviews: Review[] = [
  { name: "Amanda L.", location: "New York, NY", rating: 5, date: "June 2025", text: "I get compliments every single time I carry this bag. The quality is unreal for the price — it looks like a luxury bag." },
  { name: "Priya M.", location: "Austin, TX", rating: 5, date: "May 2025", text: "Arrived beautifully packaged. The leather feels premium and the strap is perfectly adjustable. Already ordering another color." },
  { name: "Camila R.", location: "Miami, FL", rating: 5, date: "April 2025", text: "Perfect size, fits everything I need for daily use. The magnetic closure is secure and easy to open with one hand." },
  { name: "Sofia T.", location: "Los Angeles, CA", rating: 4, date: "March 2025", text: "Beautiful bag, great quality. Shipping was fast and packaging was lovely. Taking off one star only because I wish there were more interior pockets." },
];

const accessoryReviews: Review[] = [
  { name: "Julia W.", location: "Chicago, IL", rating: 5, date: "June 2025", text: "The strap completely transformed my bag! The pattern is even more beautiful in person." },
  { name: "Mia K.", location: "Seattle, WA", rating: 5, date: "May 2025", text: "Great quality hardware. The clips are sturdy and adjustable length is perfect. Love the look!" },
  { name: "Rachel B.", location: "Nashville, TN", rating: 5, date: "April 2025", text: "Ordered the charm as a gift and it came with beautiful packaging. She loved it!" },
];

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: "anti-theft-crossbody",
    slug: "anti-theft-crossbody-bag", // 🌟 CORRIGIDO: Agora bate com a URL do seu Header!
    name: "Anti-Theft Crossbody Bag", // 🌟 CORRIGIDO: Nome atualizado para a vitrine
    subtitle: "Compact, elegant, everyday essential with security protection",
    price: "$58",
    category: "bags",
    description: "Our Anti-Theft Crossbody Bag is crafted for the woman on the move. With a structured silhouette and premium materials, it holds your essentials — phone, cards, keys, and more — safely without bulk. The adjustable strap makes it perfect for all-day wear, from brunch to evening out.",
    features: [
      "Dimensions: 9\" W × 6\" H × 2.5\" D",
      "Adjustable & detachable crossbody strap",
      "Magnetic snap closure",
      "1 main compartment, 1 interior zip pocket, 2 card slots",
      "Gold-tone or silver-tone hardware options",
      "Vegan leather exterior",
      "Suede-lined interior",
    ],
    variants: [
      { name: "Brown", hex: "#7B4F2E" },
      { name: "Black", hex: "#1C1C1C" },
      { name: "Ivory", hex: "#F5F0E8" },
      { name: "Gold", hex: "#C9A84C" },
      { name: "Brown Suede", hex: "#A0714F" },
      { name: "Dark Brown Suede", hex: "#4A2E1A" },
    ],
    defaultVariant: "Brown",
    reviews: bagReviews,
    relatedSlugs: ["large-crossbody-bag", "laptop-tote-bag"],
  },
  {
    id: "large-crossbody",
    slug: "large-crossbody-bag",
    name: "Large Crossbody Bag",
    subtitle: "Spacious, structured, statement-making",
    price: "$74",
    category: "bags",
    description: "Everything you love about our compact models, scaled up. The Large Crossbody Bag holds more — a small tablet, planner, cosmetic pouch — while still maintaining a sleek, structured profile. Perfect for work, travel, or weekend adventures.",
    features: [
      "Dimensions: 12\" W × 9\" H × 3.5\" D",
      "Adjustable & detachable crossbody strap",
      "Magnetic snap closure with zip top",
      "1 main compartment with divider, 1 back zip pocket, 4 card slots",
      "Fits tablets up to 10\"",
      "Vegan leather exterior",
      "Suede-lined interior",
    ],
    variants: [
      { name: "Black", hex: "#1C1C1C" },
      { name: "Brown", hex: "#7B4F2E" },
      { name: "Dark Brown", hex: "#3E2210" },
      { name: "Brown Suede", hex: "#A0714F" },
      { name: "Dark Brown Suede", hex: "#4A2E1A" },
    ],
    defaultVariant: "Black",
    reviews: bagReviews,
    relatedSlugs: ["anti-theft-crossbody-bag", "laptop-tote-bag"], // 🌟 CORRIGIDO: Aponta para o novo slug
  },
  {
    id: "laptop-tote",
    slug: "laptop-tote-bag",
    name: "Laptop Tote Bag",
    subtitle: "Work-ready, weekend-worthy",
    price: "$89",
    category: "bags",
    description: "The Laptop Tote Bag was designed for women who carry their world to work. With a padded laptop sleeve, organized interior pockets, and a polished exterior, it moves effortlessly from desk to dinner. Fits laptops up to 15\" and everything else you need.",
    features: [
      "Dimensions: 15\" W × 12\" H × 5\" D",
      "Padded laptop sleeve fits up to 15\"",
      "Top zip closure",
      "1 padded laptop sleeve, 2 main compartments, 1 front zip pocket, 6 card slots",
      "Removable crossbody strap included",
      "Vegan leather exterior",
      "Canvas-lined interior",
    ],
    variants: [
      { name: "Black", hex: "#1C1C1C" },
      { name: "Brown", hex: "#7B4F2E" },
      { name: "Dark Brown", hex: "#3E2210" },
      { name: "Burgundy", hex: "#6D1E2A" },
    ],
    defaultVariant: "Black",
    reviews: bagReviews,
    relatedSlugs: ["anti-theft-crossbody-bag", "large-crossbody-bag"], // 🌟 CORRIGIDO: Aponta para o novo slug
  },
  {
    id: "straps",
    slug: "straps",
    name: "Replacement Straps",
    subtitle: "Change your look in seconds",
    price: "$22",
    category: "straps",
    description: "Our interchangeable straps are designed to clip onto any SEDENA bag with standard strap hardware. Made with the same premium materials as our bags, each strap features durable hardware and adjustable length so you can go from crossbody to shoulder bag instantly.",
    features: [
      "Adjustable length: 18\" – 52\"",
      "Universal clip hardware — fits all SEDENA bags",
      "Premium vegan leather or printed fabric",
      "Width: 1\"",
      "Gold-tone hardware",
    ],
    variants: [
      { name: "Black Eyelet", hex: "#1C1C1C" },
      { name: "Snake", hex: "#8B7355" },
      { name: "Tiger", hex: "#C17F24" },
      { name: "Leopard", hex: "#A0522D" },
      { name: "Zebra", hex: "#2C2C2C" },
    ],
    defaultVariant: "Black Eyelet",
    reviews: accessoryReviews,
    relatedSlugs: ["charms", "anti-theft-crossbody-bag"], // 🌟 CORRIGIDO: Aponta para o novo slug
  },
  {
    id: "charms",
    slug: "charms",
    name: "Bag Charms",
    subtitle: "The perfect finishing touch",
    price: "$18",
    category: "charms",
    description: "Add personality to any bag with our handcrafted charms. Each charm attaches easily with a lobster clasp to any bag zipper, handle, or D-ring. Lightweight, durable, and thoughtfully designed to complement the SEDENA aesthetic.",
    features: [
      "Lobster clasp attachment",
      "Compatible with all SEDENA bags",
      "Approx. 3\" drop length",
      "Lightweight — won't weigh down your bag",
      "Gift-ready packaging",
    ],
    variants: [
      { name: "Bear Charm", hex: "#8B6914" },
      { name: "Hearts Charm", hex: "#B0324F" },
    ],
    defaultVariant: "Bear Charm",
    reviews: accessoryReviews,
    relatedSlugs: ["straps", "anti-theft-crossbody-bag"], // 🌟 CORRIGIDO: Aponta para o novo slug
  },
];

export const BAG_COMPARISON: CompareRow[] = [
  { label: "Width", values: { "Anti-Theft Crossbody Bag": "9\"", "Large Crossbody Bag": "12\"", "Laptop Tote Bag": "15\"" } },
  { label: "Height", values: { "Anti-Theft Crossbody Bag": "6\"", "Large Crossbody Bag": "9\"", "Laptop Tote Bag": "12\"" } },
  { label: "Depth", values: { "Anti-Theft Crossbody Bag": "2.5\"", "Large Crossbody Bag": "3.5\"", "Laptop Tote Bag": "5\"" } },
  { label: "Laptop Sleeve", values: { "Anti-Theft Crossbody Bag": "—", "Large Crossbody Bag": "Up to 10\"", "Laptop Tote Bag": "Up to 15\"" } },
  { label: "Card Slots", values: { "Anti-Theft Crossbody Bag": "2", "Large Crossbody Bag": "4", "Laptop Tote Bag": "6" } },
  { label: "Removable Strap", values: { "Anti-Theft Crossbody Bag": "✓", "Large Crossbody Bag": "✓", "Laptop Tote Bag": "✓" } },
  { label: "Best For", values: { "Anti-Theft Crossbody Bag": "Going out, security", "Large Crossbody Bag": "Work, weekend", "Laptop Tote Bag": "Office, travel" } },
  { label: "Price", values: { "Anti-Theft Crossbody Bag": "$58", "Large Crossbody Bag": "$74", "Laptop Tote Bag": "$89" } },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slugs: string[]): Product[] {
  return slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean) as Product[];
}