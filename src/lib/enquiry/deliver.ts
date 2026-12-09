import "server-only";
import type { Enquiry } from "@/lib/validation/enquiry";
import { siteConfig } from "@/config/site";

export type DeliveryResult = { ok: true } | { ok: false; reason: "unconfigured" | "failed" };

/** Removes characters that could be used for header injection in subjects. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);

function asText(e: Enquiry) {
  return [
    "New website enquiry — Mannat Space",
    "",
    `Name:          ${e.fullName}`,
    `Phone:         ${e.phone}`,
    `Email:         ${e.email}`,
    `Project type:  ${e.projectType}`,
    `Budget:        ${e.budget}`,
    "",
    "Message:",
    e.message,
  ].join("\n");
}

/**
 * Delivers an enquiry using whichever channel is configured (see .env.example):
 *  1. Resend email API   — RESEND_API_KEY + ENQUIRY_FROM_EMAIL (+ optional ENQUIRY_TO_EMAIL)
 *  2. Generic webhook    — ENQUIRY_WEBHOOK_URL (e.g. a CRM, Zapier, Make, Slack workflow)
 * If neither is configured, returns `unconfigured` — the UI then never pretends the message was sent.
 */
export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL ?? siteConfig.contact.email;
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;

  try {
    if (resendKey && from) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: enquiry.email,
          subject: oneLine(`New enquiry: ${enquiry.projectType} — ${enquiry.fullName}`),
          text: asText(enquiry),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.error("[enquiry] Resend responded with", res.status);
        return { ok: false, reason: "failed" };
      }
      return { ok: true };
    }

    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "mannatspace.com", receivedAt: new Date().toISOString(), ...enquiry }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.error("[enquiry] Webhook responded with", res.status);
        return { ok: false, reason: "failed" };
      }
      return { ok: true };
    }
  } catch (err) {
    console.error("[enquiry] Delivery error", err instanceof Error ? err.message : err);
    return { ok: false, reason: "failed" };
  }

  return { ok: false, reason: "unconfigured" };
}
