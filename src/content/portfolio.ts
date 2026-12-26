// content/portfolio.ts
// Canonical portfolio data, shared by the main marketing site (www.altasme.com)
// and the free-website landing page (www.altasme.com/limitedoffer). Descriptions
// are client-approved wording. No fabrication, no embellishment beyond what's
// written here — see CLAUDE.md for placement rules per surface.

export type ProjectTier = "system" | "site" | "engine";
export type ProjectStatus = "live" | "ongoing";

export interface Project {
  id: string;
  name: string;
  url: string | null; // null = in-house, no public URL, no "View Website" link
  category: string; // customer-facing label
  tier: ProjectTier;
  status: ProjectStatus;
  viewable: boolean; // has a public URL the visitor can open
  description: string; // short card copy
  tags: string[];
}

export const PORTFOLIO: Project[] = [
  {
    id: "altamotors",
    name: "Altamotors",
    url: "https://altamotorsph.com",
    category: "Motorcycle Sales & Financing Platform",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full business system for a motorcycle sales company: customer website, CRM, inventory management, a loan application suite open to all financing partners, SMS and email, plus separate customer and partner portals.",
    tags: ["CRM", "Financing", "Inventory", "Portals"],
  },
  {
    id: "aurielle",
    name: "Aurielle Paris Atelier",
    url: "https://auriellefragrancestudio.com",
    category: "Fragrance E-commerce & Operations",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A customer website and order-and-operations platform with a built-in payment system for a fragrance manufacturer and supplier carrying over 2,000 SKUs.",
    tags: ["E-commerce", "Payments", "Operations"],
  },
  {
    id: "ats",
    name: "Armenian Thoracic Association",
    url: "https://www.thoracic.am",
    category: "Professional Medical Association Website",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full multi-language website build with a CMS, an application system, and a membership system for a professional Armenian medical association.",
    tags: ["CMS", "Membership", "Multi-Language"],
  },
  {
    id: "dvolt",
    name: "D-Volt Armenia",
    url: "https://www.d-volt.am",
    category: "Industrial Engineering Company Website",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A multi-language, e-commerce-ready website build for an Armenian ELV industrial engineering company.",
    tags: ["E-commerce", "Multi-Language", "Industrial"],
  },
  {
    id: "leanandfit",
    name: "Lean and Fit PH",
    url: "https://leanandfit.ph",
    category: "Health Brand + Multi-Panel Commerce",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "Landing page plus an order management system and an affiliate and distribution channel platform, with separate panels for admins, customers, distributors, and franchisers.",
    tags: ["Commerce", "Affiliate", "Multi-panel"],
  },
  {
    id: "dmhr",
    name: "DM HR Consultancy",
    url: "https://dmhrconsultancyph.com",
    category: "Professional Services Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A professional landing page for an HR consultancy firm, with hosting and maintenance. Payroll and timekeeping system in future development talks.",
    tags: ["Website", "Professional Services"],
  },
  {
    id: "alfiescardeals",
    name: "AlfiesCarDeals.com",
    url: "https://www.alfiescardeals.com",
    category: "Car Dealership Website & Admin Panel",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full car showcase website for a car agent, with an admin control panel to fully manage the website and its content. Application management system and CRM in future development talks.",
    tags: ["Admin Panel", "Automotive", "Local"],
  },
  {
    id: "vocalyze",
    name: "Vocalyze Lounge",
    url: "https://vocalyze.altasme.com",
    category: "Local Business Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A landing page for a startup local karaoke lounge, with hosting and maintenance.",
    tags: ["Website", "Entertainment", "Local"],
  },
  {
    id: "aulea",
    name: "Aulea Skin Essentials",
    url: "https://aulea.altasme.com",
    category: "Local Skincare Brand Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A landing page for a local skincare brand, with hosting and maintenance.",
    tags: ["Website", "Retail", "Local"],
  },
  {
    id: "setmona",
    name: "Setmona Booking Engine",
    url: null,
    category: "Booking & Scheduling System",
    tier: "engine",
    status: "live",
    viewable: false,
    description:
      "An in-house booking and appointment management system for service businesses, with automated email and SMS, CRM, forms, and reporting.",
    tags: ["Booking", "CRM", "Automation"],
  },
  {
    id: "kolekta",
    name: "Kolekta Billing Engine",
    url: null,
    category: "Billing & Collections System",
    tier: "engine",
    status: "live",
    viewable: false,
    description:
      "An in-house billing and collections system: invoice generation, automated email and SMS, manual recurring billing, tax and fee calculation, customer portal, and payment plans.",
    tags: ["Billing", "Collections", "Portal"],
  },
  {
    id: "pocketg7iii",
    name: "Pocket G7iii Camera Rental",
    url: "https://pocketg7iii.altasme.com",
    category: "Local Camera Rental Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A landing page for a local camera rental business based in Puerto Princesa, Palawan, subdomained to ours in support of youth entrepreneurship. Booking page and system development in future talks.",
    tags: ["Website", "Local", "Youth Entrepreneurship"],
  },
  {
    id: "batumi-sales-partner",
    name: "Batumi Sales Partner",
    url: "https://batumisalespartner.altasme.com",
    category: "Real Estate Sales Agency Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A multi-language website for an independent sales partner representing a luxury property development in Batumi, Georgia, marketing prime units to international buyers across Russia, Turkey, Armenia, Poland, Saudi Arabia, and more.",
    tags: ["Website", "Real Estate", "Multi-Language"],
  },
  {
    id: "macquias",
    name: "Macquia's Camera Rental",
    url: "https://macquias.altasme.com",
    category: "Local Camera Rental Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A landing page for a local camera rental business based in Tarlac City, subdomained to ours in support of youth entrepreneurship.",
    tags: ["Website", "Local", "Youth Entrepreneurship"],
  },
  {
    id: "ascend-volleyball",
    name: "Ascend Volleyball Camp",
    url: "https://avc.altasme.com",
    category: "Volleyball Camp & Training Academy Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A landing page for a Quezon City based volleyball camp and training academy. Student management system and e-commerce store in future development talks.",
    tags: ["Website", "Sports", "Local"],
  },
  {
    id: "clickandkeep",
    name: "Click and Keep Photography",
    url: "https://clickandkeep.altasme.com",
    category: "Local Photography Business Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A landing page for a local freelance photographer to showcase his work to clients, subdomained to ours in support of youth entrepreneurship.",
    tags: ["Website", "Local", "Youth Entrepreneurship"],
  },
  {
    id: "amr-bookkeeping",
    name: "AMR Bookkeeping & Accounting Support",
    url: "https://amyrellora.com",
    category: "Bookkeeping & Accounting Services Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A professional landing page for an experienced bookkeeper serving a worldwide client base.",
    tags: ["Website", "Professional Services"],
  },
  {
    id: "adrayan-law",
    name: "Atty. Omar Adrayan Law Office",
    url: "https://adrayanlawoffice.altasme.com",
    category: "Law Firm Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A professional landing page for a law office, subdomained to ours.",
    tags: ["Website", "Professional Services", "Local"],
  },
  {
    id: "imago-productions",
    name: "Imago Productions",
    url: "https://imagoproductionsph.com",
    category: "Photography & Videography Company Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A professional landing page for a local photography and videography production company based in Tarlac.",
    tags: ["Website", "Local"],
  },
  {
    id: "camsnap",
    name: "Camsnap Camera Rental",
    url: "https://camsnap.altasme.com",
    category: "Local Camera Rental Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A landing page for a local camera rental business based in Batangas, subdomained to ours.",
    tags: ["Website", "Local"],
  },
  {
    id: "onyx-clouds",
    name: "Onyx Clouds Premium Vape Co.",
    url: "https://onyxcloudvape.altasme.com",
    category: "Local Vape & E-cig Supplier Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A landing page for a local vape and e-cig supplier, subdomained to ours.",
    tags: ["Website", "Retail", "Local"],
  },
  {
    id: "apleco",
    name: "Apleco Development & Builders Inc.",
    url: "https://www.aplecodevelopment.com",
    category: "Construction Company Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A full professional website for a local construction company, showcasing their business profile and services.",
    tags: ["Website", "Construction", "Local"],
  },
  {
    id: "brightplan",
    name: "BrightPlan Solutions",
    url: "https://brightplansolutions.altasme.com",
    category: "Insurance Agency Website",
    tier: "site",
    status: "live",
    viewable: true,
    description: "A professional website for a local insurance agency, subdomained to ours.",
    tags: ["Website", "Insurance", "Local"],
  },
  {
    id: "k360",
    name: "K360 Business Group",
    url: "https://www.k360group.com",
    category: "Professional Business Services Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A full professional website for a professional business services company partnered with Polish corporations, showcasing their business profile and services.",
    tags: ["Website", "Professional Services"],
  },
  {
    id: "primecell",
    name: "PrimeCell",
    url: "https://www.primecellph.com",
    category: "Health & Beauty E-commerce Platform",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full e-commerce platform for a local health and beauty medical brand, with cart and checkout, manual payment verification, and an admin panel to manage products and orders.",
    tags: ["E-commerce", "Payments", "Admin Panel"],
  },
  {
    id: "brownmoon",
    name: "Brownmoon Corporation",
    url: "https://www.brownmooncorporation.com",
    category: "Corporate Website & Admin Panel",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A professional corporate website for a Taguig-based construction and services company, built with a full website and an admin panel to fully manage the website.",
    tags: ["Website", "Admin Panel", "Corporate"],
  },
  {
    id: "fppi",
    name: "Fashion Photographers of the Philippines Inc.",
    url: "https://www.fppiofficial.com",
    category: "Fashion Photography Organization Website",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full website and admin panel build for one of the biggest and most prestigious fashion photography organizations in the Philippines.",
    tags: ["Website", "Admin Panel"],
  },
  {
    id: "rc-realty-connect",
    name: "RC Realty Connect",
    url: "https://www.rcrealtyconnect.com",
    category: "Real Estate Lead Capture Website",
    tier: "site",
    status: "live",
    viewable: true,
    description:
      "A real estate website focused on lead capture and project showcase for RC Realty Connect, under one of the biggest developers in the Philippines.",
    tags: ["Website", "Real Estate", "Lead Capture"],
  },
  {
    id: "ahmcs",
    name: "AHMCS Training Center",
    url: "https://www.ahmcstrainingcenter.com",
    category: "Life Support Training Center Website & Email Services",
    tier: "system",
    status: "live",
    viewable: true,
    description:
      "A full website and admin panel build with email services for a life support training center with multiple branches nationwide.",
    tags: ["Website", "Admin Panel", "Email Services"],
  },
];

export const PORTFOLIO_BY_ID: Record<string, Project> = Object.fromEntries(
  PORTFOLIO.map((project) => [project.id, project])
);

export const VIEWABLE_PORTFOLIO_IDS = PORTFOLIO.filter((p) => p.viewable).map((p) => p.id);
export const ENGINE_PORTFOLIO_IDS = PORTFOLIO.filter((p) => p.tier === "engine").map((p) => p.id);

export interface OngoingProject {
  id: string;
  name: string;
  note: string;
}

// [2026-11-17] Emptied per the operator's direct instruction to remove
// Ollocal.PH, Amani Massage and Wellness Spa, ARGO Customs Brokerage, and
// FirstHand Travel and Tours from the "Currently in the studio" line --
// this was the entire list, so it's empty for now rather than deleted,
// ready to hold real in-progress client work again later. Both render
// sites (SelectedWork.tsx's studio line, offer/Scarcity.tsx's capacity
// proof box) are guarded to hide gracefully when this is empty, rather
// than rendering an awkward empty list. Typed explicitly (not `as const`
// on an empty literal) so it stays assignable to a real OngoingProject[]
// once entries are added back.
export const ONGOING: OngoingProject[] = [];
