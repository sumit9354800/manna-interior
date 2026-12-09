"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitEnquiry } from "@/app/contact/actions";
import {
  budgetRanges,
  enquirySchema,
  fieldErrorsFrom,
  projectTypes,
  type EnquiryField,
  type EnquiryInput,
  type EnquiryState,
  type FieldErrors,
} from "@/lib/validation/enquiry";
import { siteConfig, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type Values = Record<EnquiryField, string>;
const empty: Values = { fullName: "", phone: "", email: "", projectType: "", budget: "", message: "" };

function composeMessage(v: Values) {
  return [
    `Hello Mannat Space, I'd like to discuss a project.`,
    `Name: ${v.fullName}`,
    `Phone: ${v.phone}`,
    `Email: ${v.email}`,
    `Project type: ${v.projectType}`,
    `Budget: ${v.budget}`,
    `Details: ${v.message}`,
  ].join("\n");
}

const inputBase =
  "peer w-full border-0 border-b bg-transparent px-0 pt-6 pb-3 text-base text-charcoal outline-none transition-colors placeholder:text-transparent focus:ring-0";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: EnquiryField;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <label htmlFor={id} className="eyebrow mb-1 block text-gold-ink">
        {label} <span aria-hidden className="text-gold">*</span>
      </label>
      {children}
      <p id={`${id}-error`} role={error ? "alert" : undefined} className="mt-2 min-h-5 text-sm text-red-700">
        {error}
      </p>
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const [values, setValues] = useState<Values>(empty);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  // Time-trap: record when the form became interactive (server rejects instant submissions)
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);


  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid") statusRef.current?.focus();
  }, [state]);

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const errors: FieldErrors = { ...serverErrors, ...clientErrors };

  const validateField = (name: EnquiryField, next: Values) => {
    const res = enquirySchema.shape[name].safeParse(next[name]);
    setClientErrors((e) => {
      const copy = { ...e };
      if (res.success) delete copy[name];
      else copy[name] = res.error.issues[0]?.message;
      return copy;
    });
  };

  const onChange = (name: EnquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (errors[name]) validateField(name, next);
  };

  // Submitted manually (not via the form `action` prop) so React doesn't reset the fields afterwards.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = enquirySchema.safeParse(values as EnquiryInput);
    if (!res.success) {
      const errs = fieldErrorsFrom(res.error);
      setClientErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setClientErrors({});
    const formData = new FormData(e.currentTarget);
    formData.set("startedAt", String(startedAt.current));
    startTransition(() => action(formData));
  };

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} className="border border-gold/40 bg-soft-white p-10 outline-none md:p-14" role="status">
        <CheckCircle2 className="h-10 w-10 text-gold" aria-hidden />
        <h2 className="mt-6 text-4xl">Thank you — we’ve received your enquiry.</h2>
        <p className="mt-4 text-stone">Our design team will contact you shortly to discuss your project.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 text-[0.72rem] font-semibold tracking-[0.24em] text-gold-ink uppercase underline underline-offset-8"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const describedBy = (id: EnquiryField) => (errors[id] ? `${id}-error` : undefined);
  const borderFor = (id: EnquiryField) => (errors[id] ? "border-red-600" : "border-charcoal/20 focus:border-gold");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby="form-note">
      <div ref={statusRef} tabIndex={-1} className="outline-none">
        {state.status === "unconfigured" && (
          <div className="mb-8 border border-gold/50 bg-soft-white p-6" role="alert">
            <p className="font-semibold">Online enquiries aren’t connected yet — your details have not been sent.</p>
            <p className="mt-2 text-sm text-stone">
              Please send them directly instead. We’ve prepared your message so it only takes a tap:
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHref(composeMessage(values))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-[0.7rem] font-semibold tracking-[0.2em] text-ivory uppercase hover:bg-gold hover:text-charcoal"
              >
                <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(composeMessage(values))}`}
                className="inline-flex items-center gap-2 border border-charcoal/30 px-5 py-3 text-[0.7rem] font-semibold tracking-[0.2em] uppercase hover:border-charcoal"
              >
                Send via email
              </a>
            </div>
          </div>
        )}
        {state.status === "error" && (
          <div className="mb-8 flex gap-3 border border-red-300 bg-red-50 p-5 text-sm text-red-800" role="alert">
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
            {state.message}
          </div>
        )}
      </div>

      {/* Spam protection: honeypot (hidden from people and assistive tech) + time-trap */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
        <Field id="fullName" label="Full Name" error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={onChange("fullName")}
            onBlur={() => values.fullName && validateField("fullName", values)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy("fullName")}
            className={cn(inputBase, borderFor("fullName"))}
            placeholder="Your name"
          />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={onChange("phone")}
            onBlur={() => values.phone && validateField("phone", values)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={cn(inputBase, borderFor("phone"))}
            placeholder="+91 98765 43210"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={onChange("email")}
            onBlur={() => values.email && validateField("email", values)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cn(inputBase, borderFor("email"))}
            placeholder="you@example.com"
          />
        </Field>
        <Field id="projectType" label="Project Type" error={errors.projectType}>
          <select
            id="projectType"
            name="projectType"
            required
            value={values.projectType}
            onChange={onChange("projectType")}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={describedBy("projectType")}
            className={cn(inputBase, borderFor("projectType"), "cursor-pointer appearance-none")}
          >
            <option value="" disabled>
              Select project type
            </option>
            {projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Estimated Budget" error={errors.budget}>
          <select
            id="budget"
            name="budget"
            required
            value={values.budget}
            onChange={onChange("budget")}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={describedBy("budget")}
            className={cn(inputBase, borderFor("budget"), "cursor-pointer appearance-none")}
          >
            <option value="" disabled>
              Select budget range
            </option>
            {budgetRanges.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Tell Us More About Your Project" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={onChange("message")}
          onBlur={() => values.message && validateField("message", values)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={cn(inputBase, borderFor("message"), "resize-y")}
          placeholder="Location, size of the home, rooms to design, timeline…"
        />
      </Field>

      <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-xs text-stone">
          All fields are required. We use your details only to respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="inline-flex items-center justify-center gap-3 bg-charcoal px-10 py-4 text-[0.72rem] font-semibold tracking-[0.24em] text-ivory uppercase transition-colors duration-500 hover:bg-gold hover:text-charcoal disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Send Enquiry"
          )}
        </button>
      </div>
    </form>
  );
}
