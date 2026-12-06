import technology from "@/assets/technology.jpg";
import supplies from "@/assets/supplies.jpg";
import procurement from "@/assets/procurement.jpg";
import corporate from "@/assets/corporate.jpg";
import partnership from "@/assets/partnership.jpg";
export const images = { technology, supplies, procurement, corporate, partnership };
export const categories = [
  {
    id: "technology",
    title: "Technology & IT Equipment",
    description: "Equip your business for what comes next.",
    image: technology,
  },
  {
    id: "office",
    title: "Office Supplies & Stationery",
    description: "Everyday essentials. Exceptional efficiency.",
    image: supplies,
  },
  {
    id: "general",
    title: "General Supplies",
    description: "The right products, from one reliable partner.",
    image: procurement,
  },
  {
    id: "hygiene",
    title: "Cleaning & Hygiene",
    description: "A cleaner, healthier working environment.",
    image: procurement,
  },
  {
    id: "branding",
    title: "Corporate Branding & Promotional Products",
    description: "Make your brand part of everyday life.",
    image: partnership,
  },
  {
    id: "pantry",
    title: "Workplace & Pantry Supplies",
    description: "Keep your workplace running smoothly.",
    image: corporate,
  },
];
export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
};
export const products: Product[] = [
  {
    id: "laptop",
    name: "Business laptop",
    category: "technology",
    description:
      "Laptop sourcing for business and institutional requirements. Share your preferred model and specifications for a tailored quotation.",
    image: technology,
  },
  {
    id: "accessories",
    name: "IT accessories",
    category: "technology",
    description:
      "Computer accessories for your workplace. Specify the accessories and quantities you need.",
    image: technology,
  },
  {
    id: "printer",
    name: "Office printing equipment",
    category: "office",
    description: "Office equipment sourcing based on your printing and workplace requirements.",
    image: supplies,
  },
  {
    id: "stationery",
    name: "Stationery & printing supplies",
    category: "office",
    description:
      "Paper, stationery and printing consumables sourcing. Specify your preferred products.",
    image: supplies,
  },
  {
    id: "general",
    name: "General business supplies",
    category: "general",
    description: "Sourcing for your organization’s everyday and specialized supply requirements.",
    image: procurement,
  },
  {
    id: "cleaning",
    name: "Cleaning & hygiene supplies",
    category: "hygiene",
    description: "Cleaning and hygiene product sourcing for offices and institutions.",
    image: procurement,
  },
  {
    id: "branded",
    name: "Branded promotional products",
    category: "branding",
    description:
      "Corporate gifts and promotional product sourcing. Share your branding and product requirements.",
    image: partnership,
  },
  {
    id: "pantry",
    name: "Workplace & pantry essentials",
    category: "pantry",
    description: "Pantry and workplace consumables tailored to your organization’s requirements.",
    image: corporate,
  },
];
export const SLIDE_INTERVAL = 5000;
export const WHATSAPP_NUMBER = "255762786682";
export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export function filterProducts(query: string, category: string) {
  return products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      `${p.name} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
export type InquiryItem = { id: string; name: string; quantity: number };
export function addInquiryItem(
  items: InquiryItem[],
  product: Pick<Product, "id" | "name">,
): InquiryItem[] {
  return items.some((i) => i.id === product.id)
    ? items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i))
    : [...items, { id: product.id, name: product.name, quantity: 1 }];
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | NOVI` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | NOVI` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
