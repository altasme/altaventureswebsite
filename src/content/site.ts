// content/site.ts
// SINGLE SOURCE OF TRUTH: all copy, projects, contact config for the Altaventures site.
// No component should hard-code copy. Edit this file to change what the site says.

export const BRAND = {
  name: "Altaventures",
  legalName: "Altaventures Business Development Services",
  tagline: "We build the engine. You drive the business.",
  logo: "/images/brand/altaventures-logo.png",
} as const;

export const CONTACT = {
  whatsapp: {
    number: "639212836683",
    supportsPrefill: true,
    prefill:
      "Hi Altaventures! I'd like to discuss a website or digital solution for my business.",
  },
  viber: {
    number: "+639212836683",
    supportsPrefill: false,
  },
  messenger: {
    handle: "61584449870702",
    supportsPrefill: false,
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
] as const;

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

// Below-hero stat band. Same discriminated-union shape (kind: "counter" |
// "range" | "static") as /foryourbusiness's FYB_TRUST_SIGNALS, animated via
// useCountUp + useInView (scroll-gated, since this band can sit below the
// fold on shorter viewports). "static" isn't a number here, just a short
// status phrase, which the shared StatValue pattern already supports as a
// plain string value.
export const TRUST_SIGNALS = {
  stats: [
    { kind: "counter", countTo: 38, suffix: "+", label: "Websites and businesses launched" },
    { kind: "range", from: 3, to: 7, label: "Days average turnaround time" },
    { kind: "static", value: "Open", label: "For projects and partnerships" },
  ],
} as const;

// [2026-12-28] A continuous logo strip directly below TrustSignals, per the
// operator's own supplied batch of real client logos (not stock/placeholder
// marks). Each entry is a pre-processed PNG in public/images/logos/ -- every
// source screenshot had its own flat background recolored to a single
// consistent card tone (brand-navy-deep for logos designed on a dark
// backdrop, white for logos designed on light) and cropped to a uniform
// card height, so the strip reads as one coherent component rather than a
// grab-bag of mismatched screenshots. `name` is real company names, used as
// alt text. This list is independent of SELECTED_WORK.order (§52.3) and the
// per-funnel portfolio curations -- a logo strip's job (broad, recognizable
// "who we've worked with" proof) is different from a project showcase grid,
// so it isn't required to match any of them 1:1.
export const LOGO_STRIP = {
  heading: "Trusted by businesses across industries",
  logos: [
    { id: "dmhr", name: "D.M HR Consultancy" },
    { id: "ats", name: "Armenian Thoracic Association" },
    { id: "amr-bookkeeping", name: "AMR Bookkeeping & Accounting Support" },
    { id: "fppi", name: "Fashion Photographers of the Philippines, Incorporated" },
    { id: "imago-productions", name: "Imago Productions" },
    { id: "alfiescardeals", name: "AlfiesCarDeals.com" },
    { id: "brownmoon", name: "Brown Moon Corporation" },
    { id: "apleco", name: "Apleco Development and Builders, Inc." },
    { id: "k360", name: "Kajco International Business Solutions OPC" },
    { id: "brightplan", name: "BrightPlan Solutions" },
    { id: "primecell", name: "PrimeCell" },
    { id: "ahmcs", name: "AHMCS Training Center" },
    { id: "aulea", name: "Aulea Skin Essentials" },
    { id: "pocketg7iii", name: "Pocket G7iii Camera Rental" },
    { id: "ascend-volleyball", name: "Ascend Volleyball Camp" },
    { id: "adrayan-law", name: "Atty. Omar Q. Adrayan Law Office" },
    { id: "leanandfit", name: "Lean and Fit PH" },
    { id: "pccp", name: "PCCP" },
    { id: "aurielle", name: "Aurielle Paris Atelier" },
  ],
} as const;

export const HERO = {
  headline: "Get a Website That Helps Your Business Grow.",
  sub: "We build professional websites, booking systems, and business tools that make it easier for customers to find you, trust you, and do business with you.",
  line: "Tell us what your business needs, and we'll recommend the right solution for you.",
  primaryCta: "Let's Talk About Your Business",
  secondaryCta: "See What We've Built",
  // [2026-10-07] Switched from the self-hosted AI-generated photo (§0.7's
  // original exception) to the same real, operator-supplied photo already
  // used on /foryourbusiness and /b2b, per the operator's direct request to
  // align the homepage hero with the other funnel pages. Cloudinary's
  // f_auto,q_auto negotiates WebP/AVIF automatically per request even on a
  // plain <img> (no <picture>/source needed, unlike the old self-hosted
  // JPEG+WebP pair), so there's no separate Webp field here, matching
  // FYB_HERO's own shape in content/foryourbusiness.ts. The old self-hosted
  // files remain in public/images/hero/ (unused, not deleted) in case a
  // homepage-specific photo is wanted again later.
  backgroundImageDesktop:
    "https://res.cloudinary.com/dikrjc8nx/image/upload/f_auto,q_auto/v1791164586/Hero_full_bleed_cai8aw_zhqmrf.jpg",
  backgroundImageMobile:
    "https://res.cloudinary.com/dikrjc8nx/image/upload/f_auto,q_auto/v1791164587/Hero_mobile_zzu60d_gsgsxm.jpg",
  backgroundAlt: "A small business owner working on their new website",
} as const;

// ---------------------------------------------------------------------------
// Problem section
// ---------------------------------------------------------------------------

export const PROBLEMS = {
  headline: "Is Your Business Ready for the Next Level?",
  intro: [
    "As your business grows, the way you work needs to grow with it.",
    "You might be dealing with one of these:",
  ],
  // [2026-10-15] copy trimmed to title-only per the operator's request to
  // shorten this section so visitors reach Portfolio faster while
  // scrolling -- the icon + title alone carries the scan, the longer
  // explanatory sentence that used to sit under each one is gone.
  items: [
    { title: "Customers Can't Easily Find or Trust Your Business" },
    { title: "You're Doing Too Much Manually" },
    { title: "Your Tools Don't Work Together" },
    { title: "Your Business Is Growing, But Your System Isn't" },
  ],
  closing: {
    lead: "You don't necessarily need more tools. You need the right system for your business.",
    body: "That's where Altaventures comes in.",
  },
  cta: "Tell Us What Your Business Needs",
} as const;

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

// [2026-10-15] Capability bullets, per-card CTAs, and the digitalization
// item's extra intro line were all dropped per the operator's request to
// shorten this section so visitors reach Portfolio faster while
// scrolling -- each card is now just an icon, a name, and one outcome
// sentence. The fuller capability lists these cards used to carry still
// live on /pricing and the funnel pages, so nothing is lost site-wide,
// just moved off the homepage's critical scroll path.
export const SERVICES = {
  headline: "Whatever Your Business Needs, We Can Build Around It.",
  sub: "From getting your first website online to replacing manual processes with connected systems, we build practical digital solutions around the way your business actually works.",
  items: [
    {
      id: "websites",
      name: "Get Your Business Online",
      outcome: "A website that gives customers a better way to discover and contact you.",
    },
    {
      id: "booking",
      name: "Make Booking Easier",
      outcome: "Give customers an easier way to book while reducing the work your team has to do.",
    },
    {
      id: "management",
      name: "Organize Your Business",
      outcome: "Replace scattered spreadsheets, messages, and manual processes with a system built around your workflow.",
    },
    {
      id: "ecommerce",
      name: "Start Selling Online",
      outcome: "Give customers a simple way to browse, order, and pay online.",
    },
    {
      id: "digitalization",
      name: "Digitalize Your Business",
      outcome: "Turn paper, spreadsheets, and disconnected tools into one system built around how your business actually works.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Projects, used by SelectedWork + CaseStudyModal. Card-level data (name,
// category, tags, description, url) is canonical in content/portfolio.ts,
// shared with /limitedoffer. This file only adds the narrative detail
// CaseStudyModal shows for the two in-house engines (Setmona, Kolekta),
// which have no public URL to send visitors to instead.
// ---------------------------------------------------------------------------

export const CASE_STUDY_DETAILS: Record<
  string,
  {
    overview: string;
    whatWeBuilt: string[];
    projectType: string;
    businessValue: string;
    cta: string;
  }
> = {
  setmona: {
    overview:
      "Setmona is a booking and scheduling system built for service-based businesses that were previously coordinating appointments manually. Altaventures designed and built the platform end-to-end, from customer-facing booking to the back-end schedule management staff rely on day to day.",
    whatWeBuilt: [
      "Customer-facing online booking flow",
      "Real-time calendar and availability management",
      "Automated booking confirmations and reminders and SMS",
      "CRM, forms, and reporting for staff",
    ],
    projectType: "Web application",
    businessValue:
      "Replaced manual back-and-forth scheduling with a self-serve booking flow, reducing missed bookings and freeing up staff time.",
    cta: "I Need a Booking System Like This",
  },
  kolekta: {
    overview:
      "Kolekta was built for lending operations that needed a reliable way to track borrower accounts, payment schedules, and collections. This work was previously spread across spreadsheets and manual records.",
    whatWeBuilt: [
      "Invoice generation and manual recurring billing",
      "Automated email and SMS",
      "Tax and fee calculation",
      "Customer portal and payment plans",
    ],
    projectType: "Business management system",
    businessValue:
      "Centralized loan and billing records into one system, making it easier to track what's owed, what's paid, and what needs follow-up.",
    cta: "I Need a Management System Like This",
  },
};

export const SELECTED_WORK = {
  headline: "Built for Real Businesses. Designed to Do Real Work.",
  sub: "See how we've helped businesses turn ideas, manual processes, and online needs into websites and digital systems that actually work.",
  viewWebsiteLabel: "View Website",
  viewDetailsLabel: "View Details",
  studioLine: "Currently in the studio:",
  // Explicit display order [2026-10-07], per the operator's direct request:
  // Lean and Fit, Aurielle, AMR, Imago lead the grid; Setmona and Kolekta
  // (engine-tier, no public URL) are hidden entirely; Altamotors closes the
  // grid. Every other project keeps its prior canonical-order position.
  // This supersedes rendering content/portfolio.ts's PORTFOLIO directly.
  // Updated [2026-10-11]: AlfiesCarDeals added next to DM HR, and Vocalyze
  // moved to the bottom of the regular list (just before Altamotors, which
  // stays last by its own earlier, separate instruction), both per the
  // operator's direct request.
  // Updated [2026-10-26]: Aulea Skin Essentials and Pocket G7iii Camera
  // Rental replaced by two new real clients, Armenian Thoracic Association
  // (`ats`) and D-Volt Armenia (`dvolt`), placed next to Aurielle per the
  // operator's direct instruction. Scoped to the homepage only, matching
  // every prior portfolio-curation round's convention (§18/§19/§30/§44/§47/
  // §58/§61) — `aulea`/`pocketg7iii` stay untouched in canonical
  // content/portfolio.ts (still exist, just no longer referenced by this
  // order list, the same treatment already given to Setmona/Kolekta/
  // Macquia's there) and on every other page's own curated list
  // (/limitedoffer's OFFER_PORTFOLIO, /foryourbusiness's FYB_PORTFOLIO).
  // Updated [2026-11-17]: Click and Keep Photography, Atty. Omar Adrayan
  // Law Office, and Onyx Clouds Premium Vape Co. replaced in place by
  // three new real clients -- Apleco Development & Builders Inc. (`apleco`),
  // K360 Business Group (`k360`), and BrightPlan Solutions (`brightplan`)
  // -- per the operator's direct instruction. Same scoping as every prior
  // round: `clickandkeep`/`adrayan-law`/`onyx-clouds` stay untouched in
  // canonical content/portfolio.ts and on every other page's own curated
  // list (/limitedoffer's OFFER_PORTFOLIO, /foryourbusiness's
  // FYB_PORTFOLIO, /b2b's B2B_PORTFOLIO all still reference them) -- this
  // order list is the only thing that changed.
  // Updated [2026-12-07]: Vocalyze Lounge replaced in place by PrimeCell
  // (`primecell`), per the operator's direct instruction. Same scoping as
  // every prior round: `vocalyze` stays untouched in canonical
  // content/portfolio.ts and on every other page's own curated list -- this
  // order list is the only thing that changed.
  // Updated [2026-12-26]: Fashion Photographers of the Philippines Inc.
  // (`fppi`) and AHMCS Training Center (`ahmcs`) added -- FPPI leads the
  // grid (before leanandfit), AHMCS closes it (after altamotors), per the
  // operator's direct instruction. Batumi Sales Partner swapped in place
  // for RC Realty Connect (`rc-realty-connect`) and Ascend Volleyball Camp
  // swapped in place for Brownmoon Corporation (`brownmoon`) -- same
  // scoping as every prior round: `batumi-sales-partner`/
  // `ascend-volleyball` stay untouched in canonical content/portfolio.ts
  // and on every other page's own curated list -- this order list is the
  // only thing that changed.
  order: [
    "fppi",
    "leanandfit",
    "aurielle",
    "ats",
    "dvolt",
    "amr-bookkeeping",
    "imago-productions",
    "dmhr",
    "alfiescardeals",
    "rc-realty-connect",
    "brownmoon",
    "apleco",
    "k360",
    "camsnap",
    "brightplan",
    "primecell",
    "altamotors",
    "ahmcs",
  ],
} as const;

// ---------------------------------------------------------------------------
// Why Altaventures
// ---------------------------------------------------------------------------

export const WHY_ALTAVENTURES = {
  headline: "We Don't Just Build Websites. We Understand the Business Behind Them.",
  sub: "A website is only useful when it supports what your business is trying to accomplish. That's why we start by understanding how your business works, what your customers need, and what you're trying to improve.",
  points: [
    {
      title: "Built Around Your Business",
      copy: "No one-size-fits-all solution. We build around your actual requirements.",
    },
    {
      title: "Practical, Not Overcomplicated",
      copy: "We focus on tools and features that serve a purpose.",
    },
    {
      title: "Built to Grow With You",
      copy: "Start with what you need today and expand as your business grows.",
    },
    {
      title: "One Partner for More Than Just a Website",
      copy: "From your website to booking, e-commerce, and custom business systems.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// How it works
// ---------------------------------------------------------------------------

export const HOW_IT_WORKS = {
  headline: "Not Sure What You Need? We'll Figure It Out Together.",
  cta: "Start a Conversation",
  steps: [
    {
      number: 1,
      title: "Tell Us About Your Business",
      copy: "Tell us what you do, what's currently working, and what's giving you trouble.",
    },
    {
      number: 2,
      title: "We Understand What You Need",
      copy: "We'll look at your goals, workflow, and requirements and identify the right approach.",
    },
    {
      number: 3,
      title: "We Recommend a Solution",
      copy: "We'll explain what we recommend, what it can do, and what the project involves.",
    },
    {
      number: 4,
      title: "We Build It",
      copy: "Once we're aligned, we turn the plan into a working website or system.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Testimonials [2026-10-07]. No real testimonial photos have actually been
// supplied yet (the operator's own request referenced "uploaded" photos,
// but this session's uploads held only the instruction text file, confirmed
// via directory listing before writing this). Per the site-wide
// real-work-only guardrail (§16), `items` stays empty until real photos
// are supplied — Testimonials.tsx renders an honest "coming soon" state
// instead of a placeholder/fabricated grid. Add real entries here (each a
// real supplied photo) once available; the component's zoomable lightbox
// already works for however many are added.
// ---------------------------------------------------------------------------

export const TESTIMONIALS = {
  headline: "Don't Take Our Word For It.",
  sub: "See what our clients have to say about working with Altaventures.",
  items: [
    {
      src: "/images/testimonials/testimonial-1.png",
      alt: "Facebook recommendation from Larmy Ramirez: \"Highly recommended Sir Van and Altaventures for your website needs! Smooth transaction, professional service, and very easy to work with.\"",
    },
    {
      src: "/images/testimonials/testimonial-2.png",
      alt: "Messenger message from a client: \"Good morning po sir napaganda po ng nagawa nyo appreciated po solid.\"",
    },
    {
      src: "/images/testimonials/testimonial-3.png",
      alt: "Messenger exchange where a client confirms their new website is being used and visited by renters, and linked in their business's social media bios.",
    },
    {
      src: "/images/testimonials/testimonial-4.png",
      alt: "Messenger exchange announcing the Imago Productions website going live, with the client replying \"thank you galing!\"",
    },
    {
      src: "/images/testimonials/testimonial-5.png",
      alt: "Messenger message from a client: \"thank you po, ang gandaaa i like the preview din, salamat po.\"",
    },
    {
      src: "/images/testimonials/testimonial-6.png",
      alt: "Messenger message from Pauline: \"Thank you po sir. The website looks amazingggg!\"",
    },
  ] as { src: string; alt: string }[],
} as const;

// ---------------------------------------------------------------------------
// Who we build for (replaces the old industry-vertical "Industries"
// section [2026-10-07]: business readiness/stage, not industry type)
// ---------------------------------------------------------------------------

export const WHO_WE_BUILD_FOR = {
  headline: "Built for Businesses That Are Ready to Move Forward.",
  items: [
    {
      title: "Starting a Business",
      copy: "You need a professional online presence without overcomplicating things.",
    },
    {
      title: "Growing Business",
      copy: "Your current website or processes aren't keeping up anymore.",
    },
    {
      title: "Service Business",
      copy: "You need better inquiries, booking, customer management, or scheduling.",
    },
    {
      title: "Selling Online",
      copy: "You want customers to browse, order, and pay online.",
    },
    {
      title: "Businesses With Manual Processes",
      copy: "You're tired of spreadsheets, paperwork, and repetitive work.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const FAQ = {
  headline: "Questions? Let's Clear Them Up.",
  items: [
    {
      q: "What exactly does Altaventures build?",
      a: "Websites, booking and scheduling systems, business management tools, e-commerce, and general business digitalization: whatever your business needs to run better online.",
    },
    {
      q: "How much does a project cost?",
      a: "It depends entirely on what you need: a simple website costs less than a full business system. Tell us about your project and we'll give you a clear, honest answer, no hidden fees, no pressure.",
    },
    {
      q: "How long does a project take?",
      a: "It depends on the scope: a business website typically moves faster than a full management system. We'll give you a realistic timeline once we understand what you need.",
    },
    {
      q: "Do I need to know what I want built before I talk to you?",
      a: "No. Most clients start with a problem, not a spec. Tell us what's not working and we'll help figure out what to build.",
    },
    {
      q: "Can you work with my existing systems or processes?",
      a: "Often, yes. We design around how your business actually operates rather than asking you to change everything to fit our tools.",
    },
    {
      q: "How do I get started?",
      a: "Start a conversation on Messenger, Viber, or WhatsApp. Tell us a little about your business and we'll take it from there.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Final CTA
// ---------------------------------------------------------------------------

export const FINAL_CTA = {
  kicker: "Ready to build your website?",
  headline: "Let's Build Something That Works for Your Business.",
  sub: "Tell us what you're trying to improve, and we'll help you figure out the right digital solution.",
  line: "You don't need to know exactly what you need yet. Just start the conversation.",
  cta: "Talk to Altaventures",
  channelsLine: "Websites · Booking · E-commerce · Business Systems · Custom Solutions",
} as const;

// ---------------------------------------------------------------------------
// About, TODO(about): open item #1, placeholder pending real copy
// ---------------------------------------------------------------------------

export const ABOUT = {
  headline: "About Altaventures",
  body: [
    "Altaventures was born from our founder's experience building his first business and discovering how difficult it was to access affordable digital tools and meaningful support.",
    "The tools that could help were often expensive, complicated, or offered little support for businesses ready to grow. Free options existed, but they rarely went beyond the basics.",
    "That's why we built Altaventures.",
    "We help businesses take advantage of technology, build their digital presence, and develop practical business systems without adding unnecessary overhead or complexity.",
    "We build the engine. You drive the business. Together, we grow.",
  ],
} as const;

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const FOOTER = {
  tagline: BRAND.tagline,
  legalName: BRAND.legalName,
  supportingStatement:
    "Websites, booking systems, business management tools, and digitalization for Philippine businesses.",
  linkGroups: {
    site: [
      { label: "Services", href: "#services" },
      { label: "Work", href: "#work" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "About", href: "#about" },
    ],
  },
  legalLinks: [
    { label: "Privacy Policy", id: "privacy" as const },
    { label: "Terms of Service", id: "terms" as const },
    { label: "Refund Policy", id: "refund" as const },
  ],
} as const;

// ---------------------------------------------------------------------------
// Legal (open item #6, RESOLVED): real Privacy Policy + Terms of Service
// supplied by client. Structured as sections of blocks (paragraph /
// subheading / list) so LegalModal can render real document structure
// instead of flattening everything to plain paragraphs.
// ---------------------------------------------------------------------------

export type LegalBlock =
  | { kind: "p"; text: string }
  | { kind: "sh"; text: string }
  | { kind: "ul"; items: string[] };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

const p = (text: string): LegalBlock => ({ kind: "p", text });
const sh = (text: string): LegalBlock => ({ kind: "sh", text });
const ul = (items: string[]): LegalBlock => ({ kind: "ul", items });

type LegalDocument = {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  intro: LegalBlock[];
  sections: LegalSection[];
};

export const LEGAL: {
  privacy: LegalDocument;
  terms: LegalDocument;
  refund: LegalDocument;
  "fyb-refund": LegalDocument;
  "fyb-terms": LegalDocument;
  "fyb-privacy": LegalDocument;
  "b2b-refund": LegalDocument;
  "b2b-terms": LegalDocument;
  "b2b-privacy": LegalDocument;
} = {
  privacy: {
    title: "Privacy Policy",
    effectiveDate: "July 10, 2026",
    lastUpdated: "July 10, 2026",
    intro: [
      p(
        'Altaventures Business Development Services, operating under the brand name Altaventures ("Altaventures," "we," "us," or "our"), respects your privacy and is committed to protecting the personal information you provide to us.',
      ),
      p(
        "This Privacy Policy explains how we collect, use, disclose, retain, and protect personal information when you visit or interact with the Altaventures website.",
      ),
      p(
        "This Privacy Policy is intended to comply with the applicable requirements of the Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules and regulations. The Data Privacy Act requires personal information processing to observe the principles of transparency, legitimate purpose, and proportionality.",
      ),
      p(
        "By using our website or voluntarily providing your personal information to us, you acknowledge this Privacy Policy.",
      ),
    ],
    sections: [
      {
        heading: "1. Who We Are",
        blocks: [
          p(
            "Personal Information Controller: Altaventures Business Development Services, operating as Altaventures, Philippines.",
          ),
          p("For privacy-related concerns, requests, or questions, you may contact us through:"),
          p("Privacy Contact: altasmeworks@gmail.com"),
          p(
            "You may also contact us through the Messenger, Viber, or WhatsApp channels provided on our website.",
          ),
        ],
      },
      {
        heading: "2. What Personal Information We Collect",
        blocks: [
          p(
            "We only collect personal information that is reasonably necessary for the purposes described in this Privacy Policy.",
          ),
          p("Depending on how you interact with us, we may collect the following:"),
          sh("Information You Voluntarily Provide"),
          p("This may include:"),
          ul([
            "Full name",
            "Business name",
            "Job title or position",
            "Email address",
            "Mobile or telephone number",
            "Business location",
            "Social media profile or business page",
            "Website address",
            "Business information",
            "Industry",
            "Products or services offered",
            "Project requirements",
            "Information about your current digital presence",
            "Information you provide when asking about our services",
            "Other information you voluntarily provide during a business inquiry",
          ]),
          sh("Communication Information"),
          p(
            "If you contact us through Messenger, Viber, WhatsApp, email, or another communication channel, we may process information contained in those communications.",
          ),
          p("This may include:"),
          ul([
            "Your name or account name",
            "Contact details",
            "Messages",
            "Attachments",
            "Business information",
            "Project requirements",
            "Other information you voluntarily provide",
          ]),
          p(
            "Please avoid sending passwords, payment credentials, highly sensitive personal information, or other information that is not necessary for your inquiry through general messaging channels.",
          ),
        ],
      },
      {
        heading: "3. Information Collected Automatically",
        blocks: [
          p(
            "When you visit our website, certain technical information may be collected automatically by our website, hosting provider, analytics services, security tools, or other technologies.",
          ),
          p("Depending on the technologies implemented on the website, this may include:"),
          ul([
            "IP address",
            "Browser type",
            "Operating system",
            "Device type",
            "Approximate location",
            "Pages visited",
            "Date and time of visit",
            "Referring website or platform",
            "Links or buttons clicked",
            "Website interaction data",
            "Device and connection information",
            "Other technical information necessary for website operation, security, analytics, and performance",
          ]),
          p(
            "This information may be collected through cookies, analytics technologies, server logs, pixels, or similar technologies.",
          ),
          p(
            "The exact information collected may vary depending on the website technology and third-party services in use.",
          ),
        ],
      },
      {
        heading: "4. How We Collect Information",
        blocks: [
          p("We may collect personal information when you:"),
          ul([
            "Visit our website",
            "Contact us through Messenger",
            "Contact us through Viber",
            "Contact us through WhatsApp",
            "Contact us through email",
            "Submit information through a website form",
            "Request information about our services",
            "Apply for a complimentary website opportunity",
            "Discuss a potential project with us",
            "Communicate with us regarding an existing project",
            "Voluntarily provide information through another legitimate communication channel",
          ]),
          p(
            "We may also receive limited information from third-party platforms when you interact with Altaventures through those platforms, subject to the platform's own privacy policies and your settings.",
          ),
        ],
      },
      {
        heading: "5. Why We Collect Your Information",
        blocks: [
          p("We may process your personal information for legitimate and specified purposes, including:"),
          sh("Responding to inquiries"),
          p("To respond to questions, messages, project requests, and service inquiries."),
          sh("Understanding your business"),
          p(
            "To understand your business, industry, goals, requirements, and current digital processes so that we can determine whether our services are appropriate.",
          ),
          sh("Evaluating potential projects"),
          p("To assess project requirements, suitability, scope, and feasibility."),
          sh("Providing proposals"),
          p("To prepare recommendations, quotations, proposals, project plans, or other information requested by you."),
          sh("Communicating with you"),
          p("To communicate regarding an inquiry, project, request, or other legitimate business interaction."),
          sh("Providing services"),
          p("If you become a client, we may process relevant information necessary to perform the services agreed upon with you."),
          sh("Improving our website"),
          p("To understand how visitors use our website and improve its content, functionality, usability, and performance."),
          sh("Security"),
          p("To detect, prevent, investigate, and respond to fraud, abuse, unauthorized access, security incidents, and other threats."),
          sh("Legal and regulatory compliance"),
          p("To comply with applicable legal obligations, lawful requests, and regulatory requirements."),
        ],
      },
      {
        heading: "6. Legal Basis for Processing",
        blocks: [
          p(
            "Depending on the circumstances, Altaventures may process personal information based on one or more lawful bases recognized under applicable Philippine data privacy law.",
          ),
          p("These may include:"),
          sh("Consent"),
          p("Where you voluntarily provide consent for a specific processing activity."),
          sh("Contract or steps prior to entering into a contract"),
          p(
            "Where processing is necessary to provide a service, prepare for a potential engagement, respond to your request, or take steps at your request before entering into an agreement.",
          ),
          sh("Legal obligation"),
          p("Where processing is necessary to comply with a legal or regulatory obligation."),
          sh("Legitimate interests"),
          p("Where processing is necessary for legitimate business purposes and does not override your fundamental rights and freedoms."),
          sh("Other lawful bases"),
          p("Where another lawful basis recognized under the Data Privacy Act and its implementing rules applies."),
          p(
            "The Data Privacy Act recognizes several lawful bases for processing personal information, including consent, contractual necessity, legal obligations, and legitimate interests in applicable circumstances.",
          ),
        ],
      },
      {
        heading: "7. Direct Marketing",
        blocks: [
          p("Altaventures may use contact information for legitimate business communications where permitted by applicable law."),
          p("For example, we may send information relating to:"),
          ul([
            "Services you have asked about",
            "Project-related communications",
            "Relevant service updates",
            "Business announcements",
            "Promotional information",
          ]),
          p(
            "Where processing for direct marketing relies on consent, you may withdraw that consent or object to the processing as provided by applicable law.",
          ),
          p(
            "You may contact us using the privacy contact details provided in this Privacy Policy to request that we stop sending direct marketing communications.",
          ),
          p(
            "The National Privacy Commission recognizes the right of data subjects to object to processing for direct marketing in applicable circumstances.",
          ),
        ],
      },
      {
        heading: "8. Cookies and Similar Technologies",
        blocks: [
          p("Our website may use cookies and similar technologies."),
          p("Cookies are small data files stored on your device that may help us:"),
          ul([
            "Keep the website functioning",
            "Remember certain preferences",
            "Understand website traffic",
            "Measure website performance",
            "Improve user experience",
            "Detect security issues",
            "Understand which pages and features are useful",
            "Measure the effectiveness of our marketing",
          ]),
          p(
            "Depending on the services implemented on the website, cookies or similar technologies may be provided by Altaventures or third-party service providers.",
          ),
          p("You may be able to control or disable certain cookies through your browser settings."),
          p("However, disabling certain cookies may affect website functionality."),
          p("Where required by applicable law, we will provide appropriate notice or obtain consent for applicable cookie-based processing."),
        ],
      },
      {
        heading: "9. Analytics",
        blocks: [
          p("We may use analytics services to understand how visitors interact with our website."),
          p("Analytics information may include:"),
          ul([
            "Pages visited",
            "Traffic sources",
            "Device type",
            "Browser information",
            "Approximate geographic information",
            "Session information",
            "Website interactions",
            "Conversion events",
          ]),
          p("Analytics are used to:"),
          ul([
            "Improve the website",
            "Understand visitor behavior",
            "Measure marketing performance",
            "Improve our services",
            "Identify technical issues",
            "Understand which content is useful to visitors",
          ]),
          p("Where third-party analytics services are used, their processing may also be governed by their respective privacy policies and terms."),
        ],
      },
      {
        heading: "10. Marketing and Conversion Tracking",
        blocks: [
          p(
            "We may use marketing and conversion-tracking technologies to understand how visitors arrive at our website and whether they interact with important features.",
          ),
          p("Depending on the tools implemented, these may include technologies provided by:"),
          ul(["Meta", "Google", "Other advertising or analytics providers"]),
          p("These technologies may help us measure actions such as:"),
          ul([
            "Website visits",
            "CTA clicks",
            "Messenger clicks",
            "Viber clicks",
            "WhatsApp clicks",
            "Project page views",
            "Service interactions",
            "Other conversion events",
          ]),
          p("We will implement such technologies in accordance with applicable privacy requirements and the relevant provider's policies."),
        ],
      },
      {
        heading: "11. Third-Party Communication Platforms",
        blocks: [
          p("Our website may allow you to contact Altaventures through:"),
          ul(["Messenger", "Viber", "WhatsApp"]),
          p("These services are operated by third parties."),
          p(
            "When you choose to contact us through one of these platforms, information you provide may be processed by both Altaventures and the relevant platform.",
          ),
          p(
            "Altaventures does not control the privacy practices, security measures, data retention, or processing practices of these third-party platforms.",
          ),
          p("Your use of these platforms is also subject to their respective terms and privacy policies."),
          p("You should review the applicable third-party privacy policies before using those services."),
        ],
      },
      {
        heading: "12. Who May Receive Your Information",
        blocks: [
          p("We do not sell your personal information."),
          p("We may disclose or provide access to personal information to appropriate recipients where necessary for legitimate purposes, including:"),
          sh("Service providers"),
          p("Third-party providers that help us operate our website or business, such as:"),
          ul([
            "Website hosting providers",
            "Cloud storage providers",
            "Analytics providers",
            "Communication providers",
            "Email providers",
            "Security providers",
            "Software providers",
            "Technical service providers",
          ]),
          sh("Professional advisers"),
          p("Where reasonably necessary, information may be disclosed to professional advisers such as legal, accounting, compliance, or similar advisers."),
          sh("Government or regulatory authorities"),
          p("Where disclosure is required or permitted by applicable law, regulation, lawful order, or government authority."),
          sh("Business transactions"),
          p(
            "Where reasonably necessary in connection with a merger, acquisition, restructuring, sale, transfer, or similar business transaction, subject to applicable privacy requirements.",
          ),
          p(
            "Third parties receiving personal information will only receive information reasonably necessary for the relevant purpose, subject to applicable legal requirements and appropriate safeguards.",
          ),
        ],
      },
      {
        heading: "13. International Data Transfers",
        blocks: [
          p("Some third-party service providers used by Altaventures may store or process information outside the Philippines."),
          p(
            "Where applicable, we will take reasonable measures to ensure that personal information is processed with appropriate safeguards and in accordance with applicable privacy laws.",
          ),
          p("The location of data processing may change as our technology providers and systems evolve."),
        ],
      },
      {
        heading: "14. Data Security",
        blocks: [
          p(
            "Altaventures takes reasonable organizational, physical, and technical measures to protect personal information against unauthorized access, disclosure, alteration, loss, misuse, or destruction.",
          ),
          p("Security measures may include:"),
          ul([
            "Access controls",
            "Authentication controls",
            "Secure hosting",
            "Encryption where appropriate",
            "Backups",
            "Security monitoring",
            "Software updates",
            "Limited access to personal information",
            "Appropriate internal procedures",
          ]),
          p("However, no internet-based service or storage system can guarantee absolute security."),
          p("We therefore cannot guarantee that information transmitted through the internet will always be completely secure."),
          p(
            "The Data Privacy Act and its implementing rules require appropriate safeguards while recognizing the need for reasonable and appropriate organizational, physical, and technical measures.",
          ),
        ],
      },
      {
        heading: "15. Data Retention",
        blocks: [
          p(
            "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, unless a longer retention period is required or permitted by law.",
          ),
          p("Retention periods may depend on:"),
          ul([
            "The nature of the information",
            "The purpose for which it was collected",
            "Whether you become a client",
            "Whether there is an ongoing business relationship",
            "Legal or regulatory requirements",
            "Accounting and recordkeeping requirements",
            "Dispute resolution requirements",
            "Security and fraud-prevention requirements",
          ]),
          p(
            "When personal information is no longer reasonably required, we will take reasonable steps to securely delete, destroy, anonymize, or otherwise dispose of it, subject to applicable legal and operational requirements.",
          ),
        ],
      },
      {
        heading: "16. Data Subject Rights",
        blocks: [
          p("Under applicable Philippine data privacy law, you may have rights relating to your personal information."),
          p("These may include:"),
          sh("Right to be informed"),
          p("You have the right to know whether your personal information is being processed and to receive appropriate information about that processing."),
          sh("Right to access"),
          p("You may request access to personal information we process about you, subject to applicable limitations."),
          sh("Right to correction or rectification"),
          p("You may request correction of inaccurate or incomplete personal information."),
          sh("Right to object"),
          p("You may object to certain processing activities where the right applies."),
          sh("Right to erasure or blocking"),
          p("You may request the deletion, destruction, or blocking of personal information where legally applicable."),
          sh("Right to data portability"),
          p("Where applicable, you may have the right to obtain and electronically move certain personal information."),
          sh("Right to file a complaint"),
          p("You may have the right to file a complaint with the National Privacy Commission if you believe your privacy rights have been violated."),
          sh("Right to damages"),
          p("You may have the right to seek compensation where provided by applicable law."),
          p("The National Privacy Commission identifies these among the rights available to data subjects under the Data Privacy Act."),
        ],
      },
      {
        heading: "17. Withdrawing Consent",
        blocks: [
          p("Where processing is based on your consent, you may withdraw your consent at any time, subject to applicable law."),
          p("Withdrawal of consent does not affect the lawfulness of processing that occurred before withdrawal."),
          p("In some circumstances, we may continue processing information where another lawful basis applies, such as contractual necessity or a legal obligation."),
        ],
      },
      {
        heading: "18. How to Exercise Your Rights",
        blocks: [
          p(
            "To request access, correction, deletion, objection, portability, withdrawal of consent, or other privacy-related assistance, contact us using:",
          ),
          p("Privacy Contact: altasmeworks@gmail.com"),
          p("Please provide enough information for us to:"),
          ul(["Identify you", "Understand your request", "Locate the relevant information", "Respond appropriately"]),
          p("We may request reasonable information necessary to verify your identity before processing certain requests."),
          p("This is intended to prevent unauthorized individuals from gaining access to or modifying personal information."),
        ],
      },
      {
        heading: "19. Response to Privacy Requests",
        blocks: [
          p("We will review privacy requests and respond within the period required by applicable law and regulations."),
          p("Certain requests may be subject to lawful limitations or exceptions."),
          p(
            "For example, we may be unable to immediately delete information where retention is necessary to comply with a legal obligation, establish or defend a legal claim, prevent fraud, or fulfill another lawful purpose.",
          ),
          p("Where we cannot fully comply with a request, we will explain the applicable reason where legally permitted."),
        ],
      },
      {
        heading: "20. Children's Privacy",
        blocks: [
          p("Our website is intended primarily for businesses and business decision-makers."),
          p("We do not knowingly seek to collect personal information from children for purposes unrelated to legitimate business activities."),
          p(
            "If you believe a child has provided personal information to us without appropriate authorization, please contact us so that we can review the matter and take appropriate action where required.",
          ),
        ],
      },
      {
        heading: "21. Third-Party Websites",
        blocks: [
          p("Our website may contain links to third-party websites, social media platforms, communication platforms, or other services."),
          p("We are not responsible for the privacy practices, security, content, or policies of those third parties."),
          p("We encourage you to review the privacy policies of third-party services before providing personal information through them."),
        ],
      },
      {
        heading: "22. Portfolio and Client Information",
        blocks: [
          p("Our website may display information about projects developed by Altaventures."),
          p(
            "Where portfolio materials contain information belonging to clients or third parties, Altaventures will handle such information in accordance with applicable agreements and permissions.",
          ),
          p("We do not intentionally publish confidential client information through our portfolio."),
          p("If you believe that information displayed on our website improperly contains personal or confidential information, please contact us immediately."),
        ],
      },
      {
        heading: "23. Business Inquiries and Project Information",
        blocks: [
          p("Information provided to us during a project inquiry may be used to:"),
          ul([
            "Understand the business",
            "Assess requirements",
            "Prepare recommendations",
            "Prepare proposals",
            "Estimate project scope",
            "Determine project suitability",
            "Communicate with the prospective client",
            "Develop or deliver agreed services",
          ]),
          p("Information provided for a potential project does not automatically create a client relationship."),
          p("Specific project information may be subject to additional contractual confidentiality and data-processing arrangements where applicable."),
        ],
      },
      {
        heading: "24. No Sale of Personal Information",
        blocks: [
          p("Altaventures does not sell personal information to third parties."),
          p("We may use third-party service providers to operate our website, communications, analytics, security, and business systems."),
          p("Such providers may process information on our behalf or independently in accordance with their respective services and applicable terms."),
        ],
      },
      {
        heading: "25. Privacy and Security Incidents",
        blocks: [
          p(
            "If we become aware of a personal data breach or security incident affecting personal information, we will assess and respond to the incident in accordance with applicable law and regulatory requirements.",
          ),
          p(
            "Where notification is legally required, we will provide the required notification to affected data subjects and/or the National Privacy Commission within the applicable requirements.",
          ),
          p(
            "The National Privacy Commission has emphasized that unauthorized access, use, disclosure, or dissemination of personal data may result in liability under the Data Privacy Act and other applicable laws.",
          ),
        ],
      },
      {
        heading: "26. Changes to This Privacy Policy",
        blocks: [
          p("We may update this Privacy Policy from time to time to reflect:"),
          ul([
            "Changes to our services",
            "Changes to our website",
            "Changes to technology",
            "Changes to third-party providers",
            "Changes to applicable laws",
            "Changes to our data-processing practices",
            "Other operational requirements",
          ]),
          p('When we make material changes, we will update the "Last Updated" date and provide additional notice where required by applicable law.'),
          p("We encourage you to review this Privacy Policy periodically."),
        ],
      },
      {
        heading: "27. Contact Us",
        blocks: [
          p(
            "If you have questions, concerns, requests, or complaints regarding this Privacy Policy or the way Altaventures processes personal information, please contact us:",
          ),
          p("Altaventures Business Development Services, Philippines."),
          p("Privacy Contact: altasmeworks@gmail.com"),
          p("You may also contact us through the Messenger, Viber, or WhatsApp channels available on our website."),
        ],
      },
      {
        heading: "28. National Privacy Commission",
        blocks: [
          p(
            "If you believe that your data privacy rights have been violated and the matter cannot be resolved directly with Altaventures, you may have the right to lodge a complaint with the National Privacy Commission of the Philippines, subject to applicable procedures and requirements.",
          ),
          p("Official National Privacy Commission information is available through its website."),
        ],
      },
      {
        heading: "29. Effective Date",
        blocks: [
          p(
            "This Privacy Policy applies to personal information processed through the Altaventures website and related website interactions from the effective date onward.",
          ),
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    effectiveDate: "July 10, 2026",
    lastUpdated: "July 10, 2026",
    intro: [
      p(
        'Welcome to the website of Altaventures Business Development Services, operating under the brand name Altaventures ("Altaventures," "we," "us," or "our").',
      ),
      p(
        'These Terms of Service ("Terms") govern your access to and use of the Altaventures website, including its content, project portfolio, service information, contact features, complimentary website offer, and other features made available through the website.',
      ),
      p("By accessing or using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms."),
      p("If you do not agree with these Terms, please do not use the website."),
    ],
    sections: [
      {
        heading: "1. About Altaventures",
        blocks: [
          p("Altaventures Business Development Services provides business development and digital solutions to businesses, including but not limited to:"),
          ul([
            "Business website development",
            "E-commerce solutions",
            "Booking and scheduling systems",
            "Business management systems",
            "Customer relationship management systems",
            "Digital business tools",
            "Customer portals",
            "Digital forms and workflows",
            "Business digitalization",
            "Custom software and digital solutions",
            "Third-party integrations",
            "Other digital solutions based on individual business requirements",
          ]),
          p("The services displayed on this website are provided for general information and do not constitute a binding offer to provide any particular service."),
          p(
            "Specific services, features, pricing, timelines, deliverables, ownership arrangements, and other project terms will be determined separately between Altaventures and the client.",
          ),
        ],
      },
      {
        heading: "2. Use of This Website",
        blocks: [
          p("You may use this website for lawful purposes and in accordance with these Terms."),
          p("You agree not to:"),
          ul([
            "Use the website for any unlawful or fraudulent purpose",
            "Attempt to gain unauthorized access to the website or its systems",
            "Interfere with or disrupt website operations",
            "Introduce malicious code, malware, viruses, or other harmful material",
            "Scrape, copy, reproduce, or systematically extract website content without authorization",
            "Misrepresent your identity or affiliation with another person or organization",
            "Use information obtained from the website to impersonate Altaventures",
            "Attempt to circumvent security or access controls",
            "Use the website in a manner that may damage, disable, overburden, or impair its operation",
            "Use the website or its content in violation of applicable Philippine laws or regulations",
          ]),
          p("We reserve the right to restrict or terminate access to the website where we reasonably believe these Terms have been violated."),
        ],
      },
      {
        heading: "3. Website Content",
        blocks: [
          p("The content published on this website may include:"),
          ul([
            "Text",
            "Images",
            "Graphics",
            "Videos",
            "Project screenshots",
            "Case studies",
            "Service descriptions",
            "Logos",
            "Illustrations",
            "Software interface previews",
            "Other materials",
          ]),
          p("We make reasonable efforts to keep website information accurate and current."),
          p("However, information on the website may change without prior notice."),
          p("We do not guarantee that:"),
          ul([
            "All information is complete",
            "All information is current at all times",
            "All information is error-free",
            "Every feature described will be available for every project",
            "Every service shown will be available at all times",
            "Project examples represent the exact scope or functionality that will be provided to another client",
          ]),
          p("Specific project requirements will always be determined during the project discussion and formal engagement process."),
        ],
      },
      {
        heading: "4. Project Portfolio",
        blocks: [
          p("The website may display projects previously developed by Altaventures, including:"),
          ul(["Setmona", "Altamotors", "Kolekta", "Vocalyze"]),
          p("These projects are presented to demonstrate Altaventures' capabilities and experience."),
          p(
            "Project descriptions, screenshots, features, and other information may represent completed work, current functionality, planned functionality, or future development depending on the project.",
          ),
          p("A portfolio project does not guarantee that:"),
          ul([
            "The same system will be suitable for your business",
            "The same features will be included in your project",
            "The same technology will be used",
            "Your project will have the same functionality",
            "Your project will have the same cost or development timeline",
          ]),
          p("Each project is assessed based on the client's individual requirements."),
        ],
      },
      {
        heading: "5. Complimentary Website Offer",
        blocks: [
          p("Altaventures may periodically offer selected businesses a complimentary website build and launch or similar promotional offer."),
          p("The offer is subject to qualification, availability, project suitability, capacity, and other conditions determined by Altaventures."),
          sh("Important conditions"),
          p("The complimentary offer:"),
          ul([
            "Is not automatically available to every applicant",
            "Does not guarantee acceptance",
            "Does not guarantee a particular design, functionality, technology, or scope",
            "May be subject to reasonable project limitations",
            "May require the client to provide content, images, branding materials, business information, approvals, and other necessary materials",
            "May be subject to a separate project agreement",
            "Does not necessarily include third-party fees, paid software, premium services, domain registration, hosting, payment processing fees, messaging fees, or other external costs unless expressly agreed",
            "May be withdrawn, modified, suspended, or discontinued at any time",
          ]),
          p("Altaventures reserves the right to determine whether a business is suitable for the complimentary website offer."),
        ],
      },
      {
        heading: "6. No Guarantee of Acceptance",
        blocks: [
          p("Submitting an inquiry, contacting Altaventures, or expressing interest in the complimentary website offer does not create a client relationship."),
          p("Altaventures may decline a project or offer at its discretion, including where:"),
          ul([
            "The project is outside our current capabilities",
            "The project is not commercially or operationally suitable",
            "The required scope is substantially beyond the offer",
            "The project cannot reasonably be completed within available capacity",
            "Required information or materials are not provided",
            "The project presents legal, technical, security, ethical, or operational concerns",
            "The project does not align with our current business focus",
          ]),
        ],
      },
      {
        heading: "7. Communication Through Messenger, Viber, and WhatsApp",
        blocks: [
          p(
            "The website may provide links or buttons allowing visitors to contact Altaventures through third-party communication platforms, including Messenger, Viber, and WhatsApp.",
          ),
          p("These platforms are operated by independent third parties."),
          p("Your use of those platforms is subject to their respective terms, privacy policies, security practices, and other applicable conditions."),
          p("Altaventures does not control:"),
          ul([
            "The availability of these platforms",
            "Their functionality",
            "Their security infrastructure",
            "Their privacy practices",
            "Their data retention practices",
            "Their service interruptions",
          ]),
          p("Information voluntarily provided through these platforms may be processed for purposes such as:"),
          ul([
            "Responding to your inquiry",
            "Understanding your business requirements",
            "Evaluating project suitability",
            "Preparing a proposal",
            "Communicating regarding a potential or existing project",
          ]),
          p("For information about how Altaventures processes personal information, please refer to our Privacy Policy."),
        ],
      },
      {
        heading: "8. Personal Information",
        blocks: [
          p("When you contact Altaventures or interact with certain features of the website, you may voluntarily provide personal information such as:"),
          ul([
            "Name",
            "Business name",
            "Contact information",
            "Email address",
            "Social media information",
            "Business information",
            "Project requirements",
            "Other information necessary to respond to your inquiry",
          ]),
          p(
            "Altaventures processes personal information in accordance with applicable Philippine data protection laws, including the Data Privacy Act of 2012 (Republic Act No. 10173) and applicable rules and regulations.",
          ),
          p("Personal information will be processed only for legitimate and specified purposes and in accordance with applicable privacy principles."),
          p("For more information, please refer to the Altaventures Privacy Policy."),
        ],
      },
      {
        heading: "9. Intellectual Property",
        blocks: [
          p("Unless otherwise stated, the website and its contents are owned by or licensed to Altaventures and are protected by applicable intellectual property laws."),
          p("This includes, where applicable:"),
          ul([
            "Website design",
            "Branding",
            "Logos",
            "Text",
            "Graphics",
            "Original illustrations",
            "Images",
            "Website layouts",
            "Original code",
            "Software interfaces",
            "Other original materials",
          ]),
          p("You may view the website and its content for personal or legitimate business evaluation purposes."),
          p(
            "You may not reproduce, modify, distribute, publicly display, sell, license, publish, or commercially exploit Altaventures' proprietary website content without prior written permission.",
          ),
        ],
      },
      {
        heading: "10. Client and Third-Party Materials",
        blocks: [
          p("Portfolio projects may contain materials owned by Altaventures' clients or third parties."),
          p("These may include:"),
          ul(["Client logos", "Brand assets", "Product images", "Business photographs", "Trademarks", "Third-party software interfaces", "Third-party content"]),
          p("The display of these materials on the website does not grant you ownership or permission to use them."),
          p("All third-party rights remain with their respective owners."),
        ],
      },
      {
        heading: "11. Trademarks and Branding",
        blocks: [
          p("Altaventures and related branding, names, logos, designs, and marks may be protected by applicable intellectual property laws."),
          p("You may not use Altaventures' name, logo, branding, or other identifying materials in a manner that:"),
          ul([
            "Suggests endorsement",
            "Suggests sponsorship",
            "Suggests an official partnership",
            "Creates confusion regarding affiliation",
            "Misrepresents your relationship with Altaventures",
          ]),
          p("Any such use requires prior written authorization from Altaventures."),
        ],
      },
      {
        heading: "12. Third-Party Services and Links",
        blocks: [
          p("The website may contain links to or integrations with third-party websites, applications, platforms, or services."),
          p("These may include, depending on implementation:"),
          ul(["Messenger", "Viber", "WhatsApp", "Facebook", "Instagram", "Google services", "Analytics services", "Other third-party platforms"]),
          p("These third-party services are not controlled by Altaventures."),
          p("We are not responsible for:"),
          ul(["Their availability", "Their content", "Their security", "Their privacy practices", "Their policies", "Their terms", "Their performance", "Their actions or omissions"]),
          p("Your use of third-party services is subject to the terms and policies of the applicable third-party provider."),
        ],
      },
      {
        heading: "13. Website Availability",
        blocks: [
          p("We aim to keep the website available and operational."),
          p("However, we do not guarantee uninterrupted or error-free access."),
          p("The website may become temporarily unavailable due to:"),
          ul([
            "Maintenance",
            "Updates",
            "Hosting issues",
            "Network problems",
            "Security incidents",
            "Technical failures",
            "Third-party service interruptions",
            "Circumstances beyond our reasonable control",
          ]),
          p("We may modify, suspend, or discontinue any portion of the website at any time."),
        ],
      },
      {
        heading: "14. Security",
        blocks: [
          p("We take reasonable measures to maintain the security and integrity of the website."),
          p("However, no internet-based system can be guaranteed to be completely secure."),
          p("You acknowledge that:"),
          ul([
            "Internet transmission involves inherent risks",
            "Third-party platforms may experience security incidents",
            "No website can guarantee absolute protection from unauthorized access",
            "You should exercise reasonable care when transmitting sensitive information online",
          ]),
          p(
            "You should not submit passwords, payment card information, highly sensitive personal information, or other confidential information through a general website inquiry unless specifically requested through an appropriate secure process.",
          ),
        ],
      },
      {
        heading: "15. Business Information and General Information",
        blocks: [
          p("Information provided through this website is intended for general business and informational purposes."),
          p("Altaventures does not provide:"),
          ul([
            "Legal advice",
            "Tax advice",
            "Accounting advice",
            "Financial advice",
            "Investment advice",
            "Regulatory advice",
            "Professional advice outside the scope of the services expressly agreed with a client",
          ]),
          p("You should obtain appropriate professional advice where necessary."),
        ],
      },
      {
        heading: "16. No Guarantee of Business Results",
        blocks: [
          p("Altaventures may design websites and digital systems intended to improve business visibility, customer experience, operations, or lead generation."),
          p("However, we do not guarantee:"),
          ul([
            "A specific number of customers",
            "A specific number of leads",
            "A specific sales volume",
            "Search engine rankings",
            "Advertising performance",
            "Conversion rates",
            "Revenue increases",
            "Profit increases",
            "Business growth",
            "Specific return on investment",
          ]),
          p(
            "Business results depend on many factors outside Altaventures' control, including market conditions, pricing, competition, advertising, business operations, customer behavior, and the client's own execution.",
          ),
        ],
      },
      {
        heading: "17. Website Services Are Subject to Separate Agreements",
        blocks: [
          p("Information on this website does not replace a formal project agreement."),
          p(
            "If you engage Altaventures for a website, software system, digital solution, or other paid or complimentary project, the specific scope and commercial terms will be established through a separate agreement, proposal, statement of work, or other written arrangement.",
          ),
          p("The applicable project agreement will govern matters such as:"),
          ul([
            "Scope",
            "Deliverables",
            "Timelines",
            "Client responsibilities",
            "Payment",
            "Revisions",
            "Ownership",
            "Licensing",
            "Third-party costs",
            "Hosting",
            "Maintenance",
            "Support",
            "Termination",
            "Other project-specific terms",
          ]),
          p(
            "Where there is a conflict between these website Terms and a specific written project agreement, the project agreement will govern the specific project relationship to the extent of the conflict.",
          ),
        ],
      },
      {
        heading: "18. No Automatic Client Relationship",
        blocks: [
          p(
            "Using this website, submitting an inquiry, communicating through Messenger, Viber, WhatsApp, or another contact method does not automatically establish a contractual client relationship.",
          ),
          p("A client relationship exists only when the parties have agreed to the applicable project or service terms."),
        ],
      },
      {
        heading: "19. User-Submitted Information",
        blocks: [
          p("When you voluntarily submit information to Altaventures, you represent that:"),
          ul([
            "The information you provide is accurate to the best of your knowledge",
            "You have the authority to provide information submitted on behalf of a business or organization",
            "Your submission does not knowingly violate another person's rights",
            "Your submission does not contain unlawful or malicious material",
          ]),
          p("You remain responsible for the information and materials you provide."),
        ],
      },
      {
        heading: "20. Confidential Information",
        blocks: [
          p(
            "Do not submit confidential trade secrets, proprietary business information, credentials, passwords, financial information, or other sensitive information through general website forms or public communication channels unless Altaventures specifically requests such information through an appropriate process.",
          ),
          p(
            "A general inquiry or website interaction does not automatically create a confidentiality obligation concerning information voluntarily disclosed through an unsecured or inappropriate channel.",
          ),
          p("Confidentiality obligations for an actual project will be governed by the applicable project agreement or separate confidentiality agreement, where applicable."),
        ],
      },
      {
        heading: "21. User Feedback and Communication",
        blocks: [
          p(
            "If you voluntarily provide suggestions, feedback, ideas, or recommendations regarding the website or Altaventures' services, Altaventures may use such feedback to improve its services and website, unless otherwise agreed.",
          ),
          p("This does not transfer ownership of your unrelated intellectual property to Altaventures."),
        ],
      },
      {
        heading: "22. Limitation of Liability",
        blocks: [
          p(
            "To the fullest extent permitted by applicable law, Altaventures shall not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages arising from or relating to your use of the website.",
          ),
          p("This may include, where legally permitted:"),
          ul([
            "Loss of profits",
            "Loss of business opportunities",
            "Loss of data",
            "Business interruption",
            "Loss of goodwill",
            "Loss arising from third-party platforms",
            "Loss resulting from website downtime",
            "Loss resulting from reliance on general website information",
          ]),
          p("Nothing in these Terms is intended to exclude or limit liability that cannot legally be excluded or limited under applicable Philippine law."),
        ],
      },
      {
        heading: "23. Indemnification",
        blocks: [
          p(
            "To the extent permitted by applicable law, you agree to indemnify and hold harmless Altaventures, its owners, personnel, contractors, and representatives from claims, liabilities, damages, losses, and reasonable expenses arising from:",
          ),
          ul([
            "Your unlawful use of the website",
            "Your violation of these Terms",
            "Your violation of another person's rights",
            "Your unauthorized use of website content",
            "Your misuse of third-party services accessed through the website",
            "Information or materials you knowingly submit unlawfully",
          ]),
          p("This provision does not require you to indemnify Altaventures for liabilities caused by Altaventures' own unlawful conduct."),
        ],
      },
      {
        heading: "24. Changes to the Website",
        blocks: [
          p("Altaventures may modify, update, replace, or remove website content, features, services, portfolio projects, offers, or other materials at any time."),
          p("We may also introduce new features or discontinue existing features."),
          p("Changes may be made without prior notice where reasonably necessary."),
        ],
      },
      {
        heading: "25. Changes to These Terms",
        blocks: [
          p("Altaventures may update these Terms from time to time."),
          p('When changes are made, the updated version will be posted on this page with a revised "Last Updated" date.'),
          p("Your continued use of the website after the updated Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by applicable law."),
          p("If a material change requires additional notice or consent under applicable law, Altaventures will provide such notice or obtain such consent as required."),
        ],
      },
      {
        heading: "26. Severability",
        blocks: [
          p(
            "If any provision of these Terms is found to be invalid, unlawful, or unenforceable, that provision shall be interpreted or modified to the minimum extent necessary to make it enforceable, where legally permitted.",
          ),
          p("The remaining provisions shall continue in full force and effect."),
        ],
      },
      {
        heading: "27. Waiver",
        blocks: [
          p("Failure by Altaventures to enforce any provision of these Terms does not constitute a waiver of its right to enforce that provision in the future."),
        ],
      },
      {
        heading: "28. Governing Law",
        blocks: [
          p("These Terms shall be governed by and interpreted in accordance with the laws of the Republic of the Philippines, without prejudice to applicable mandatory legal protections."),
          p(
            "Any dispute arising from or relating to these Terms shall be subject to the jurisdiction of the appropriate courts of the Philippines, subject to applicable law and rules on jurisdiction and venue.",
          ),
        ],
      },
      {
        heading: "29. Entire Agreement",
        blocks: [
          p(
            "These Terms, together with the Altaventures Privacy Policy and any applicable project-specific agreement, constitute the applicable terms governing your use of the website and your relationship with Altaventures in connection with website interactions.",
          ),
          p("For actual client projects, the applicable project agreement will contain the specific commercial and project terms."),
        ],
      },
      {
        heading: "30. Contact",
        blocks: [
          p("If you have questions regarding these Terms or would like to discuss a project with Altaventures, you may contact us through the communication channels made available on our website."),
          p("Altaventures Business Development Services, Philippines."),
          p("Messenger, Viber, and WhatsApp are available through the website."),
        ],
      },
      {
        heading: "31. Acceptance",
        blocks: [
          p("By accessing or using the Altaventures website, you acknowledge that you have read and understood these Terms of Service and agree to comply with them."),
        ],
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    effectiveDate: "September 2, 2026",
    lastUpdated: "September 2, 2026",
    intro: [
      p(
        'This Refund Policy explains how refunds apply to services offered by Altaventures Business Development Services, operating under the brand name Altaventures ("Altaventures," "we," "us," or "our").',
      ),
      p(
        "This policy should be read together with our Terms of Service, which governs your use of this website and any engagement with Altaventures.",
      ),
    ],
    sections: [
      {
        heading: "1. Complimentary Website Offer",
        blocks: [
          p(
            "Where Altaventures builds a website under a complimentary (free) website offer, no development fee is charged for that build. Because no development fee is collected, there is nothing to refund for the development work itself.",
          ),
          p(
            "Domain registration, where applicable, is purchased directly through a third-party domain registrar and is paid to that registrar, not to Altaventures. Domain registration fees are set and collected by the registrar and are generally non-refundable once purchased, in accordance with the registrar's own policies.",
          ),
          p(
            "Any additional third-party costs (such as hosting upgrades, paid software, premium services, or payment processing fees) that fall outside the complimentary offer and are separately agreed with the client are subject to the refund terms of the applicable third-party provider.",
          ),
        ],
      },
      {
        heading: "2. Paid Projects and Custom Engagements",
        blocks: [
          p(
            "For paid website builds, business systems, or other custom digital solutions, refund terms (if any) are set out in the specific project agreement, proposal, or statement of work signed with the client for that engagement, and are not set by this website.",
          ),
          p(
            "Where a paid engagement includes a deposit, milestone payment, or retainer, whether and how much of that amount is refundable depends on the stage of work completed and the terms agreed for that specific project.",
          ),
          p(
            "If you have questions about the refund terms that apply to your specific project, please refer to your project agreement or contact us directly.",
          ),
        ],
      },
      {
        heading: "3. How to Request a Refund",
        blocks: [
          p(
            "If you believe you are entitled to a refund under the terms of your specific project agreement, please contact us through Messenger, Viber, or WhatsApp, or through the contact details in your agreement, and include your business name and project details.",
          ),
          p("We will review your request against the terms of the applicable agreement and respond within a reasonable time."),
        ],
      },
      {
        heading: "4. Changes to This Policy",
        blocks: [
          p(
            "We may update this Refund Policy from time to time. Updates will be reflected on this page with a revised \"Last updated\" date.",
          ),
        ],
      },
      {
        heading: "5. Contact Us",
        blocks: [
          p("For questions about this Refund Policy, you may contact Altaventures through Messenger, Viber, or WhatsApp."),
        ],
      },
    ],
  },
  "fyb-refund": {
    title: "Refund Policy (₱799 Website Offer)",
    effectiveDate: "September 3, 2026",
    lastUpdated: "November 20, 2026",
    intro: [
      p(
        "This Refund Policy applies specifically to the ₱799 one-time professional website offer at www.altasme.com/foryourbusiness (\"the ₱799 offer\"), provided by Altaventures Business Development Services, operating under the brand name Altaventures (\"Altaventures,\" \"we,\" \"us,\" or \"our\"). It should be read together with the Terms of Sale for the ₱799 offer.",
      ),
      p(
        "This policy is separate from, and does not change, the general Refund Policy that applies to Altaventures' other services.",
      ),
    ],
    sections: [
      {
        heading: "1. Before Work Begins",
        blocks: [
          p(
            "You may request a full refund of the ₱799 at any time before your discovery call takes place and before any build work has started. Email altasmeworks@gmail.com to request it.",
          ),
        ],
      },
      {
        heading: "2. After the Discovery Call or Once Build Work Has Begun",
        blocks: [
          p(
            "The ₱799 becomes non-refundable, because the consultation and build effort have already been rendered.",
          ),
        ],
      },
      {
        heading: "3. If Your Project Needs More Than the ₱799 Offer",
        blocks: [
          p(
            "If, during the discovery call, we determine your requirements go beyond a professional informational website (for example complex e-commerce, custom applications, advanced systems, or complex integrations), we will either (a) credit the full ₱799 toward the higher plan we recommend, or (b) proceed to build a professional informational website within the ₱799 scope. You receive value in either case. A cash refund is not owed simply because your needs exceed what the ₱799 offer covers.",
          ),
        ],
      },
      {
        heading: "4. Satisfaction",
        blocks: [
          p(
            "Our guarantee is that we will make the website meet the requirements we agreed on. If the delivered website does not match the agreed scope, we will revise it to meet that scope within the revision rounds in the Terms of Sale. This is a make-it-right guarantee, not a money-back-if-you-change-your-mind guarantee, and it is not a guarantee of any business result, traffic, ranking, or sales.",
          ),
        ],
      },
      {
        heading: "5. Change of Mind",
        blocks: [p("No refunds are given for change of mind after work has begun.")],
      },
      {
        heading: "6. Client Responsiveness",
        blocks: [
          p(
            "The build timeline starts only when we receive the required information and materials. If you do not provide the required materials, or you are unresponsive, for 30 days, we may close the project as fulfilled, and the ₱799 is non-refundable.",
          ),
        ],
      },
      {
        heading: "7. Chargebacks",
        blocks: [
          p(
            "Initiating a chargeback or payment dispute for a service that has been rendered is a breach of these terms. We may suspend or remove the website and pursue recovery of amounts owed and related costs.",
          ),
        ],
      },
      {
        heading: "8. How to Request a Refund",
        blocks: [
          p(
            "Email altasmeworks@gmail.com with your business name and project details. We will review your request against this policy and respond within a reasonable time.",
          ),
        ],
      },
    ],
  },
  "fyb-terms": {
    title: "Terms of Sale (₱799 Website Offer)",
    effectiveDate: "September 3, 2026",
    lastUpdated: "November 20, 2026",
    intro: [
      p(
        "These Terms of Sale govern the ₱799 one-time professional website offer at www.altasme.com/foryourbusiness, provided by Altaventures Business Development Services, operating under the brand name Altaventures (\"Altaventures,\" \"we,\" \"us,\" or \"our\"). By purchasing the ₱799 offer, you (\"you,\" \"the client\") agree to these Terms of Sale, together with the Refund Policy (₱799 Website Offer) and the Privacy Notice for the ₱799 offer.",
      ),
    ],
    sections: [
      {
        heading: "1. What the ₱799 Offer Includes",
        blocks: [
          p(
            "A professional, mobile-friendly informational website designed around your business: business information, services or products, an about section, contact details, a clear contact or inquiry call to action, hosting on an Altaventures subdomain, and SSL/HTTPS. Creation is fully done for you.",
          ),
        ],
      },
      {
        heading: "2. What It Does Not Include",
        blocks: [
          p(
            "Complex e-commerce, custom web applications, advanced business systems, complex integrations, and unlimited custom changes. If you need these, we will recommend and separately quote the appropriate solution.",
          ),
        ],
      },
      {
        heading: "3. Your Content and Materials",
        blocks: [
          p(
            "You are responsible for providing accurate, lawful business information and materials. You represent and warrant that you own or are licensed to use everything you submit (text, images, logos, media) and that it does not infringe any third party's rights or any law. You agree to indemnify and hold Altaventures harmless from any claim, loss, or cost arising from the content or materials you provide.",
          ),
        ],
      },
      {
        heading: "4. Timeline",
        blocks: [
          p(
            "Typical completion is 4 to 7 days after we receive the required information and materials. The timeline does not begin until those are received, and any delay on your side extends it accordingly.",
          ),
        ],
      },
      {
        heading: "5. Revisions",
        blocks: [
          p(
            "The offer includes up to 2 rounds of reasonable revisions within the agreed scope. Additional revisions or any out-of-scope change may be quoted separately.",
          ),
        ],
      },
      {
        heading: "6. Hosting and Subdomain",
        blocks: [
          p(
            "Your website is hosted on an Altaventures subdomain (for example yourbusiness.altasme.com). Subdomain hosting is included at no additional cost for as long as Altaventures continues to operate the hosting service, subject to acceptable use. Hosting may end or be suspended only if Altaventures ceases operations or discontinues the service, or if the website is used for unlawful, fraudulent, infringing, abusive, or resource-abusive purposes. Your website remains on the Altaventures subdomain; moving it to your own custom domain is a separate, optional paid service.",
          ),
        ],
      },
      {
        heading: "7. Intellectual Property",
        blocks: [
          p(
            "On full payment, you own the rights to the business content displayed on your website. Altaventures retains ownership of the underlying code, templates, frameworks, and design system, and grants you a license to use the delivered website. We may display the completed website and identify you as a client for portfolio and marketing purposes unless you opt out in writing.",
          ),
        ],
      },
      {
        heading: "8. Availability",
        blocks: [
          p("Monthly build capacity is limited. We may queue or decline projects, including projects that fall outside the offer."),
        ],
      },
      {
        heading: "9. No Outcome Guarantee",
        blocks: [
          p(
            "A website is not a guarantee of customers, traffic, rankings, or sales. We do not warrant any specific business result.",
          ),
        ],
      },
      {
        heading: "10. Limitation of Liability",
        blocks: [
          p(
            "To the maximum extent permitted by law, Altaventures is not liable for indirect, incidental, special, or consequential damages, lost profits, or lost business. Our total aggregate liability for any claim relating to this offer is limited to the amount you paid (₱799).",
          ),
        ],
      },
      {
        heading: "11. Acceptable Use and Takedown",
        blocks: [
          p("We may suspend or remove any website used for unlawful, fraudulent, infringing, or abusive purposes."),
        ],
      },
      {
        heading: "12. Changes to These Terms",
        blocks: [p("We may update these terms; the version in effect at the time of your purchase governs that purchase.")],
      },
      {
        heading: "13. Governing Law",
        blocks: [
          p(
            "These terms are governed by the laws of the Republic of the Philippines. Venue for any dispute is subject to the jurisdiction of the appropriate courts of the Philippines.",
          ),
        ],
      },
      {
        heading: "14. Severability and Entire Agreement",
        blocks: [
          p(
            "If any provision is held unenforceable, the rest remains in effect. These terms, together with the Refund Policy (₱799 Website Offer) and the Privacy Notice, are the entire agreement for the ₱799 offer.",
          ),
        ],
      },
      {
        heading: "15. Contact",
        blocks: [p("Questions about these Terms of Sale can be sent to altasmeworks@gmail.com.")],
      },
    ],
  },
  "fyb-privacy": {
    title: "Privacy Notice (₱799 Website Offer)",
    effectiveDate: "September 3, 2026",
    lastUpdated: "November 20, 2026",
    intro: [
      p(
        "This Privacy Notice explains how Altaventures Business Development Services, operating under the brand name Altaventures, collects and processes personal data in connection with the ₱799 website offer at www.altasme.com/foryourbusiness, in accordance with the Data Privacy Act of 2012 (Republic Act 10173).",
      ),
    ],
    sections: [
      {
        heading: "Who We Are",
        blocks: [p("Altaventures Business Development Services, Philippines.")],
      },
      {
        heading: "What We Collect",
        blocks: [
          p(
            "The personal data you provide: full name, business name, email address, mobile number, and the business information and materials you submit for your website.",
          ),
        ],
      },
      {
        heading: "Why We Collect It",
        blocks: [
          p(
            "To process your payment, create and manage your account, deliver the website service, schedule and conduct your discovery call, communicate with you about your project, and offer related services. Our lawful bases are your consent and the performance of our contract with you.",
          ),
        ],
      },
      {
        heading: "Who We Share It With",
        blocks: [
          p(
            "Trusted service providers acting on our behalf: our payment processor, our email provider, our scheduling tool, and our hosting infrastructure. We do not sell your personal data.",
          ),
        ],
      },
      {
        heading: "Storage, Security, and Retention",
        blocks: [
          p(
            "We store your data with reasonable organizational, physical, and technical safeguards. We keep it only as long as necessary to deliver the service and to meet legal, tax, and accounting requirements, after which we dispose of it securely.",
          ),
        ],
      },
      {
        heading: "Your Rights",
        blocks: [
          p(
            "Under the Data Privacy Act you have the right to be informed, to access, to correct, to object, to erasure or blocking, to data portability, to withdraw consent, and to lodge a complaint with the National Privacy Commission. To exercise these, contact altasmeworks@gmail.com.",
          ),
        ],
      },
      {
        heading: "Consent",
        blocks: [
          p(
            "By proceeding with the ₱799 offer, you confirm you have read this notice and consent to Altaventures collecting and processing your personal data for the purposes described.",
          ),
        ],
      },
    ],
  },
  "b2b-refund": {
    title: "Refund Policy (₱4,999 Business Website Package)",
    effectiveDate: "September 19, 2026",
    lastUpdated: "September 19, 2026",
    intro: [
      p(
        "This Refund Policy applies specifically to the ₱4,999 complete business website package at www.altasme.com/b2b (\"the package\"), provided by Altaventures Business Development Services, operating under the brand name Altaventures (\"Altaventures,\" \"we,\" \"us,\" or \"our\"). The ₱4,999 is paid in two installments, a ₱2,499 deposit and a ₱2,500 balance, described further in the Terms of Sale for the package, which this policy should be read together with.",
      ),
      p(
        "This policy is separate from, and does not change, the general Refund Policy that applies to Altaventures' other services, or the Refund Policy for the ₱799 website offer.",
      ),
    ],
    sections: [
      {
        heading: "1. Before Work Begins",
        blocks: [
          p(
            "You may request a full refund of your ₱2,499 deposit at any time before your discovery call takes place and before any build, domain registration, or hosting setup work has started. Email altasmeworks@gmail.com to request it.",
          ),
        ],
      },
      {
        heading: "2. After the Discovery Call or Once Work Has Begun",
        blocks: [
          p(
            "The ₱2,499 deposit becomes non-refundable, because the consultation, build effort, domain registration, and hosting/security setup have already been rendered or initiated.",
          ),
        ],
      },
      {
        heading: "3. The Balance Payment",
        blocks: [
          p(
            "The remaining ₱2,500 balance is due once your website is complete and ready to launch; we do not hand over, launch, or transfer the finished website until the balance is paid. If, after the website has been built to the agreed scope, you decide not to proceed at that stage, the ₱2,499 deposit remains non-refundable under Section 2, and the balance covers the completed build work.",
          ),
        ],
      },
      {
        heading: "4. If Your Project Needs More Than This Package",
        blocks: [
          p(
            "If, during the discovery call, we determine your requirements go beyond a professional business website (for example complex e-commerce, custom applications, advanced business systems, or complex integrations), we will either (a) credit any amount you've already paid toward the higher plan we recommend, or (b) proceed to build a professional business website within this package's scope. You receive value in either case. A cash refund is not owed simply because your needs exceed what this package covers.",
          ),
        ],
      },
      {
        heading: "5. Satisfaction",
        blocks: [
          p(
            "Our guarantee is that we will make the website meet the requirements we agreed on. If the delivered website does not match the agreed scope, we will revise it to meet that scope within the revision rounds in the Terms of Sale. This is a make-it-right guarantee, not a money-back-if-you-change-your-mind guarantee, and it is not a guarantee of any business result, traffic, ranking, or sales.",
          ),
        ],
      },
      {
        heading: "6. Change of Mind",
        blocks: [p("No refunds are given for change of mind after work has begun.")],
      },
      {
        heading: "7. Client Responsiveness",
        blocks: [
          p(
            "The build timeline starts only when we receive the required information and materials. If you do not provide the required materials, or you are unresponsive, for 30 days, we may close the project as fulfilled, and your ₱2,499 deposit is non-refundable.",
          ),
        ],
      },
      {
        heading: "8. Annual Renewal and Cancellation",
        blocks: [
          p(
            "Your first year of domain registration, hosting, security, maintenance, and support is covered by your ₱4,999 payment (the ₱2,499 deposit plus the ₱2,500 balance). Starting Year 2, continuing these services requires a ₱2,499/year renewal, described further in the Terms of Sale. Renewal is optional. If you choose not to renew, we will let the corresponding services lapse and your website may go offline; we do not provide refunds for a partial year, and the first-year deposit, balance, and any renewal payment already made are non-refundable once the corresponding service period has begun.",
          ),
        ],
      },
      {
        heading: "9. Chargebacks",
        blocks: [
          p(
            "Initiating a chargeback or payment dispute for a service that has been rendered is a breach of these terms. We may suspend or remove the website and pursue recovery of amounts owed and related costs.",
          ),
        ],
      },
      {
        heading: "10. How to Request a Refund",
        blocks: [
          p(
            "Email altasmeworks@gmail.com with your business name and project details. We will review your request against this policy and respond within a reasonable time.",
          ),
        ],
      },
    ],
  },
  "b2b-terms": {
    title: "Terms of Sale (₱4,999 Business Website Package)",
    effectiveDate: "September 19, 2026",
    lastUpdated: "September 19, 2026",
    intro: [
      p(
        "These Terms of Sale govern the ₱4,999 complete business website package at www.altasme.com/b2b, provided by Altaventures Business Development Services, operating under the brand name Altaventures (\"Altaventures,\" \"we,\" \"us,\" or \"our\"). By purchasing the package, you (\"you,\" \"the client\") agree to these Terms of Sale, together with the Refund Policy (₱4,999 Business Website Package) and the Privacy Notice for the package.",
      ),
    ],
    sections: [
      {
        heading: "1. What the ₱4,999 Package Includes",
        blocks: [
          p(
            "A professional, mobile-friendly, multi-page business website designed around your business; a custom domain name registered on your behalf; hosting; SSL/HTTPS security; ongoing maintenance; and priority tech support. Domain registration, hosting, security, maintenance, and support are included free for your first year, per Section 8 below. Creation is fully done for you.",
          ),
        ],
      },
      {
        heading: "2. Payment: Deposit and Balance",
        blocks: [
          p(
            "The ₱4,999 is paid in two installments: a ₱2,499 deposit at checkout, to begin your project, and a ₱2,500 balance due once your website is complete and ready to launch. We will invoice the balance separately; your website is handed over and made fully live only after the balance is paid.",
          ),
        ],
      },
      {
        heading: "3. What It Does Not Include",
        blocks: [
          p(
            "Complex e-commerce, custom web applications, advanced business systems, complex integrations, and unlimited custom changes. If you need these, we will recommend and separately quote the appropriate solution.",
          ),
        ],
      },
      {
        heading: "4. Your Content and Materials",
        blocks: [
          p(
            "You are responsible for providing accurate, lawful business information and materials. You represent and warrant that you own or are licensed to use everything you submit (text, images, logos, media) and that it does not infringe any third party's rights or any law. You agree to indemnify and hold Altaventures harmless from any claim, loss, or cost arising from the content or materials you provide.",
          ),
        ],
      },
      {
        heading: "5. Timeline",
        blocks: [
          p(
            "Typical completion is 4 to 7 days after we receive the required information and materials. The timeline does not begin until those are received, and any delay on your side extends it accordingly.",
          ),
        ],
      },
      {
        heading: "6. Revisions",
        blocks: [
          p(
            "The package includes up to 2 rounds of reasonable revisions within the agreed scope at launch, plus routine updates covered by ongoing maintenance after launch. Additional revisions or any out-of-scope change may be quoted separately.",
          ),
        ],
      },
      {
        heading: "7. Domain Registration",
        blocks: [
          p(
            "We register a domain name for your business as part of this package, using the business and contact details you provide. Where the registrar's process allows it, the domain is registered with you or your business as the registrant of record; we manage the registration and renewal on your behalf as part of the domain, hosting, security, maintenance, and support bundle described in Section 8. Domain name availability is not guaranteed; if your first choice is unavailable, we will work with you to select an alternative.",
          ),
        ],
      },
      {
        heading: "8. Domain, Hosting, Security, Maintenance & Support",
        blocks: [
          p(
            "Domain registration, hosting, SSL/security, ongoing maintenance, and priority tech support are included at no additional cost for your first year from the date your website launches. Starting Year 2, continuing these services requires a ₱2,499/year renewal fee. We will contact you before your renewal date. Renewal is optional and there is no long-term contract; if you do not renew, we will let the corresponding services lapse, which may result in your website going offline and, in the case of an unrenewed domain, the domain registration eventually expiring in accordance with the registrar's standard policies. Moving your website or domain to a different provider is a separate, optional arrangement you may request at any time.",
          ),
        ],
      },
      {
        heading: "9. Intellectual Property",
        blocks: [
          p(
            "On full payment (deposit and balance), you own the rights to the business content displayed on your website. Altaventures retains ownership of the underlying code, templates, frameworks, and design system, and grants you a license to use the delivered website. We may display the completed website and identify you as a client for portfolio and marketing purposes unless you opt out in writing.",
          ),
        ],
      },
      {
        heading: "10. Availability",
        blocks: [
          p("Monthly build capacity is limited. We may queue or decline projects, including projects that fall outside the package."),
        ],
      },
      {
        heading: "11. No Outcome Guarantee",
        blocks: [
          p(
            "A website is not a guarantee of customers, traffic, rankings, or sales. We do not warrant any specific business result.",
          ),
        ],
      },
      {
        heading: "12. Limitation of Liability",
        blocks: [
          p(
            "To the maximum extent permitted by law, Altaventures is not liable for indirect, incidental, special, or consequential damages, lost profits, or lost business. Our total aggregate liability for any claim relating to this package is limited to the total amount you have actually paid for the service period in which the claim arose (up to ₱4,999 for your first year, the sum of your deposit and balance, or up to ₱2,499 for the renewal year in question).",
          ),
        ],
      },
      {
        heading: "13. Acceptable Use and Takedown",
        blocks: [
          p("We may suspend or remove any website used for unlawful, fraudulent, infringing, or abusive purposes."),
        ],
      },
      {
        heading: "14. Changes to These Terms",
        blocks: [p("We may update these terms; the version in effect at the time of your purchase governs that purchase.")],
      },
      {
        heading: "15. Governing Law",
        blocks: [
          p(
            "These terms are governed by the laws of the Republic of the Philippines. Venue for any dispute is subject to the jurisdiction of the appropriate courts of the Philippines.",
          ),
        ],
      },
      {
        heading: "16. Severability and Entire Agreement",
        blocks: [
          p(
            "If any provision is held unenforceable, the rest remains in effect. These terms, together with the Refund Policy (₱4,999 Business Website Package) and the Privacy Notice, are the entire agreement for this package.",
          ),
        ],
      },
      {
        heading: "17. Contact",
        blocks: [p("Questions about these Terms of Sale can be sent to altasmeworks@gmail.com.")],
      },
    ],
  },
  "b2b-privacy": {
    title: "Privacy Notice (₱4,999 Business Website Package)",
    effectiveDate: "September 19, 2026",
    lastUpdated: "September 19, 2026",
    intro: [
      p(
        "This Privacy Notice explains how Altaventures Business Development Services, operating under the brand name Altaventures, collects and processes personal data in connection with the ₱4,999 business website package at www.altasme.com/b2b, in accordance with the Data Privacy Act of 2012 (Republic Act 10173).",
      ),
    ],
    sections: [
      {
        heading: "Who We Are",
        blocks: [p("Altaventures Business Development Services, Philippines.")],
      },
      {
        heading: "What We Collect",
        blocks: [
          p(
            "The personal data you provide: full name, business name, email address, mobile number, domain preference, and the business information and materials you submit for your website.",
          ),
        ],
      },
      {
        heading: "Why We Collect It",
        blocks: [
          p(
            "To process your deposit, balance, and any annual renewal payment, create and manage your account, register and renew your domain, deliver the website, hosting, security, maintenance, and support services, communicate with you about your project, and offer related services. Our lawful bases are your consent and the performance of our contract with you.",
          ),
        ],
      },
      {
        heading: "Who We Share It With",
        blocks: [
          p(
            "Trusted service providers acting on our behalf: our payment processor, our domain registrar, our email provider, and our hosting infrastructure. We do not sell your personal data.",
          ),
        ],
      },
      {
        heading: "Storage, Security, and Retention",
        blocks: [
          p(
            "We store your data with reasonable organizational, physical, and technical safeguards. We keep it only as long as necessary to deliver the service, including the ongoing annual renewal relationship, and to meet legal, tax, and accounting requirements, after which we dispose of it securely.",
          ),
        ],
      },
      {
        heading: "Your Rights",
        blocks: [
          p(
            "Under the Data Privacy Act you have the right to be informed, to access, to correct, to object, to erasure or blocking, to data portability, to withdraw consent, and to lodge a complaint with the National Privacy Commission. To exercise these, contact altasmeworks@gmail.com.",
          ),
        ],
      },
      {
        heading: "Consent",
        blocks: [
          p(
            "By proceeding with the package, you confirm you have read this notice and consent to Altaventures collecting and processing your personal data for the purposes described.",
          ),
        ],
      },
    ],
  },
} as const;
