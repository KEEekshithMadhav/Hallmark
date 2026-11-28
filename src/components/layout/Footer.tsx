"use client";

import { Building2, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";

const QUICK_LINKS = [
  { label: "Architectural Overview", href: "#philosophy" },
  { label: "Signature Residences", href: "#residences" },
  { label: "Gated Floor Plans", href: "#floor-plans" },
  { label: "50,800 Sq. Ft. Clubhouse", href: "#amenities" },
  { label: "Location & Connectivity", href: "#location" },
  { label: "Interactive Masterplan", href: "#masterplan" },
  { label: "Investment & Value", href: "#investment" },
] as const;

export function Footer() {
  const { openLeadModal } = useLeadContext();

  const whatsappPrimaryHref = `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    PROJECT_DATA.contact.whatsappPrefill
  )}`;

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] pb-24 pt-16 text-[#A1A1AA] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Marketing Partner column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[#B87D56]/50 bg-[#111111]">
                <Building2 className="h-5 w-5 text-[#B87D56]" strokeWidth={1.4} />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.16em] text-white">
                  {PROJECT_DATA.brand.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B87D56]">
                  Marketed by {PROJECT_DATA.brand.partnerName} · {PROJECT_DATA.brand.partnerRole}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
              Ultra-luxury 3, 3.5 &amp; 4 BHK residential development across 3.5 acres
              off Narne Estate Road, Kondapur, Hyderabad — engineered up to S+50 floors
              with a 50,800 sq. ft. multi-level clubhouse. Exclusively advised and
              marketed by {PROJECT_DATA.brand.partnerName}.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#111111] px-4 py-2.5">
              <ShieldCheck className="h-4 w-4 text-[#B87D56]" />
              <div className="text-xs">
                <span className="text-zinc-400">TS RERA Reg. No: </span>
                <span className="font-mono font-medium text-white">
                  {PROJECT_DATA.legal.reraNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-white">
              Explore Project
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs transition hover:text-[#B87D56] sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nexhouz Marketing Partner Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-white">
              {PROJECT_DATA.brand.partnerName} · Advisory Office
            </h3>
            <ul className="mt-4 space-y-3.5 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                <span>
                  <strong className="block font-medium text-white">
                    {PROJECT_DATA.brand.partnerName} Office:
                  </strong>
                  {PROJECT_DATA.location.partnerOfficeAddress}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                <span>
                  <strong className="block font-medium text-white">Project Site:</strong>
                  {PROJECT_DATA.location.fullAddress}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                <div className="flex flex-col gap-1">
                  <a
                    href={PROJECT_DATA.contact.phoneHref}
                    className="font-mono text-white transition hover:text-[#B87D56]"
                  >
                    {PROJECT_DATA.contact.phoneDisplay}
                  </a>
                  <a
                    href={PROJECT_DATA.contact.secondaryPhoneHref}
                    className="font-mono text-white transition hover:text-[#B87D56]"
                  >
                    {PROJECT_DATA.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#B87D56]" />
                <a
                  href={`mailto:${PROJECT_DATA.contact.email}`}
                  className="text-white transition hover:text-[#B87D56]"
                >
                  {PROJECT_DATA.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() =>
                  openLeadModal({
                    enquiryType: "Private Consultation & Pricing",
                    sourceSection: "footer",
                  })
                }
                className="rounded-lg border border-[#B87D56]/50 bg-[#B87D56]/10 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#B87D56] hover:text-black"
              >
                Schedule Consultation
              </button>
              <a
                href={whatsappPrimaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 px-3.5 py-2.5 text-xs font-medium text-[#4ADE80] transition hover:bg-[#25D366]/20"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* RERA & Partner Disclaimers */}
        <div className="mt-12 border-t border-white/10 pt-8 text-[11px] leading-relaxed text-zinc-500">
          <p>{PROJECT_DATA.legal.disclaimer}</p>
          <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/5 pt-5 sm:flex-row sm:items-center">
            <p>
              © 2026 {PROJECT_DATA.brand.partnerName} — {PROJECT_DATA.brand.partnerRole}{" "}
              for {PROJECT_DATA.brand.name}.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              {PROJECT_DATA.brand.partnerName} · Kondapur, Hyderabad 500084
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
