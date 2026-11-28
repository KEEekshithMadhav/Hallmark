"use client";

import { ArrowRight, Compass, SunMedium, Trees, Wind } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

const ARCHITECTURAL_TENETS = [
  {
    icon: Trees,
    title: "~70% Open Landscaped Terrain",
    detail:
      "Perimeter vehicular movement leaves the central podium calm, walkable, and richly planted around reflection water zones.",
  },
  {
    icon: SunMedium,
    title: "Calibrated Light & Bronze Louvers",
    detail:
      "Champagne-bronze architectural fins and full-height glazing frame skyline vistas while moderating Hyderabad's western sun.",
  },
  {
    icon: Wind,
    title: "Cross-Ventilated Spatial Rhythm",
    detail:
      "Generous corridor planning and corner-oriented residences preserve natural breeze flow and daytime privacy.",
  },
  {
    icon: Compass,
    title: "Distinct Dual-Tower Hierarchy",
    detail:
      "Tower A (S+50) houses bespoke ultra-large formats, complemented by Tower B's (2S+44) refined family suites.",
  },
] as const;

export function PhilosophySection() {
  const { openLeadModal } = useLeadContext();

  return (
    <section
      id="philosophy"
      className="bg-[#F8F6F1] py-20 text-[#111111] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial twilight towers render */}
          <FadeUp className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#111111] shadow-xl">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <LuxuryImage
                  src="/images/official-hero.webp"
                  alt="Hallmark Altus twin residential towers with elevated skybridge at twilight in Kondapur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="border-t border-white/10 bg-[#111111] px-6 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B87D56]">
                  Official Elevation · Kondapur West
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-white">
                  Dual-Tower Skyline Connected at Altitude
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Editorial architectural narrative */}
          <div className="lg:col-span-7">
            <SectionHeader
              theme="light"
              eyebrow="02 · Architectural Philosophy"
              title="Vertical Sanctuaries Crafted for Quiet Grandeur"
              subtitle={`Conceived for discerning homeowners across Hyderabad's western corridor, ${PROJECT_DATA.brand.name} translates skyscraper engineering into serene, light-filled residential volume.`}
            />

            <FadeUp delay={0.12}>
              <p className="mt-6 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
                Rather than crowding 3.5 acres with fragmented blocks, the master layout
                concentrates height into two disciplined towers — opening expansive
                courtyards, multi-level clubhouse hospitality, and unobstructed high-floor
                horizons over Kondapur and the HCU green belt.
              </p>
            </FadeUp>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {ARCHITECTURAL_TENETS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FadeUp
                    key={item.title}
                    delay={0.14 + idx * 0.06}
                    className="border-t border-[#111111]/15 pt-5"
                  >
                    <div className="mb-3 flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#B87D56]" strokeWidth={1.6} />
                      <h3 className="font-serif text-xl font-medium text-[#111111]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#52525B] sm:text-sm">
                      {item.detail}
                    </p>
                  </FadeUp>
                );
              })}
            </div>

            <FadeUp delay={0.32} className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openLeadModal({
                    enquiryType: "Private Consultation & Pricing",
                    sourceSection: "philosophy",
                    heading: "Request Architectural & Project Briefing",
                  })
                }
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#B87D56]"
              >
                Request Architectural Briefing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#masterplan"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A613C] underline underline-offset-8 transition hover:text-[#111111]"
              >
                Explore Site Masterplan
              </a>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
