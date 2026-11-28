"use client";

import { Building, Layers, Sparkles } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

const PILLARS = [
  {
    icon: Building,
    title: "Kondapur's Towering Silhouette",
    description:
      "Rising to Stilt + 50 floors in Tower A and 2 Cellars + 44 floors in Tower B, Hallmark Altus redefines high-altitude living off Narne Estate Road.",
  },
  {
    icon: Layers,
    title: "11 to 12 Ft. Grand Volumes",
    description:
      "Thoughtfully proportioned floor-to-ceiling clear heights (approx. 11 ft in Block B and 12 ft in Block A) invite daylight, airiness, and quiet monumentality.",
  },
  {
    icon: Sparkles,
    title: "1.3+ Lakh Sq. Ft. Amenity Ecosystem",
    description:
      "Seamless harmony across a 50,800 sq. ft. multi-level clubhouse, stilt-level podium courts (~70% open space), and elevated sky-borne terraces.",
  },
] as const;

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="relative border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="01 · Project Metrics"
            title="Scale Precision Meets Low-Density Poise"
            subtitle="Every dimension of Hallmark Altus is dedicated exclusively to expansive 3, 3.5 & 4 BHK households — without compact studios or 2 BHK formats."
          />
          <FadeUp delay={0.1} className="shrink-0">
            <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[#1A1A1A] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-[#E63946]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-200">
                100% 3 &amp; 4 BHK Community
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Hairline 6-metric grid */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECT_DATA.stats.map((stat, idx) => (
            <FadeUp
              key={stat.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between bg-[#141414] p-7 transition duration-300 hover:bg-[#191919] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B87D56]">
                  {stat.label}
                </span>
                <span className="font-mono text-[10px] text-zinc-600">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-6">
                <p className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {stat.detail}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Architectural Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <FadeUp
                key={pillar.title}
                delay={0.1 + index * 0.08}
                className="group rounded-2xl border border-white/10 bg-[#1A1A1A]/75 p-7 transition hover:border-[#B87D56]/40"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#B87D56]/30 bg-[#0A0A0A] text-[#B87D56] transition group-hover:bg-[#B87D56]/15">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {pillar.description}
                </p>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
