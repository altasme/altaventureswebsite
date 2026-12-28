import { Globe, CalendarCheck, LayoutDashboard, ShoppingCart, Workflow } from "lucide-react";
import { SERVICES } from "../../content/site";
import { track } from "../../lib/analytics";
import Section from "../ui/Section";
import Reveal from "../offer/Reveal";
import DecorativeShapes from "../fyb/DecorativeShapes";

const ICONS = [Globe, CalendarCheck, LayoutDashboard, ShoppingCart, Workflow];

// [2026-12-28] Rebuilt from a uniform 3-col icon-card grid (nearly identical
// to WhyAltaventures' own icon+h3+p pattern elsewhere on this page) into a
// full-width numbered row list, closer to how a real consultancy presents a
// services menu -- structurally distinct rather than another instance of
// the same card-grid atom repeated down the page.
export default function ServicesSection() {
  return (
    <Section id="services" tone="light">
      <div className="relative">
        <DecorativeShapes variant={1} />
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            {SERVICES.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base text-ink/65">{SERVICES.sub}</p>
        </Reveal>

        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {SERVICES.items.map((service, i) => {
            const Icon = ICONS[i];

            return (
              <Reveal key={service.id} delayMs={i * 60}>
                <div
                  onMouseEnter={() => track("service_interaction", { service: service.id })}
                  className="group flex items-start gap-5 py-6 transition duration-200 sm:items-center sm:gap-7 sm:py-7"
                >
                  {/* text-brand-blue/75 matches HowItWorks' own already-
                      audited decorative numeral value: a lighter opacity
                      here measured 1.3:1, the same contrast failure that
                      component's numerals hit once before (aria-hidden
                      exempts it from the accessibility tree, not from the
                      WCAG contrast requirement that protects sighted
                      low-vision visitors). */}
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 text-3xl font-extrabold tabular-nums text-brand-blue/75 transition duration-200 group-hover:text-brand-blue sm:block"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink sm:text-xl">{service.name}</h3>
                    <p className="mt-1 text-pretty text-sm font-medium leading-snug text-ink/70 sm:text-base">
                      {service.outcome}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
