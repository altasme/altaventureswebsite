import { LOGO_STRIP } from "../../content/site";
import Section from "../ui/Section";

// A continuous, auto-scrolling strip of real client logos directly below
// TrustSignals -- kept in the same "light" tone with the same compact
// vertical rhythm as that band (!py-8/!py-10) so the two read as one
// connected proof area rather than two separate sections competing for
// attention. The marquee keyframe/hover-pause/reduced-motion handling lives
// in index.css (.logo-marquee / .logo-marquee-track), since this is a
// continuous loop rather than a one-shot entrance Tailwind's motion-safe:
// arbitrary-animate pattern is built for elsewhere on this page.
//
// The track renders LOGO_STRIP.logos twice back to back and scrolls exactly
// -50% (one full copy's width) so the loop point is seamless -- duplicated
// entries are aria-hidden since they're a pure visual continuation of the
// same list, not new content a screen reader should announce twice.

function LogoRow({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={ariaHidden}>
      {LOGO_STRIP.logos.map((logo) => (
        <img
          key={logo.id}
          src={`/images/logos/${logo.id}.png`}
          alt={ariaHidden ? "" : logo.name}
          // Not loading="lazy": every logo in this continuous marquee will
          // scroll into view as it runs, including ones that start well
          // outside the initial viewport in a track this wide -- lazy-
          // loading them would show a blank gap mid-scroll instead of
          // loading ahead of time. Total payload for all 19 is ~550KB.
          decoding="async"
          className="h-14 w-auto shrink-0 rounded-xl sm:h-16"
        />
      ))}
    </div>
  );
}

export default function LogoStrip() {
  return (
    <Section tone="light" className="!py-8 sm:!py-10 lg:!py-10">
      {/* text-ink/60, not /50: /50 measures 3.6:1 and fails WCAG AA at this
          size, the same recurring contrast bug this codebase has already
          found and fixed site-wide more than once (see CLAUDE.md §12.1,
          §55/§56) -- /60 is the already-established value that passes. */}
      <p className="text-center text-xs font-semibold uppercase tracking-wide text-ink/60">{LOGO_STRIP.heading}</p>
      <div
        className="logo-marquee relative mt-6 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div className="logo-marquee-track flex w-max">
          <LogoRow />
          <LogoRow ariaHidden />
        </div>
      </div>
    </Section>
  );
}
