"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

export function AmenitiesSection() {
  const [activeTierId, setActiveTierId] = useState(PROJECT_DATA.amenityTiers[0].id);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const { openLeadModal } = useLeadContext();

  const activeTier =
    PROJECT_DATA.amenityTiers.find((t) => t.id === activeTierId) ??
    PROJECT_DATA.amenityTiers[0];

  const gallery = activeTier.gallery?.length
    ? activeTier.gallery
    : [{ src: activeTier.image, alt: activeTier.imageAlt, caption: activeTier.title }];

  const activePhoto = gallery[activeMediaIndex] ?? gallery[0];

  return (
    <section
      id="amenities"
      className="border-t border-[#111111]/10 bg-[#F8F6F1] py-20 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            theme="light"
            eyebrow="05 · Lifestyle & Clubhouse"
            title="Three Tiers of Curated Leisure Across 1.3+ Lakh Sq. Ft."
            subtitle="From a 50,800 sq. ft. multi-level private clubhouse to ~70% open landscaped podiums and elevated sky terraces."
          />
          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B87D56]/40 bg-white px-4 py-2 text-xs font-medium text-[#111111] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#B87D56]" />
              <span>50,800 Sq. Ft. Multi-Level Clubhouse</span>
            </div>
          </FadeUp>
        </div>

        {/* Tier Selector */}
        <FadeUp delay={0.12} className="mt-10">
          <div
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            role="tablist"
            aria-label="Amenity tiers"
          >
            {PROJECT_DATA.amenityTiers.map((tier, idx) => {
              const active = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTierId(tier.id);
                    setActiveMediaIndex(0);
                  }}
                  className={`flex flex-col items-start rounded-xl border p-5 text-left transition ${
                    active
                      ? "border-[#111111] bg-[#111111] text-white shadow-lg"
                      : "border-[#111111]/10 bg-white/80 text-[#111111] hover:border-[#B87D56]/60"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                      active ? "text-[#B87D56]" : "text-[#9A613C]"
                    }`}
                  >
                    Tier 0{idx + 1} · {tier.areaHighlight}
                  </span>
                  <span className="mt-2 font-serif text-xl font-medium">
                    {tier.title}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Active Tier Showcase */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#111111] text-white shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="relative flex flex-col justify-between overflow-hidden lg:col-span-7">
                <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden lg:min-h-[440px]">
                  <LuxuryImage
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                </div>

                {/* Official render gallery selector strip */}
                {gallery.length > 1 && (
                  <div
                    className={`grid gap-2 border-t border-white/10 bg-[#0D0D0D] p-3 ${
                      gallery.length === 2 ? "grid-cols-2" : "grid-cols-3"
                    }`}
                  >
                    {gallery.map((item, idx) => {
                      const isCurrent = idx === activeMediaIndex;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setActiveMediaIndex(idx)}
                          className={`group flex items-center gap-2.5 rounded-lg border p-1.5 text-left transition ${
                            isCurrent
                              ? "border-[#B87D56] bg-[#1A1A1A]"
                              : "border-white/10 bg-[#121212] opacity-75 hover:opacity-100"
                          }`}
                        >
                          <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded">
                            <LuxuryImage
                              src={item.src}
                              alt={item.alt}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <span className="line-clamp-2 text-[11px] font-medium leading-tight text-zinc-200">
                            {item.caption}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B87D56]">
                    {activeTier.tagline}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-white">
                    {activeTier.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {activeTier.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-6">
                    {activeTier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs text-zinc-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      openLeadModal({
                        enquiryType: "Floor Plan & Brochure",
                        requireEmail: true,
                        sourceSection: `amenities-${activeTier.id}`,
                        heading: "Receive Complete Amenity & Specification Dossier",
                      })
                    }
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B87D56] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition hover:bg-[#D19B77]"
                  >
                    Request Complete Amenity Guide
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
