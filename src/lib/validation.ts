import type { ConfigurationOption, EnquiryType } from "@/data/project";

export interface LeadSubmissionInput {
  fullName: string;
  mobile: string;
  email: string;
  preferredConfiguration: ConfigurationOption;
  enquiryType: EnquiryType;
  requireEmail?: boolean;
  sourceSection?: string;
}

export interface ValidationErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  preferredConfiguration?: string;
  enquiryType?: string;
}

const VALID_CONFIGS: readonly ConfigurationOption[] = ["3 BHK", "3.5 BHK", "4 BHK"];

const VALID_ENQUIRY_TYPES: readonly EnquiryType[] = [
  "Private Consultation & Pricing",
  "Floor Plan & Brochure",
  "3D Walkthrough & Site Visit",
  "Tower A & B Availability",
  "Investment Advisory",
];

/**
 * Normalizes an Indian mobile number input by stripping +91, leading 0, spaces, and punctuation.
 */
export function normalizeIndianMobile(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, "");
  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function validateLeadPayload(input: Partial<LeadSubmissionInput>): {
  valid: boolean;
  errors: ValidationErrors;
  sanitized: LeadSubmissionInput;
} {
  const errors: ValidationErrors = {};

  const fullName = (input.fullName ?? "").trim().replace(/\s+/g, " ");
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (minimum 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Name cannot exceed 100 characters.";
  }

  const normalizedMobile = normalizeIndianMobile(input.mobile ?? "");
  if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number (+91).";
  }

  const email = (input.email ?? "").trim().toLowerCase();
  const requireEmail = Boolean(input.requireEmail);
  if (requireEmail && !email) {
    errors.email = "Email address is required to dispatch your private dossier.";
  } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const preferredConfiguration = VALID_CONFIGS.includes(
    input.preferredConfiguration as ConfigurationOption
  )
    ? (input.preferredConfiguration as ConfigurationOption)
    : "3 BHK";

  if (
    input.preferredConfiguration &&
    !VALID_CONFIGS.includes(input.preferredConfiguration as ConfigurationOption)
  ) {
    errors.preferredConfiguration = "Please choose a valid residence configuration.";
  }

  const enquiryType = VALID_ENQUIRY_TYPES.includes(input.enquiryType as EnquiryType)
    ? (input.enquiryType as EnquiryType)
    : "Private Consultation & Pricing";

  if (input.enquiryType && !VALID_ENQUIRY_TYPES.includes(input.enquiryType as EnquiryType)) {
    errors.enquiryType = "Please choose a valid enquiry purpose.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobile: `+91${normalizedMobile}`,
      email,
      preferredConfiguration,
      enquiryType,
      requireEmail,
      sourceSection: (input.sourceSection ?? "website").slice(0, 64),
    },
  };
}
