// Central data for the LocalSM group companies. Imported across pages.

export const businesses = [
  {
    slug: "localmarket",
    name: "LocalMarket",
    tagline: "Your neighbourhood, now online",
    image:
      "https://raw.createusercontent.com/a1947ea2-d3ca-411b-bf4c-6dbeb4cbc32b/",
    short:
      "LocalMarket brings independent shops, makers and grocers online — helping customers discover and order from the businesses right around the corner.",
    color: "#16A34A",
    accentBg: "#EAF7EF",
    stats: [
      { label: "Cities live", value: "180+" },
      { label: "Local sellers", value: "240k" },
      { label: "Monthly orders", value: "32M" },
    ],
    description: [
      "LocalMarket is a discovery and commerce platform built for the small businesses that give every street its character. From the family-run grocer to the independent boutique, we give local sellers the tools to be found, to sell and to grow.",
      "For customers, LocalMarket is the simplest way to shop the place you live — browse what's nearby, support people you know, and get it delivered in minutes.",
    ],
    highlights: [
      "Storefronts for sellers in under ten minutes",
      "Smart local search and personalised discovery",
      "Same-day and instant delivery built in",
    ],
  },
  {
    slug: "swift",
    name: "Swift",
    tagline: "Everyday essentials, in minutes",
    image:
      "https://raw.createusercontent.com/13adeacc-4e6a-4421-884f-9c1ce4f3742f/",
    short:
      "Swift delivers groceries and daily essentials to your door in minutes through a network of neighbourhood micro-warehouses.",
    color: "#F59E0B",
    accentBg: "#FEF6E7",
    stats: [
      { label: "Dark stores", value: "1,400" },
      { label: "Avg. delivery", value: "11 min" },
      { label: "Cities", value: "60+" },
    ],
    description: [
      "Swift is reimagining everyday convenience. Through a dense network of neighbourhood micro-warehouses, we put thousands of products within minutes of your door — fresh produce, household staples, last-minute needs and more.",
      "Behind every order is a supply chain engineered for speed, freshness and reliability, so the things you need most are always close at hand.",
    ],
    highlights: [
      "Hyperlocal micro-warehouses close to demand",
      "Real-time inventory and demand forecasting",
      "Fresh, reliable, minutes-fast delivery",
    ],
  },
  {
    slug: "localpro",
    name: "LocalPro",
    tagline: "Trusted services, on demand",
    image:
      "https://raw.createusercontent.com/3801c686-a04a-485c-8cdc-cdb0507a0839/",
    short:
      "LocalPro connects households with vetted local professionals — from home repairs to wellness — booked in a few taps.",
    color: "#6366F1",
    accentBg: "#EEEFFE",
    stats: [
      { label: "Professionals", value: "85k" },
      { label: "Services", value: "120+" },
      { label: "Avg. rating", value: "4.8★" },
    ],
    description: [
      "LocalPro is a marketplace for trusted services. Whether you need a plumber, an electrician, a cleaner or a personal trainer, LocalPro matches you with vetted, reviewed professionals in your area.",
      "We handle scheduling, payments and guarantees, so booking a professional feels as easy as ordering a meal — and so skilled local workers can build thriving, independent businesses.",
    ],
    highlights: [
      "Background-checked, reviewed professionals",
      "Transparent pricing and instant booking",
      "Service guarantee on every job",
    ],
  },
  {
    slug: "localsupply",
    name: "LocalSupply",
    tagline: "Fuelling local business",
    image:
      "https://raw.createusercontent.com/3d1e4e00-1c76-4d65-b7a3-7a8fa9e62851/",
    short:
      "LocalSupply is the B2B backbone — sourcing fresh, high-quality goods and supplies for the shops, kitchens and services across our ecosystem.",
    color: "#0EA5E9",
    accentBg: "#E7F6FD",
    stats: [
      { label: "Partner businesses", value: "70k" },
      { label: "SKUs", value: "9,000+" },
      { label: "Distribution hubs", value: "45" },
    ],
    description: [
      "LocalSupply is the supply chain that powers local business. We source directly from farms and manufacturers to deliver fresh produce, ingredients and everyday supplies to restaurants, grocers and service providers — at the right quality and the right price.",
      "By removing layers from the supply chain, we help local businesses spend less, waste less and serve their communities better.",
    ],
    highlights: [
      "Direct-from-source sourcing and quality control",
      "Predictable pricing and reliable fulfilment",
      "Cold-chain logistics built for freshness",
    ],
  },
];

export function getBusiness(slug) {
  return businesses.find((b) => b.slug === slug);
}
