"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "@/components/lead/LeadContext";

const NAV_LINKS = [
  { label: "Overview", href: "#philosophy" },
  { label: "Residences", href: "#residences" },
  { label: "Floor Plans", href: "#floor-plans" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Masterplan", href: "#masterplan" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openLeadModal } = useLeadContext();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = `https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    PROJECT_DATA.contact.whatsappPrefill
  )}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#0A0A0A]/85 py-3 backdrop-blur-xl shadow-lg shadow-black/30"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Hallmark Altus — Return to top"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#B87D56]/50 bg-[#111111]/80 transition group-hover:border-[#B87D56]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#B87D56]"
            >
              <path
                d="M5 20V5L12 2L19 5V20"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M9 20V10H15V20"
                stroke="white"
                strokeWidth="1.5"
              />
              <path d="M12 2V20" stroke="#E63946" strokeWidth="1.2" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-base font-semibold tracking-[0.18em] text-white sm:text-lg">
              HALLMARK ALTUS
            </span>
            <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.22em] text-[#B87D56]">
              Nexhouz · Kondapur
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-300 transition hover:text-[#B87D56] xl:text-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium tracking-wide text-white transition hover:border-[#25D366]/50 hover:bg-[#25D366]/10"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() =>
              openLeadModal({
                enquiryType: "Private Consultation & Pricing",
                sourceSection: "navbar",
              })
            }
            className="whitespace-nowrap rounded-lg bg-[#E63946] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#D62E3B]"
          >
            Enquire Now
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111111]/80 text-white md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#0A0A0A]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium tracking-wide text-zinc-200 transition hover:bg-white/5 hover:text-[#B87D56]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-medium text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLeadModal({
                      enquiryType: "Private Consultation & Pricing",
                      sourceSection: "mobile-nav",
                    });
                  }}
                  className="rounded-lg bg-[#E63946] px-3 py-2.5 text-xs font-medium uppercase tracking-wider text-white"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
