"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  FileCheck2,
  Lock,
  MessageCircle,
  Unlock,
} from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";
import { FloorPlanSchematic } from "./FloorPlanSchematic";

export function FloorPlansSection() {
  const [selectedId, setSelectedId] = useState(PROJECT_DATA.floorPlans[0].id);
  const [hoveredZone, setHoveredZone] = useState<number | null>(null);
  const { isUnlocked, unlockedLeadId, openLeadModal } = useLeadContext();

  const activePlan =
    PROJECT_DATA.floorPlans.find((fp) => fp.id === selectedId) ??
    PROJECT_DATA.floorPlans[0];

  const downloadableAssetUrl =
    activePlan.pdfUrl ?? PROJECT_DATA.assets.brochurePdfUrl;

  const whatsappPlanHref = `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Nexhouz Advisory Desk, I have unlocked floor plans on the Hallmark Altus website${
      unlockedLeadId ? ` (Ref: ${unlockedLeadId})` : ""
    }. Please send the official CAD PDF and brochure for ${activePlan.title} (${activePlan.areaRange}).`
  )}`;

  return (
    <section
      id="floor-plans"
      className="border-t border-white/10 bg-[#0A0A0A] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="04 · Interactive Floor Plans"
            title="Spatial Layouts & Architectural Typology"
            subtitle="Preview residence configurations across Towers A & B. Complete a quick registration to unlock full floor-plan schematics and request the official developer dossier."
          />

          <FadeUp delay={0.1}>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] ${
                isUnlocked
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-[#B87D56]/40 bg-[#1A1A1A] text-[#B87D56]"
              }`}
            >
              {isUnlocked ? (
                <>
                  <Unlock className="h-3.5 w-3.5" />
                  Unlocked for Session
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Gated Architectural Dossier
                </>
              )}
            </div>
          </FadeUp>
        </div>

        {/* Configuration Tabs */}
        <FadeUp delay={0.12} className="mt-10">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Floor plan configurations"
          >
            {PROJECT_DATA.floorPlans.map((plan) => {
              const active = plan.id === activePlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedId(plan.id);
                    setHoveredZone(null);
                  }}
                  className={`rounded-xl border px-4 py-2.5 text-left transition ${
                    active
                      ? "border-[#B87D56] bg-[#B87D56]/15 text-white"
                      : "border-white/10 bg-[#141414] text-[#A1A1AA] hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em]">
                    {plan.tabLabel}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-[#B87D56]">
                    {plan.areaRange}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Main Interactive Gated Viewer */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Schematic Canvas (Blurred when locked, Interactive when unlocked) */}
          <FadeUp className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#111111]">
              <div
                className={`aspect-[16/10.5] w-full transition-all duration-700 ${
                  isUnlocked
                    ? "blur-0 scale-100"
                    : "pointer-events-none select-none scale-[1.03] blur-md opacity-60"
                }`}
              >
                <FloorPlanSchematic
                  variant={activePlan.schematicVariant}
                  highlightedZoneIndex={hoveredZone}
                  isUnlocked={isUnlocked}
                />
              </div>

              {/* Lock Gate Overlay */}
              <AnimatePresence>
                {!isUnlocked && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A0A0A]/55 p-6 text-center backdrop-blur-sm"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#B87D56]/50 bg-[#141414]/90 text-[#B87D56] shadow-xl">
                      <Lock className="h-6 w-6" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B87D56]">
                      Private Architectural Preview
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
                      Unlock {activePlan.title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      Enter your verified contact details once to reveal all interactive
                      floor plan schematics ({activePlan.areaRange}) and request the
                      official Hallmark Altus brochure.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        openLeadModal({
                          preferredConfiguration: activePlan.category,
                          enquiryType: "Floor Plan & Brochure",
                          requireEmail: true,
                          sourceSection: `gated-floorplan-${activePlan.id}`,
                          heading: `Unlock ${activePlan.tabLabel} Floor Plans`,
                          subheading:
                            "Submit once to immediately unblur all floor plan schematics and register for official CAD PDFs.",
                        })
                      }
                      className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E63946] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#E63946]/30 transition hover:bg-[#D62E3B]"
                    >
                      <Unlock className="h-4 w-4" />
                      Unlock Floor Plan &amp; Brochure
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>

          {/* Right Specifications & Zone Inspector / Download Actions */}
          <FadeUp delay={0.12} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B87D56]">
                    {activePlan.towerApplicability}
                  </span>
                  <span className="rounded border border-white/10 bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] text-white">
                    {activePlan.areaRange}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium text-white sm:text-3xl">
                  {activePlan.title}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  {activePlan.summary}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    {isUnlocked
                      ? "Hover or tap a spatial zone to highlight"
                      : "Key Spatial Zones (Unlock to inspect)"}
                  </p>
                  <ul className="space-y-2">
                    {activePlan.zones.map((zone, idx) => (
                      <li key={zone}>
                        <button
                          type="button"
                          disabled={!isUnlocked}
                          onMouseEnter={() => isUnlocked && setHoveredZone(idx)}
                          onMouseLeave={() => isUnlocked && setHoveredZone(null)}
                          onClick={() =>
                            isUnlocked &&
                            setHoveredZone((prev) => (prev === idx ? null : idx))
                          }
                          className={`flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${
                            isUnlocked
                              ? hoveredZone === idx
                                ? "border-[#B87D56] bg-[#B87D56]/15 text-white"
                                : "border-white/10 bg-[#0D0D0D] text-zinc-200 hover:border-white/25"
                              : "cursor-not-allowed border-white/5 bg-[#0D0D0D]/60 text-zinc-500 blur-[2px] select-none"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B87D56]" />
                          <span>{zone}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 text-[11px] text-[#A1A1AA]">
                  Orientation Note: {activePlan.facingOptions}
                </p>
              </div>

              {/* Action Footer */}
              <div className="mt-6 border-t border-white/10 pt-5">
                {!isUnlocked ? (
                  <button
                    type="button"
                    onClick={() =>
                      openLeadModal({
                        preferredConfiguration: activePlan.category,
                        enquiryType: "Floor Plan & Brochure",
                        requireEmail: true,
                        sourceSection: `floorplan-panel-${activePlan.id}`,
                        heading: `Unlock ${activePlan.tabLabel} Floor Plans`,
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#B87D56] bg-[#B87D56]/15 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#B87D56] hover:text-black"
                  >
                    <Lock className="h-4 w-4" />
                    Unlock Floor Plan Access
                  </button>
                ) : downloadableAssetUrl ? (
                  <a
                    href={downloadableAssetUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B87D56] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition hover:bg-[#D19B77]"
                  >
                    <Download className="h-4 w-4" />
                    Download Official PDF Dossier
                  </a>
                ) : (
                  <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                    <div className="flex items-start gap-2.5">
                      <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p className="text-xs leading-relaxed text-zinc-200">
                        Floor plan schematic unlocked. Official dimensioned CAD PDFs &amp;
                        brochure files are dispatched directly by our Advisory Desk once
                        verified for your preferred tower stack.
                      </p>
                    </div>
                    <a
                      href={whatsappPlanHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366]/20 px-4 py-2.5 text-xs font-medium text-[#4ADE80] ring-1 ring-[#25D366]/40 transition hover:bg-[#25D366]/30"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request Official PDF via WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
