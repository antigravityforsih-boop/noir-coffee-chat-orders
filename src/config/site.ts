/**
 * Everything a new client changes lives in this file: brand, contact details,
 * hero video, scroll story, menu and stats. Colours and fonts are in src/styles.css.
 */
import pourVideo from "@/assets/pour.mp4.asset.json";

export type MenuCategory = "Iced" | "Hot" | "Signature";
export type MenuFilter = "All" | MenuCategory;

export interface NavLink {
  label: string;
  href: string;
}

export interface StoryMilestone {
  /** Scroll range inside the hero, from 0 to 1. */
  range: [number, number];
  eyebrow: string;
  title: string;
  description: string;
  align: "left" | "right";
}

export interface MenuItem {
  id: string;
  name: string;
  /** Price in rupees. */
  price: number;
  categories: MenuCategory[];
  notes: string[];
  description: string;
  badge?: string;
}

export interface CraftStat {
  value: number;
  suffix: string;
  label: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    tagline: string;
    currency: string;
  };
  contact: {
    /** Country code + number, digits only, as WhatsApp expects. */
    whatsappNumber: string;
    whatsappGreeting: string;
    instagramHandle: string;
    email: string;
    addressLines: string[];
    hours: { days: string; time: string }[];
  };
  nav: NavLink[];
  hero: {
    video: string;
    headlineLead: string;
    headlineAccent: string;
    subtext: string;
    scrollHint: string;
    milestones: StoryMilestone[];
    closingTitle: string;
    closingCta: string;
  };
  craft: {
    marquee: string[];
    stats: CraftStat[];
  };
  menu: {
    eyebrow: string;
    headline: string;
    filters: MenuFilter[];
    items: MenuItem[];
  };
  footer: {
    statement: string;
    orderCta: string;
  };
}

export const site: SiteConfig = {
  brand: {
    name: "Noir & Co.",
    subtitle: "Velvet Espresso",
    tagline: "Single-origin roast. Chilled milk. Poured fresh as you scroll.",
    currency: "₹",
  },
  contact: {
    whatsappNumber: "917276525957",
    whatsappGreeting: "Hi Noir & Co., I'd like to place an order.",
    instagramHandle: "noirandco",
    email: "hello@example.com",
    addressLines: ["Your street address", "Your city, PIN code"],
    hours: [
      { days: "Mon – Thu", time: "8:00 am – 11:00 pm" },
      { days: "Fri – Sun", time: "8:00 am – 1:00 am" },
    ],
  },
  nav: [
    { label: "Story", href: "#story" },
    { label: "Menu", href: "#menu" },
    { label: "Craft", href: "#craft" },
    { label: "Visit", href: "#visit" },
  ],
  hero: {
    video: pourVideo.url,
    headlineLead: "Velvet",
    headlineAccent: "Espresso.",
    subtext: "Single-origin roast. Chilled milk. Poured fresh as you scroll.",
    scrollHint: "Scroll to pour",
    milestones: [
      {
        range: [0.26, 0.48],
        eyebrow: "01",
        title: "Dark Roasted Arabica",
        description:
          "Slow-roasted beans extracted at 93°C for a thick, mirror-gloss crema.",
        align: "left",
      },
      {
        range: [0.54, 0.76],
        eyebrow: "02",
        title: "Hand-Poured to Order",
        description:
          "Silky micro-layered espresso meeting chilled velvet milk and crystal ice.",
        align: "right",
      },
    ],
    closingTitle: "Ready for the first sip?",
    closingCta: "Explore Signature Menu",
  },
  craft: {
    marquee: [
      "Single-Origin Arabica",
      "18-Hour Cold Steep",
      "Small-Batch Roasted",
      "Poured to Order",
    ],
    stats: [
      { value: 18, suffix: "h", label: "Cold Extraction" },
      { value: 93, suffix: "°C", label: "Precision Brew" },
      { value: 100, suffix: "%", label: "Specialty Arabica" },
    ],
  },
  menu: {
    eyebrow: "Crafted for after hours",
    headline: "Signature Pours",
    filters: ["All", "Iced", "Hot", "Signature"],
    items: [
      {
        id: "signature-iced-mocha",
        name: "Signature Iced Mocha",
        price: 260,
        categories: ["Iced", "Signature"],
        notes: ["Dark Cocoa", "Espresso", "Velvet Milk"],
        description: "Rich dark cocoa layered with bold espresso and chilled milk.",
        badge: "Signature",
      },
      {
        id: "classic-velvet-latte",
        name: "Classic Velvet Latte",
        price: 220,
        categories: ["Hot"],
        notes: ["Toasted Hazelnut", "Sweet Cream"],
        description: "Silky micro-foam poured over a double shot of house Arabica.",
        badge: "House Classic",
      },
      {
        id: "salted-caramel-cold-brew",
        name: "Salted Caramel Cold Brew",
        price: 250,
        categories: ["Iced", "Signature"],
        notes: ["Sea Salt", "Burnt Sugar", "Cocoa"],
        description: "18-hour slow-steeped cold brew finished with caramel cream.",
        badge: "18h Steep",
      },
      {
        id: "double-espresso-tonic",
        name: "Double Espresso Tonic",
        price: 240,
        categories: ["Iced"],
        notes: ["Citrus Peel", "Botanical Tonic"],
        description: "Crisp chilled tonic topped with a bold floating espresso pull.",
        badge: "Iced",
      },
    ],
  },
  footer: {
    statement: "Make tonight memorable.",
    orderCta: "Order on WhatsApp",
  },
};

/** WhatsApp chat link, with the message already typed in. */
export function whatsappLink(message: string = site.contact.whatsappGreeting): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(item: MenuItem): string {
  return `Hi ${site.brand.name}, I'd like to order a ${item.name} (${site.brand.currency}${item.price}).`;
}
