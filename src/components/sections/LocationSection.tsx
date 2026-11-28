"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, ExternalLink, MapPin, Navigation } from "lucide-react";
import { PROJECT_DATA, type LocationLandmark } from "@/data/project";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

type CategoryFilter = "All" | LocationLandmark["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "IT & Financial Hubs",
  "Education",
  "Healthcare & Retail",
  "Transit & Connectivity",
];

export function LocationSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [activeLandmarkId, setActiveLandmarkId] = useState<string>(
    PROJECT_DATA.landmarks[0].id
  );

  const filteredLandmarks =
    selectedCategory === "All"
      ? PROJECT_DATA.landmarks
      : PROJECT_DATA.landmarks.filter((lm) => lm.category === selectedCategory);

  const activeLandmark =
    filteredLandmarks.find((lm) => lm.id === activeLandmarkId) ??
    filteredLandmarks[0] ??
    PROJECT_DATA.landmarks[0];

  return (
    <section
      id="location"
      className="border-t border-white/10 bg-[#111111] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="06 · Location & Connectivity"
            title="At the Nexus of Kondapur, HITEC City & Gachibowli"
            subtitle="Positioned off Narne Estate Road in Serilingampalle, Kondapur — surrounded by established international schools, tertiary healthcare, retail malls, and Hyderabad's western technology corridor."
          />
          <FadeUp delay={0.1}>
            <a
              href={PROJECT_DATA.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#B87D56]/50 bg-[#1A1A1A] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#B87D56] hover:text-black"
            >
              <Navigation className="h-3.5 w-3.5 text-[#B87D56] group-hover:text-black" />
              Open Live Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </FadeUp>
        </div>

        {/* Category Filter Tabs */}
        <FadeUp delay={0.12} className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  const firstMatch =
                    category === "All"
                      ? PROJECT_DATA.landmarks[0]
                      : PROJECT_DATA.landmarks.find((l) => l.category === category);
                  if (firstMatch) setActiveLandmarkId(firstMatch.id);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition ${
                  active
                    ? "border-[#B87D56] bg-[#B87D56] text-[#0A0A0A]"
                    : "border-white/10 bg-[#1A1A1A] text-[#A1A1AA] hover:border-white/30 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </FadeUp>

        {/* Interactive Corridor Map + Landmarks List */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Architectural Corridor Map */}
          <FadeUp className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0A] shadow-2xl">
              {/* Architectural road & ORR grid SVG */}
              <svg
                viewBox="0 0 800 550"
                className="h-full w-full"
                role="img"
                aria-label="Interactive West Hyderabad corridor connectivity map centered on Hallmark Altus Kondapur"
              >
                <defs>
                  <pattern
                    id="map-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(255,255,255,0.035)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <radialGradient id="site-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E63946" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#E63946" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="800" height="550" fill="url(#map-grid)" />

                {/* Concentric distance rings from Hallmark Altus (415, 225) */}
                <circle
                  cx="415"
                  cy="225"
                  r="95"
                  fill="none"
                  stroke="rgba(184,125,86,0.18)"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="415"
                  cy="225"
                  r="195"
                  fill="none"
                  stroke="rgba(184,125,86,0.12)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="415"
                  cy="225"
                  r="295"
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
                />

                {/* Outer Ring Road & Major Corridors */}
                <path
                  d="M 40 310 Q 170 430 430 475 T 770 410"
                  fill="none"
                  stroke="#B87D56"
                  strokeOpacity="0.35"
                  strokeWidth="3"
                />
                <text
                  x="130"
                  y="418"
                  fill="rgba(184,125,86,0.65)"
                  fontSize="10"
                  letterSpacing="2"
                >
                  OUTER RING ROAD (ORR)
                </text>

                {/* Kondapur - HITEC City - Gachibowli Arterial Spine */}
                <path
                  d="M 120 135 L 415 225 L 625 290 L 650 385"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="2.2"
                />
                <path
                  d="M 415 225 L 385 385 L 450 450"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="2"
                />

                {/* Active connecting vector line from Hallmark Altus to selected landmark */}
                {activeLandmark && (
                  <line
                    x1="415"
                    y1="225"
                    x2={(activeLandmark.xPercent / 100) * 800}
                    y2={(activeLandmark.yPercent / 100) * 550}
                    stroke="#E63946"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                )}

                {/* Hallmark Altus Center Glow */}
                <circle cx="415" cy="225" r="48" fill="url(#site-glow)" />
                <text
                  x="432"
                  y="214"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="1.5"
                >
                  HALLMARK ALTUS
                </text>
                <text
                  x="432"
                  y="229"
                  fill="#B87D56"
                  fontSize="9"
                  letterSpacing="1.2"
                >
                  NARNE ESTATE RD · KONDAPUR
                </text>
              </svg>

              {/* Center Project Marker */}
              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: "51.875%", top: "40.9%" }}
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E63946] opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#E63946]" />
                </span>
              </div>

              {/* Interactive Landmark Pins */}
              {filteredLandmarks.map((landmark) => {
                const isSelected = landmark.id === activeLandmark?.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setActiveLandmarkId(landmark.id)}
                    style={{
                      left: `${landmark.xPercent}%`,
                      top: `${landmark.yPercent}%`,
                    }}
                    aria-label={`${landmark.name} (${landmark.distanceLabel})`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${
                      isSelected ? "z-20 scale-110" : "z-10 hover:scale-105"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-lg transition ${
                        isSelected
                          ? "border-white bg-[#B87D56] text-black"
                          : "border-white/30 bg-[#1A1A1A]/90 text-white group-hover:border-[#B87D56]"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={`pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap rounded-md border px-2 py-0.5 text-[10px] font-medium shadow-md transition ${
                        isSelected
                          ? "border-[#B87D56] bg-[#111111] text-white opacity-100"
                          : "border-white/10 bg-[#0A0A0A]/90 text-zinc-300 opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {landmark.name}
                    </span>
                  </button>
                );
              })}

              {/* Top-left compass & Selected Landmark HUD */}
              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-white/10 bg-[#111111]/85 px-3 py-1.5 backdrop-blur-md">
                <Compass className="h-3.5 w-3.5 text-[#B87D56]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                  West Hyderabad Corridor
                </span>
              </div>

              {activeLandmark && (
                <motion.div
                  key={activeLandmark.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-[#111111]/90 p-4 backdrop-blur-md sm:right-auto sm:max-w-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B87D56]">
                      {activeLandmark.category}
                    </span>
                    <span className="rounded bg-[#E63946]/20 px-2 py-0.5 font-mono text-[10px] text-[#FCA5A5]">
                      {activeLandmark.distanceLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-medium text-white">
                    {activeLandmark.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{activeLandmark.note}</p>
                </motion.div>
              )}
            </div>
          </FadeUp>

          {/* Landmark Directory List */}
          <FadeUp delay={0.14} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#161616] p-5 sm:p-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B87D56]">
                  Key Neighbourhood Landmarks
                </p>
                <div className="mt-4 max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
                  {filteredLandmarks.map((item) => {
                    const active = item.id === activeLandmark?.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveLandmarkId(item.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                          active
                            ? "border-[#B87D56] bg-[#1F1A17]"
                            : "border-white/5 bg-[#111111] hover:border-white/20"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-white">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
                            {item.category}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md border border-white/10 bg-[#1A1A1A] px-2.5 py-1 font-mono text-[11px] text-[#B87D56]">
                          {item.distanceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#A1A1AA]">
                Distances shown reflect verified corridor proximity from Kondapur.
                Check real-time traffic routing on Google Maps for exact peak-hour transit.
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
