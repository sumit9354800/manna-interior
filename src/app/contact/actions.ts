"use server";

import { headers } from "next/headers";
import { enquirySchema, fieldErrorsFrom, type EnquiryInput, type EnquiryState } from "@/lib/validation/enquiry";
import { deliverEnquiry } from "@/lib/enquiry/deliver";
import { isRateLimited } from "@/lib/enquiry/rate-limit";

const MIN_FILL_MS = 3000; // humans take longer than this to complete the form

function read(form: FormData): Partial<EnquiryInput> {
  const get = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v.slice(0, 4000) : "";
  };
  return {
    fullName: get("fullName"),
    phone: get("phone"),
    email: get("email"),
    projectType: get("projectType") as EnquiryInput["projectType"],
    budget: get("budget") as EnquiryInput["budget"],
    message: get("message"),
  };
}

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = read(form);
  const now = Date.now();

  // Spam protection 1: honeypot field must stay empty
  if (String(form.get("company") ?? "").length > 0) {
    return { status: "error", message: "Your enquiry could not be submitted.", values };
  }
  // Spam protection 2: reject instant (scripted) submissions
  const startedAt = Number(form.get("startedAt"));
  if (!Number.isFinite(startedAt) || startedAt <= 0 || now - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "Please take a moment to complete the form, then submit again.", values };
  }
  // Spam protection 3: per-IP rate limit
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip, now)) {
    return { status: "error", message: "Too many enquiries from this connection. Please try again later or WhatsApp us.", values };
  }

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", errors: fieldErrorsFrom(parsed.error), values };

  const result = await deliverEnquiry(parsed.data);
  if (result.ok) return { status: "success" };
  if (result.reason === "unconfigured") return { status: "unconfigured", values };
  return {
    status: "error",
    message: "We couldn’t send your enquiry right now. Please try again, or reach us on WhatsApp or email.",
    values,
  };
}
