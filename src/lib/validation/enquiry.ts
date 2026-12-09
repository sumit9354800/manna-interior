import { z } from "zod";

export const projectTypes = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK", "Office Interiors", "Renovation", "Other"] as const;

export const budgetRanges = [
  "Under ₹10 Lakhs",
  "₹10–20 Lakhs",
  "₹20–40 Lakhs",
  "₹40–60 Lakhs",
  "Above ₹60 Lakhs",
] as const;

/** Accepts Indian mobile numbers (with or without +91 / 0) or international E.164 numbers. */
export function normalisePhone(raw: string) {
  return raw.replace(/[\s\-().]/g, "");
}
const INDIAN_MOBILE = /^(?:\+91|91|0)?[6-9]\d{9}$/;
const INTERNATIONAL = /^\+[1-9]\d{7,14}$/;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long.")
    .regex(/^[\p{L}\p{M}' .-]+$/u, "Name can only contain letters, spaces, apostrophes and hyphens."),
  phone: z
    .string()
    .trim()
    .transform(normalisePhone)
    .refine((v) => INDIAN_MOBILE.test(v) || INTERNATIONAL.test(v), "Please enter a valid phone number, e.g. +91 98765 43210."),
  email: z.string().trim().max(160, "Email is too long.").pipe(z.email("Please enter a valid email address.")),
  projectType: z.enum(projectTypes, { error: "Please select a project type." }),
  budget: z.enum(budgetRanges, { error: "Please select an estimated budget." }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(2000, "Please keep your message under 2000 characters."),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as EnquiryField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Partial<EnquiryInput> }
  | { status: "success" }
  | { status: "unconfigured"; values: Partial<EnquiryInput> }
  | { status: "error"; message: string; values: Partial<EnquiryInput> };
