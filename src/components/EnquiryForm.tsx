"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { track } from "@/components/Tracking";
import { site, whatsappLink } from "@/content/site";

const interests = [
  "Projector retrofit",
  "Daytime running lights",
  "Auxiliary lights",
  "LED bulb kit",
  "Fog lamp projectors",
  "Not sure yet",
];

type Values = { name: string; phone: string; car: string; interest: string; notes: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; message: string }
  | { kind: "repeat"; message: string }
  | { kind: "error"; text: string };

const empty: Values = { name: "", phone: "", car: "", interest: "", notes: "" };
const storeKey = "hui-enquiry";
const repeatWindow = 24 * 60 * 60 * 1000;
const minFillTime = 3000;

function mobileDigits(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Enter your name.";
  else if (name.length < 2 || !/^[\p{L}][\p{L} .'-]*$/u.test(name)) errors.name = "Use letters only, at least 2 of them.";
  if (!values.phone.trim()) errors.phone = "Enter your mobile number so we can call you back.";
  else if (!/^[6-9]\d{9}$/.test(mobileDigits(values.phone))) errors.phone = "Enter a 10-digit Indian mobile number.";
  const car = values.car.trim();
  if (!car) errors.car = "Enter your car's make and model.";
  else if (car.length < 3 || !/[\p{L}]/u.test(car)) errors.car = "Add the make and model, for example Hyundai Creta 2021.";
  if (!values.interest) errors.interest = "Choose what you're after.";
  if (values.notes.length > 1000) errors.notes = "Keep this under 1,000 characters.";
  return errors;
}

function summary(values: Values) {
  return [
    `Car: ${values.car.trim()}`,
    `Interested in: ${values.interest}`,
    values.notes.trim() ? `Notes: ${values.notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function recentEnquiry(phone: string) {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null") as { phone?: string; at?: number } | null;
    return Boolean(saved && saved.phone === phone && typeof saved.at === "number" && Date.now() - saved.at < repeatWindow);
  } catch {
    return false;
  }
}

function rememberEnquiry(phone: string) {
  try {
    localStorage.setItem(storeKey, JSON.stringify({ phone, at: Date.now() }));
  } catch {}
}

export function EnquiryForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = useRef(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const field = event.target.name as keyof Values;
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status.kind === "error") setStatus({ kind: "idle" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Values)[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const phone = mobileDigits(values.phone);
    const message = summary(values);
    const trap = new FormData(form).get("website");
    const tooFast = !startedAt.current || Date.now() - startedAt.current < minFillTime;

    if (trap || tooFast) {
      setValues(empty);
      setStatus({ kind: "sent", message });
      return;
    }

    if (recentEnquiry(phone)) {
      setStatus({ kind: "repeat", message });
      return;
    }

    sending.current = true;
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(site.leads.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: site.leads.domain,
          name: values.name.trim(),
          phone: `+91${phone}`,
          subject: `Quote request: ${values.interest}`,
          message,
          source: "Webform",
          sourceUrl: window.location.href,
        }),
      });
      const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string; error?: { message?: string } } | null;
      if (!response.ok || !data?.success) {
        throw new Error(data?.error?.message || data?.message || "");
      }
      rememberEnquiry(phone);
      track("quote_form_submit");
      setValues(empty);
      setStatus({ kind: "sent", message });
    } catch {
      setStatus({
        kind: "error",
        text: `We couldn't send your enquiry. Please try again, or call us on ${site.phone}.`,
      });
    } finally {
      sending.current = false;
    }
  }

  if (status.kind === "sent" || status.kind === "repeat") {
    const wa = whatsappLink(`Hi ${site.shortName}, I'd like a quote.\n${status.message}`);
    return (
      <div role="status" className="grid gap-5">
        <h3 className="heading text-xl">{status.kind === "sent" ? "Thanks, we've got your enquiry" : "We already have your enquiry"}</h3>
        <p className="text-fog">
          {status.kind === "sent"
            ? "We'll call you back soon with options and a quote for your car."
            : "You sent us an enquiry from this number in the last day. We'll be in touch soon, so there's no need to send it again."}
        </p>
        <div className="flex flex-wrap gap-3">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-midnight transition-opacity hover:opacity-90">
              Send photos on WhatsApp
            </a>
          )}
          {status.kind === "sent" && (
            <button
              type="button"
              onClick={() => {
                startedAt.current = Date.now();
                setStatus({ kind: "idle" });
              }}
              className="rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-fog"
            >
              Send another enquiry
            </button>
          )}
        </div>
      </div>
    );
  }

  const busy = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate aria-busy={busy}>
      <Field label="Your name" name="name" error={errors.name}>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={onChange}
          required
          maxLength={80}
          autoComplete="name"
          {...invalid("name", errors.name, false)}
          className={inputClass}
        />
      </Field>
      <Field label="Mobile number" name="phone" hint="10-digit number. We'll call you back on it." error={errors.phone}>
        <div className="flex">
          <span className="inline-flex items-center rounded-l-lg border border-r-0 border-line bg-asphalt px-3 text-sm text-fog">+91</span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            value={values.phone}
            onChange={onChange}
            required
            maxLength={16}
            autoComplete="tel-national"
            {...invalid("phone", errors.phone, true)}
            className={`${inputClass} rounded-l-none`}
          />
        </div>
      </Field>
      <Field label="Car make, model and year" name="car" hint="For example: Hyundai Creta 2021" error={errors.car}>
        <input
          id="car"
          name="car"
          value={values.car}
          onChange={onChange}
          required
          maxLength={80}
          {...invalid("car", errors.car, true)}
          className={inputClass}
        />
      </Field>
      <Field label="What are you after?" name="interest" error={errors.interest}>
        <select id="interest" name="interest" value={values.interest} onChange={onChange} required {...invalid("interest", errors.interest, false)} className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {interests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field label="Anything else?" name="notes" hint="Optional" error={errors.notes}>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={values.notes}
          onChange={onChange}
          maxLength={1000}
          {...invalid("notes", errors.notes, true)}
          className={`${inputClass} resize-y`}
        />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-3">
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-midnight transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
          style={{ fontStretch: "112%" }}
        >
          {busy ? "Sending..." : "Get my quote"}
        </button>
        <p aria-live="polite" className={`text-xs ${status.kind === "error" ? "text-halogen" : "text-fog"}`}>
          {status.kind === "error" ? status.text : "We'll call you back with options and a quote. No spam."}
        </p>
      </div>
    </form>
  );
}

function invalid(name: string, error: string | undefined, hasHint: boolean) {
  if (error) return { "aria-invalid": true, "aria-describedby": `${name}-error` };
  return hasHint ? { "aria-describedby": `${name}-hint` } : {};
}

const inputClass =
  "w-full rounded-lg border border-line bg-midnight px-4 py-3 text-sm text-xenon placeholder:text-fog/60 hover:border-fog/50 focus:border-accent focus:outline-none aria-invalid:border-halogen";

function Field({
  label,
  name,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <span id={`${name}-error`} className="text-xs font-semibold text-halogen">
          {error}
        </span>
      ) : (
        hint && (
          <span id={`${name}-hint`} className="text-xs text-fog">
            {hint}
          </span>
        )
      )}
    </div>
  );
}
