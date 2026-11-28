"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileLock2, MapPin, ShieldCheck } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { LuxuryImage } from "@/components/ui/LuxuryImage";

export function HeroSection() {
  const { openLeadModal, isUnlocked } = useLeadContext();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0A0A0A] pt-20 lg:pt-24"
    >
      {/* Desktop Right-Side Architectural Showcase (bright, unobstructed towers) */}
      <motion.div
        initial={{ scale: 1.04, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] xl:w-[56%]"
      >
        <LuxuryImage
          src="/images/official-tower-a-hero.webp"
          alt="Hallmark Altus Tower A (Stilt + 50 floors) and Tower B (2 Cellars + 44 floors) aerial view in Kondapur, Hyderabad"
          fill
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-[52%_35%]"
        />
        {/* Subtle feathered seam into the left black panel */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/55 to-transparent"
        />
        {/* Top subtle scrim for navbar contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-transparent"
        />
        {/* Bottom subtle fade behind the stats bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent"
        />
      </motion.div>

      {/* Mobile & Tablet Top Hero Visual */}
      <div className="relative mx-4 mt-3 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 lg:hidden">
        <LuxuryImage
          src="/images/official-tower-a-hero.webp"
          alt="Hallmark Altus Tower A and Tower B aerial view in Kondapur, Hyderabad"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[52%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent"
        />
      </div>

      {/* Left Solid Black Editorial Content Column */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="lg:w-[46%] lg:pr-8 xl:w-[44%] xl:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-3.5 py-1.5"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E63946]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-200 sm:text-[11px]">
              {PROJECT_DATA.location.street} · {PROJECT_DATA.location.locality}, {PROJECT_DATA.location.city}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-medium leading-[1.03] tracking-tight text-white sm:text-5xl xl:text-[4.1rem]"
          >
            Elevated Above the{" "}
            <span className="italic text-[#B87D56]">Western Skyline</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base"
          >
            {PROJECT_DATA.brand.name} by {PROJECT_DATA.brand.developer} — two landmark
            residential towers ascending up to S+50 floors, featuring 490 ultra-spacious
            3, 3.5 &amp; 4 BHK residences and a 50,800 sq. ft. multi-level clubhouse across
            3.5 acres in Kondapur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() =>
                openLeadModal({
                  enquiryType: "Private Consultation & Pricing",
                  sourceSection: "hero",
                })
              }
              className="group inline-flex items-center gap-2 rounded-lg bg-[#E63946] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#E63946]/25 transition hover:bg-[#D62E3B]"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (isUnlocked) {
                  document.getElementById("floor-plans")?.scrollIntoView({ behavior: "smooth" });
                } else {
                  openLeadModal({
                    enquiryType: "Floor Plan & Brochure",
                    requireEmail: true,
                    sourceSection: "hero-brochure",
                  });
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#141414] px-4 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:border-[#B87D56] hover:bg-[#1A1A1A]"
            >
              <FileLock2 className="h-4 w-4 shrink-0 text-[#B87D56]" />
              {isUnlocked ? "View Unlocked Floor Plans" : "Unlock Floor Plans"}
            </button>

            <a
              href="#residences"
              className="inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#B87D56] transition hover:text-white"
            >
              Explore Residences
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 inline-flex items-center gap-2 text-xs text-[#A1A1AA]"
          >
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#B87D56]" />
            <span>
              {PROJECT_DATA.legal.reraAuthority} Reg. No.{" "}
              <strong className="font-mono font-medium text-white">
                {PROJECT_DATA.legal.reraNumber}
              </strong>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom architectural key-stats ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8 lg:pb-8"
      >
        <div className="grid grid-cols-2 divide-y divide-white/10 rounded-xl border border-white/15 bg-[#111111]/90 backdrop-blur-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:px-6 sm:py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              Enclave Area
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-white">3.5 Acres</p>
          </div>
          <div className="p-4 sm:px-6 sm:py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              Skyline Stature
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-white">
              S+50 &amp; 2S+44
            </p>
          </div>
          <div className="p-4 sm:px-6 sm:py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              Large-Format Homes
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-white">
              490 <span className="text-base font-normal text-[#B87D56]">Units</span>
            </p>
          </div>
          <div className="p-4 sm:px-6 sm:py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              Clubhouse Scale
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-white">
              50,800 <span className="text-base font-normal text-[#B87D56]">Sq. Ft.</span>
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
