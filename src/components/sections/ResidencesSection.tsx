"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Maximize2 } from "lucide-react";
import { PROJECT_DATA, type ConfigurationOption } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

type FilterValue = "All" | ConfigurationOption;

const FILTER_OPTIONS: FilterValue[] = ["All", "3 BHK", "3.5 BHK", "4 BHK"];

export function ResidencesSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterValue>("All");
  const { openLeadModal } = useLeadContext();

  const visibleResidences =
    selectedFilter === "All"
      ? PROJECT_DATA.residences
      : PROJECT_DATA.residences.filter((r) => r.category === selectedFilter);

  return (
    <section
      id="residences"
      className="border-t border-[#111111]/10 bg-[#F8F6F1] py-20 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            theme="light"
            eyebrow="03 · Signature Residences"
            title="Expansive Proportions Across 1,760 – 4,685 Sq. Ft."
            subtitle="Designed exclusively around generous 3, 3.5 & 4 BHK floor plates, separating lively social salons from quiet private bedrooms."
          />

          <FadeUp delay={0.1}>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#111111]/10 bg-white/80 p-1.5 shadow-sm"
              role="tablist"
              aria-label="Filter residence configurations"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(option)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      active
                        ? "bg-[#111111] text-white"
                        : "text-[#52525B] hover:bg-[#111111]/5 hover:text-[#111111]"
                    }`}
                  >
                    {option === "All" ? "All Formats" : option}
                  </button>
                );
              })}
            </div>
          </FadeUp>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {visibleResidences.map((residence, index) => (
            <motion.article
              key={residence.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#111111] text-white shadow-xl ${
                visibleResidences.length === 1 ? "lg:col-span-3 lg:grid lg:grid-cols-12" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  visibleResidences.length === 1
                    ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]"
                    : "aspect-[16/10]"
                }`}
              >
                <LuxuryImage
                  src={residence.image}
                  alt={residence.imageAlt}
                  fill
                  sizes={
                    visibleResidences.length === 1
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0A]/80 px-3.5 py-1 backdrop-blur-md">
                  <Maximize2 className="h-3 w-3 text-[#B87D56]" />
                  <span className="font-mono text-[11px] font-medium tracking-wider text-white">
                    {residence.sizeRangeSqFt}
                  </span>
                </div>
              </div>

              <div
                className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                  visibleResidences.length === 1 ? "lg:col-span-6" : ""
                }`}
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B87D56]">
                    {residence.subtitle} · {residence.towerPresence}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
                    {residence.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-white/10 py-3 text-xs">
                    <span className="text-[#A1A1AA]">{residence.clearHeight}</span>
                    <span className="font-mono text-[11px] text-[#B87D56]">
                      {residence.priceDisplay}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {residence.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B87D56]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      openLeadModal({
                        preferredConfiguration: residence.category,
                        enquiryType: "Tower A & B Availability",
                        sourceSection: `residence-${residence.id}`,
                        heading: `Enquire for ${residence.category} Residences`,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E63946] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#D62E3B]"
                  >
                    Request Availability &amp; Pricing
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
