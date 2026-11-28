"use client";

import { ArrowRight, Building2, Compass, ShieldCheck, Users } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

const ADVANTAGES = [
  {
    icon: Compass,
    number: "01",
    title: "Established Kondapur Micro-Market",
    description:
      "Narne Estate Road bridges serene residential enclaves with immediate proximity to HITEC City, Gachibowli Financial District, and the Outer Ring Road.",
  },
  {
    icon: Users,
    number: "02",
    title: "Strictly Large-Format Peer Community",
    description:
      "With zero compact 1 or 2 BHK inventory, all 490 households share an aligned 3, 3.5 & 4 BHK end-user lifestyle standard.",
  },
  {
    icon: Building2,
    number: "03",
    title: "Skyline Landmark Scarcity",
    description:
      "Ascending up to S+50 floors with a 50,800 sq. ft. clubhouse on 3.5 acres creates architectural stature rarely replicated in central Kondapur.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "RERA Transparency & Nexhouz Advisory",
    description:
      `Registered under ${PROJECT_DATA.legal.reraAuthority} (${PROJECT_DATA.legal.reraNumber}), with end-to-end site visits, floor-stack comparison, and advisory guided by ${PROJECT_DATA.brand.partnerName}.`,
  },
] as const;

export function InvestmentSection() {
  const { openLeadModal } = useLeadContext();

  return (
    <section
      id="investment"
      className="border-t border-[#111111]/10 bg-[#F8F6F1] py-20 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              theme="light"
              eyebrow="08 · Investment & Lifestyle Value"
              title="Enduring Real Estate Fundamentals in West Hyderabad"
              subtitle="Designed for multi-generational end-users and long-horizon capital preservation in one of Hyderabad's most supply-constrained luxury residential zones."
            />

            <FadeUp delay={0.18} className="mt-8">
              <button
                type="button"
                onClick={() =>
                  openLeadModal({
                    enquiryType: "Investment Advisory",
                    sourceSection: "investment",
                    heading: "Private Investment & Pricing Consultation",
                  })
                }
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#E63946]"
              >
                Request Advisory Brief
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeUp
                  key={item.number}
                  delay={idx * 0.08}
                  className="rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-sm transition hover:border-[#B87D56]/60 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F8F6F1] text-[#B87D56]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-xs text-[#9A613C]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                    {item.description}
                  </p>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
