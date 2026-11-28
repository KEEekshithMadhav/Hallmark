"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import {
  PROJECT_DATA,
  type ConfigurationOption,
  type EnquiryType,
} from "@/data/project";
import {
  validateLeadPayload,
  type ValidationErrors,
} from "@/lib/validation";
import { useLeadContext } from "./LeadContext";

const CONFIG_OPTIONS: ConfigurationOption[] = ["3 BHK", "3.5 BHK", "4 BHK"];

const ENQUIRY_TYPES: EnquiryType[] = [
  "Private Consultation & Pricing",
  "Floor Plan & Brochure",
  "3D Walkthrough & Site Visit",
  "Tower A & B Availability",
  "Investment Advisory",
];

interface LeadFormFieldsProps {
  initialConfiguration?: ConfigurationOption;
  initialEnquiryType?: EnquiryType;
  requireEmail?: boolean;
  sourceSection: string;
  submitLabel?: string;
  onSuccess?: (leadId: string) => void;
}

export function LeadFormFields({
  initialConfiguration = "3 BHK",
  initialEnquiryType = "Private Consultation & Pricing",
  requireEmail = false,
  sourceSection,
  submitLabel = "Request Private Consultation",
  onSuccess,
}: LeadFormFieldsProps) {
  const { markUnlocked } = useLeadContext();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [preferredConfiguration, setPreferredConfiguration] =
    useState<ConfigurationOption>(initialConfiguration);
  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>(initialEnquiryType);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    leadId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateLeadPayload({
      fullName,
      mobile,
      email,
      preferredConfiguration,
      enquiryType,
      requireEmail,
      sourceSection,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.sanitized),
      });

      const data = (await response.json()) as {
        ok: boolean;
        leadId?: string;
        message?: string;
        errors?: ValidationErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.message ?? "Unable to submit your enquiry right now. Please try again."
        );
        return;
      }

      const confirmedLeadId = data.leadId ?? "HA-REGISTERED";
      markUnlocked(confirmedLeadId);
      setSubmittedState({
        leadId: confirmedLeadId,
        message:
          data.message ??
          "Thank you. Your private enquiry has been registered with the Hallmark Altus Advisory Desk.",
      });
      onSuccess?.(confirmedLeadId);
    } catch {
      setServerError(
        "Network interruption while connecting. Please retry or reach us directly on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedState) {
    const whatsappText = encodeURIComponent(
      `Hello Nexhouz Advisory Desk, I have submitted an enquiry (Ref: ${submittedState.leadId}) for Hallmark Altus — ${preferredConfiguration} (${enquiryType}). Name: ${fullName}.`
    );

    return (
      <div
        className="rounded-xl border border-[#B87D56]/40 bg-[#141414] p-6 text-left"
        role="status"
        aria-live="polite"
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B87D56]/20 text-[#B87D56]">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B87D56]">
              Reference · {submittedState.leadId}
            </p>
            <h4 className="font-serif text-xl font-medium text-white">
              Private Enquiry Confirmed
            </h4>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          {submittedState.message} Floor plan previews on this page are now unlocked for your session.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${PROJECT_DATA.contact.whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366]/15 px-4 py-2.5 text-xs font-medium tracking-wide text-[#4ADE80] ring-1 ring-[#25D366]/30 transition hover:bg-[#25D366]/25"
          >
            <MessageCircle className="h-4 w-4" />
            Connect on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedState(null);
              setFullName("");
              setMobile("");
              setEmail("");
            }}
            className="text-xs font-medium text-[#A1A1AA] underline underline-offset-4 transition hover:text-white"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor={`lead-name-${sourceSection}`}
          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1AA]"
        >
          Full Name <span className="text-[#E63946]">*</span>
        </label>
        <input
          id={`lead-name-${sourceSection}`}
          type="text"
          autoComplete="name"
          placeholder="e.g., Arjun Reddy"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          className="w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#B87D56] focus:outline-none focus:ring-1 focus:ring-[#B87D56]"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-[#E63946]">{errors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`lead-mobile-${sourceSection}`}
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1AA]"
          >
            Indian Mobile (+91) <span className="text-[#E63946]">*</span>
          </label>
          <div className="flex overflow-hidden rounded-lg border border-white/15 bg-[#0F0F0F] focus-within:border-[#B87D56] focus-within:ring-1 focus-within:ring-[#B87D56]">
            <span className="flex items-center border-r border-white/10 bg-[#161616] px-3 font-mono text-xs text-[#B87D56]">
              +91
            </span>
            <input
              id={`lead-mobile-${sourceSection}`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="e.g., 98858 58529"
              maxLength={14}
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
              }}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
            />
          </div>
          {errors.mobile && (
            <p className="mt-1 text-xs text-[#E63946]">{errors.mobile}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`lead-email-${sourceSection}`}
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1AA]"
          >
            Email Address{" "}
            {requireEmail ? (
              <span className="text-[#E63946]">*</span>
            ) : (
              <span className="text-[10px] lowercase tracking-normal text-zinc-500">
                (for brochure)
              </span>
            )}
          </label>
          <input
            id={`lead-email-${sourceSection}`}
            type="email"
            autoComplete="email"
            placeholder="name@domain.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className="w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#B87D56] focus:outline-none focus:ring-1 focus:ring-[#B87D56]"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#E63946]">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
          Preferred Configuration
        </span>
        <div className="grid grid-cols-3 gap-2">
          {CONFIG_OPTIONS.map((config) => {
            const active = preferredConfiguration === config;
            return (
              <button
                key={config}
                type="button"
                onClick={() => setPreferredConfiguration(config)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium tracking-wide transition ${
                  active
                    ? "border-[#B87D56] bg-[#B87D56]/15 text-white"
                    : "border-white/10 bg-[#0F0F0F] text-[#A1A1AA] hover:border-white/25 hover:text-white"
                }`}
              >
                {config}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor={`lead-type-${sourceSection}`}
          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1AA]"
        >
          Enquiry Purpose
        </label>
        <select
          id={`lead-type-${sourceSection}`}
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
          className="w-full rounded-lg border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white focus:border-[#B87D56] focus:outline-none focus:ring-1 focus:ring-[#B87D56]"
        >
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type} className="bg-[#111111] text-white">
              {type}
            </option>
          ))}
        </select>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-[#E63946]/40 bg-[#E63946]/10 px-3.5 py-2.5 text-xs text-[#FCA5A5]"
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E63946] px-5 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-[#D62E3B] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Request...
          </>
        ) : (
          submitLabel
        )}
      </button>

      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#B87D56]" />
          {PROJECT_DATA.brand.partnerName} · {PROJECT_DATA.brand.partnerRole}
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          TS RERA {PROJECT_DATA.legal.reraNumber}
        </span>
      </div>
    </form>
  );
}
