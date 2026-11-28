"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Box, Compass, Video } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

export function MasterplanSection() {
  const [selectedHotspotId, setSelectedHotspotId] = useState(
    PROJECT_DATA.masterplanHotspots[0].id
  );
  const { openLeadModal } = useLeadContext();

  const activeHotspot =
    PROJECT_DATA.masterplanHotspots.find((h) => h.id === selectedHotspotId) ??
    PROJECT_DATA.masterplanHotspots[0];

  return (
    <section
      id="masterplan"
      className="border-t border-[#111111]/10 bg-[#F8F6F1] py-20 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            theme="light"
            eyebrow="07 · Site Masterplan & 3D Walkthrough"
            title="3.5 Acres Calibrated Around Open Horizons"
            subtitle="Inspect the official Hallmark Altus Site Plan showcasing Block A (4,575 & 4,685 sq. ft.), Block B (1,760 – 3,270 sq. ft.), the 50,800 sq. ft. clubhouse, and outdoor courts."
          />

          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#111111]/15 bg-white px-4 py-2 text-xs font-medium text-[#111111] shadow-sm">
              <Compass className="h-3.5 w-3.5 text-[#B87D56]" />
              <span>Select numbered markers to inspect site zones</span>
            </div>
          </FadeUp>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Official Site Plan */}
          <FadeUp className="lg:col-span-8">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#111111]/15 bg-white shadow-2xl">
              <LuxuryImage
                src="/images/official-site-plan.webp"
                alt="Official Hallmark Altus Site Plan showing Block A, Block B unit footprints, Clubhouse, and outdoor courts"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-contain p-3 sm:p-5"
              />

              {PROJECT_DATA.masterplanHotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    aria-label={`${spot.code} ${spot.title}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${
                      isSelected ? "z-20 scale-110" : "z-10 hover:scale-105"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-semibold shadow-lg transition sm:h-8 sm:w-8 ${
                        isSelected
                          ? "border-white bg-[#E63946] text-white ring-4 ring-[#E63946]/25"
                          : "border-[#B87D56] bg-[#111111]/90 text-white group-hover:bg-[#B87D56] group-hover:text-black"
                      }`}
                    >
                      {spot.code}
                    </span>
                  </button>
                );
              })}

              <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/15 bg-[#0A0A0A]/85 px-3.5 py-2 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87D56]">
                  {activeHotspot.code} · {activeHotspot.subtitle}
                </p>
                <p className="text-xs font-medium text-white sm:text-sm">
                  {activeHotspot.title}
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Hotspot Details + 3D Walkthrough CTA */}
          <FadeUp delay={0.14} className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A613C]">
                Masterplan Legend
              </p>

              <div className="mt-4 space-y-2">
                {PROJECT_DATA.masterplanHotspots.map((spot) => {
                  const active = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                        active
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#111111]/10 bg-[#F8F6F1] text-[#111111] hover:border-[#B87D56]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            active ? "text-[#E63946]" : "text-[#9A613C]"
                          }`}
                        >
                          {spot.code}
                        </span>
                        <span className="text-xs font-medium sm:text-sm">
                          {spot.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 border-t border-[#111111]/10 pt-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87D56]">
                  {activeHotspot.subtitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                  {activeHotspot.description}
                </p>
              </motion.div>
            </div>

            {/* 3D Walkthrough CTA Card */}
            <div className="rounded-2xl border border-[#111111]/10 bg-[#111111] p-6 text-white shadow-xl">
              <div className="mb-3 flex items-center gap-2.5 text-[#B87D56]">
                <Video className="h-4 w-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                  Immersive 3D Presentation
                </span>
              </div>
              <h3 className="font-serif text-2xl font-medium">
                Experience the 3D Walkthrough &amp; Scale Model
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                Book a guided virtual 3D architectural session or private lounge preview
                at Narne Estate Road, Kondapur.
              </p>
              <button
                type="button"
                onClick={() =>
                  openLeadModal({
                    enquiryType: "3D Walkthrough & Site Visit",
                    sourceSection: "masterplan-3d-walkthrough",
                    heading: "Schedule 3D Walkthrough & Site Visit",
                    subheading:
                      "Our senior project specialist will arrange an interactive 3D walkthrough and private tour of Hallmark Altus.",
                  })
                }
                className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E63946] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#D62E3B]"
              >
                <Box className="h-4 w-4" />
                Book 3D Walkthrough
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
