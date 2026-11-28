"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";

export function FloatingActions() {
  const { openLeadModal } = useLeadContext();

  const whatsappHref = `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    PROJECT_DATA.contact.whatsappPrefill
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Concierge Pill */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nexhouz Advisory on WhatsApp"
        className="fixed bottom-6 right-6 z-30 hidden items-center gap-2.5 rounded-full border border-[#25D366]/40 bg-[#111111]/90 px-4 py-3 text-xs font-medium text-white shadow-2xl shadow-black/60 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#161616] md:inline-flex"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
        <span>WhatsApp · Nexhouz</span>
      </a>

      {/* Sticky Mobile Bottom Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#0A0A0A]/95 px-3 py-2.5 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
          <a
            href={PROJECT_DATA.contact.phoneHref}
            aria-label="Call Nexhouz Advisory"
            className="col-span-2 flex items-center justify-center rounded-lg border border-white/15 bg-[#1A1A1A] py-2.5 text-white"
          >
            <PhoneCall className="h-4 w-4 text-[#B87D56]" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-4 flex items-center justify-center gap-1.5 rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 py-2.5 text-xs font-medium text-[#4ADE80]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() =>
              openLeadModal({
                enquiryType: "Private Consultation & Pricing",
                sourceSection: "mobile-sticky-bar",
              })
            }
            className="col-span-6 rounded-lg bg-[#E63946] py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </>
  );
}
