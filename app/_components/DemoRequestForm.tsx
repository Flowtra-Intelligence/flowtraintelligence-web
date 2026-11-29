"use client";

/**
 * The demo-request form. Submissions go to Netlify Forms: the form is declared for
 * Netlify's build-time detection in public/__forms.html (keep the field names there in
 * step with the fields below), and this component posts the same fields to that file.
 * No other backend, script or tracker is involved.
 */
import { useRef, useState, type FormEvent } from "react";
import type { Experience } from "../_lib/site-config";

const FORM_NAME = "demo-request";

const ROLES = [
  "Owner / Managing director",
  "CFO / Finance head",
  "Administrator",
  "Insurance desk head",
  "Other",
] as const;

type FieldName = "name" | "hospital" | "city" | "beds" | "role" | "phone" | "email" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

/** In on-screen order, so the first error found is the first one a person sees. */
const EMPTY: Values = {
  name: "",
  role: "",
  hospital: "",
  city: "",
  beds: "",
  phone: "",
  email: "",
  message: "",
};

/** Indian mobile: 10 digits starting 6-9, optionally written with +91 / 91 in front. */
function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s()-]/g, "");
  const match = /^(?:\+?91)?([6-9]\d{9})$/.exec(digits);
  return match ? `+91${match[1]}` : null;
}

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.hospital.trim()) errors.hospital = "Enter the hospital's name.";
  if (!values.city.trim()) errors.city = "Enter the city.";
  const beds = Number(values.beds);
  if (!values.beds.trim()) errors.beds = "Enter the number of beds.";
  else if (!Number.isInteger(beds) || beds < 1 || beds > 5000)
    errors.beds = "Enter the number of beds as a whole number, for example 120.";
  if (!values.role) errors.role = "Choose your role.";
  if (!values.phone.trim()) errors.phone = "Enter a mobile number we can call or WhatsApp.";
  else if (!normalisePhone(values.phone))
    errors.phone = "Enter a 10-digit Indian mobile number, with or without +91.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address, or leave it empty.";
  return errors;
}

type Status = "idle" | "sending" | "sent" | "failed";

export function DemoRequestForm({ experience, contactEmail }: { experience: Experience; contactEmail: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const update = (field: FieldName) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(EMPTY) as FieldName[]).find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const honeypot = formRef.current?.querySelector<HTMLInputElement>('[name="bot-field"]')?.value ?? "";
    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      "bot-field": honeypot,
      site: experience,
      name: values.name.trim(),
      hospital: values.hospital.trim(),
      city: values.city.trim(),
      beds: values.beds.trim(),
      role: values.role,
      phone: normalisePhone(values.phone) ?? values.phone.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
    // Move focus to the outcome so screen-reader users hear it.
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} className="form-result form-success" role="status">
        <strong>Thank you. We&apos;ll call you within one working day.</strong>
      </div>
    );
  }

  const fieldProps = (field: FieldName) => ({
    id: `demo-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `demo-${field}-error` : undefined,
  });

  const errorFor = (field: FieldName) =>
    errors[field] ? (
      <p id={`demo-${field}-error`} className="field-error">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} className="demo-form" noValidate onSubmit={onSubmit} aria-label="Request a demo">
      {/* Honeypot: hidden from people, filled only by bots; Netlify drops those. */}
      <p className="visually-hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="demo-name">Your name</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required />
          {errorFor("name")}
        </div>

        <div className="field">
          <label htmlFor="demo-role">Your role</label>
          <select {...fieldProps("role")} required>
            <option value="">Choose…</option>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {errorFor("role")}
        </div>

        <div className="field">
          <label htmlFor="demo-hospital">Hospital name</label>
          <input {...fieldProps("hospital")} type="text" autoComplete="organization" required />
          {errorFor("hospital")}
        </div>

        <div className="field">
          <label htmlFor="demo-city">City</label>
          <input {...fieldProps("city")} type="text" autoComplete="address-level2" required />
          {errorFor("city")}
        </div>

        <div className="field">
          <label htmlFor="demo-beds">Number of beds</label>
          <input {...fieldProps("beds")} type="text" inputMode="numeric" pattern="[0-9]*" required />
          {errorFor("beds")}
        </div>

        <div className="field">
          <label htmlFor="demo-phone">Mobile / WhatsApp</label>
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
          />
          {errorFor("phone")}
        </div>

        <div className="field field-wide">
          <label htmlFor="demo-email">
            Email <span className="optional">(optional)</span>
          </label>
          <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" />
          {errorFor("email")}
        </div>

        <div className="field field-wide">
          <label htmlFor="demo-message">
            Anything we should know? <span className="optional">(optional)</span>
          </label>
          <textarea {...fieldProps("message")} rows={4} />
          {errorFor("message")}
        </div>
      </div>

      {status === "failed" ? (
        <div ref={resultRef} tabIndex={-1} className="form-result form-failure" role="alert">
          We couldn&apos;t send your request. Please try again, or email us at{" "}
          <a href={`mailto:${contactEmail}?subject=${encodeURIComponent("Flowtra demo request")}`}>
            {contactEmail}
          </a>
          .
        </div>
      ) : null}

      <button className="button button-gradient form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a demo"}
      </button>

      <p className="form-privacy">
        We use these details only to arrange your demo, and we don&apos;t share them. See our{" "}
        <a href="/privacy">privacy policy</a>.
      </p>
    </form>
  );
}
