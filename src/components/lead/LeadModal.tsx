"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { PROJECT_DATA } from "@/data/project";
import { useLeadContext } from "./LeadContext";
import { LeadFormFields } from "./LeadFormFields";

export function LeadModal() {
  const { isModalOpen, modalOptions, closeLeadModal } = useLeadContext();

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLeadModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, closeLeadModal]);

  const title =
    modalOptions.heading ??
    (modalOptions.enquiryType === "Floor Plan & Brochure"
      ? "Unlock Floor Plans & Project Dossier"
      : modalOptions.enquiryType === "3D Walkthrough & Site Visit"
        ? "Schedule a Private 3D Walkthrough"
        : "Private Advisory & Priority Access");

  const subtitle =
    modalOptions.subheading ??
    `Connect with ${PROJECT_DATA.brand.partnerName} (${PROJECT_DATA.brand.partnerRole}) for verified unit availability, floor plans, and a tailored consultation for ${PROJECT_DATA.brand.name}, Kondapur.`;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={closeLeadModal}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111111] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeLeadModal}
              aria-label="Close enquiry modal"
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#1A1A1A] p-2 text-[#A1A1AA] transition hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 pr-8">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#B87D56]" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#B87D56]">
                  {PROJECT_DATA.brand.name} · {PROJECT_DATA.location.locality}
                </span>
              </div>
              <h3
                id="lead-modal-title"
                className="font-serif text-2xl font-medium text-white sm:text-3xl"
              >
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                {subtitle}
              </p>
            </div>

            <LeadFormFields
              key={`${modalOptions.preferredConfiguration}-${modalOptions.enquiryType}-${modalOptions.sourceSection}`}
              initialConfiguration={modalOptions.preferredConfiguration}
              initialEnquiryType={modalOptions.enquiryType}
              requireEmail={modalOptions.requireEmail}
              sourceSection={modalOptions.sourceSection ?? "modal"}
              submitLabel={
                modalOptions.enquiryType === "Floor Plan & Brochure"
                  ? "Submit & Unlock Floor Plans"
                  : "Confirm Private Consultation"
              }
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
