import { NextResponse, type NextRequest } from "next/server";
import { validateLeadPayload, type LeadSubmissionInput } from "@/lib/validation";

interface WebhookResult {
  target: "google_sheets" | "crm";
  delivered: boolean;
  statusCode?: number;
}

function cleanEnvValue(value?: string): string | undefined {
  const trimmed = value?.trim().replace(/^['"]|['"]$/g, "");
  return trimmed ? trimmed : undefined;
}

async function postJsonWithTimeout(
  url: string,
  payload: Record<string, unknown>,
  headers: Record<string, string> = {}
): Promise<{ ok: boolean; status?: number; reason?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });

    if (response.url.includes("accounts.google.com")) {
      return {
        ok: false,
        status: 401,
        reason: "Google Apps Script Web App access must be set to 'Anyone'.",
      };
    }

    return { ok: response.ok, status: response.status };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : "Webhook request failed",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, message: "Expected a JSON object body." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const body = rawBody as Partial<LeadSubmissionInput>;
  const { valid, errors, sanitized } = validateLeadPayload(body);

  if (!valid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please verify the highlighted fields.",
        errors,
      },
      { status: 422, headers: { "Cache-Control": "no-store" } }
    );
  }

  const submittedAt = new Date().toISOString();
  const leadId = `HA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  const enrichedLead = {
    leadId,
    project: "Hallmark Altus",
    marketingPartner: "Nexhouz",
    location: "Kondapur, Hyderabad",
    reraNumber: "P02400008439",
    fullName: sanitized.fullName,
    mobile: sanitized.mobile,
    email: sanitized.email || null,
    preferredConfiguration: sanitized.preferredConfiguration,
    enquiryType: sanitized.enquiryType,
    sourceSection: sanitized.sourceSection,
    submittedAt,
  };

  const sheetsUrl = cleanEnvValue(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
  const crmUrl = cleanEnvValue(process.env.CRM_WEBHOOK_URL);
  const crmApiKey = cleanEnvValue(process.env.CRM_API_KEY);

  const tasks: Promise<WebhookResult>[] = [];

  if (sheetsUrl) {
    tasks.push(
      postJsonWithTimeout(sheetsUrl, enrichedLead).then((res) => {
        if (!res.ok) {
          console.error("[Lead Webhook Delivery Warning: Google Sheets]", {
            leadId,
            statusCode: res.status,
            reason: res.reason,
            enrichedLead,
          });
        }
        return {
          target: "google_sheets",
          delivered: res.ok,
          statusCode: res.status,
        };
      })
    );
  }

  if (crmUrl) {
    const headers: Record<string, string> = {};
    if (crmApiKey) {
      headers.Authorization = `Bearer ${crmApiKey}`;
    }
    tasks.push(
      postJsonWithTimeout(crmUrl, enrichedLead, headers).then((res) => {
        if (!res.ok) {
          console.error("[Lead Webhook Delivery Warning: CRM]", {
            leadId,
            statusCode: res.status,
            reason: res.reason,
            enrichedLead,
          });
        }
        return {
          target: "crm",
          delivered: res.ok,
          statusCode: res.status,
        };
      })
    );
  }

  const integrations = await Promise.all(tasks);

  if (!sheetsUrl && !crmUrl) {
    console.info("[Hallmark Altus Lead Captured - Ready for Webhook]", {
      leadId: enrichedLead.leadId,
      preferredConfiguration: enrichedLead.preferredConfiguration,
      enquiryType: enrichedLead.enquiryType,
      sourceSection: enrichedLead.sourceSection,
      submittedAt: enrichedLead.submittedAt,
    });
  }

  return NextResponse.json(
    {
      ok: true,
      leadId,
      submittedAt,
      message:
        "Thank you. Your private enquiry has been registered with the Nexhouz Advisory Desk for Hallmark Altus.",
      integrationsConfigured: integrations.length > 0,
      integrations,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } }
  );
}
