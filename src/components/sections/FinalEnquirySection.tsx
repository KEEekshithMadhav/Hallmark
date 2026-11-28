"use client";

import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { LeadFormFields } from "@/components/lead/LeadFormFields";
import { FadeUp, SectionHeader } from "@/components/ui/MotionReveal";

export function FinalEnquirySection() {
  const whatsappPrimaryHref = `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    PROJECT_DATA.contact.whatsappPrefill
  )}`;
  const whatsappSecondaryHref = `https://wa.me/${PROJECT_DATA.contact.secondaryWhatsappNumber}?text=${encodeURIComponent(
    PROJECT_DATA.contact.whatsappPrefill
  )}`;

  return (
    <section
      id="enquire"
      className="relative overflow-hidden border-t border-white/10 bg-[#111111] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#B87D56]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#E63946]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Nexhouz Concierge Info */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="09 · Nexhouz Private Concierge"
              title="Arrange a Private Consultation & Site Preview"
              subtitle={`Connect with ${PROJECT_DATA.brand.partnerName} (${PROJECT_DATA.brand.partnerRole}) for verified tower availability, floor plans, and guided site walkthroughs at Hallmark Altus, Kondapur.`}
            />

            <FadeUp delay={0.14} className="mt-8 space-y-4">
              {/* Dual Call Numbers */}
              <div className="rounded-xl border border-white/10 bg-[#181818] p-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#B87D56]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      Nexhouz Advisory Call Desk
                    </p>
                    <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                      <a
                        href={PROJECT_DATA.contact.phoneHref}
                        className="font-mono text-base font-medium text-white transition hover:text-[#B87D56]"
                      >
                        {PROJECT_DATA.contact.phoneDisplay}
                      </a>
                      <span className="hidden text-zinc-600 sm:inline">/</span>
                      <a
                        href={PROJECT_DATA.contact.secondaryPhoneHref}
                        className="font-mono text-base font-medium text-white transition hover:text-[#B87D56]"
                      >
                        {PROJECT_DATA.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual WhatsApp Links */}
              <div className="rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 p-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#4ADE80]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#86EFAC]">
                      Instant WhatsApp Concierge
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={whatsappPrimaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/35 bg-[#0A0A0A]/60 px-3 py-1.5 font-mono text-xs text-white transition hover:border-[#25D366] hover:text-[#4ADE80]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" />
                        {PROJECT_DATA.contact.phoneDisplay}
                      </a>
                      <a
                        href={whatsappSecondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/35 bg-[#0A0A0A]/60 px-3 py-1.5 font-mono text-xs text-white transition hover:border-[#25D366] hover:text-[#4ADE80]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" />
                        {PROJECT_DATA.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <a
                href={`mailto:${PROJECT_DATA.contact.email}`}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#181818] p-4 transition hover:border-[#B87D56]/60"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#B87D56]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Nexhouz Official Email
                  </p>
                  <p className="text-sm font-medium text-white">
                    {PROJECT_DATA.contact.email}
                  </p>
                </div>
              </a>

              {/* Addresses & RERA */}
              <div className="space-y-3 rounded-xl border border-white/10 bg-[#161616] p-5 text-xs text-[#A1A1AA]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                  <span>
                    <strong className="block text-white">
                      {PROJECT_DATA.brand.partnerName} Office ({PROJECT_DATA.brand.partnerRole}):
                    </strong>
                    {PROJECT_DATA.location.partnerOfficeAddress}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D56]" />
                  <span>
                    <strong className="block text-white">Project Site:</strong>
                    {PROJECT_DATA.location.fullAddress}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#B87D56]" />
                  <span>{PROJECT_DATA.contact.viewingHours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#B87D56]" />
                  <span>
                    TS RERA No.{" "}
                    <strong className="font-mono text-white">
                      {PROJECT_DATA.legal.reraNumber}
                    </strong>
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Embedded Form Card */}
          <FadeUp delay={0.18} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-[#161616]/95 p-6 shadow-2xl sm:p-9">
              <div className="mb-6 border-b border-white/10 pb-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B87D56]">
                  {PROJECT_DATA.brand.partnerName} · Priority Registration
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-white sm:text-3xl">
                  Request Floor Plans, Pricing &amp; Private Viewing
                </h3>
              </div>

              <LeadFormFields
                sourceSection="final-enquiry-section"
                initialEnquiryType="Private Consultation & Pricing"
                submitLabel="Register Priority Enquiry"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
