"use client";

import { useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/content/site";

const interests = [
  "Projector retrofit",
  "Daytime running lights",
  "Auxiliary lights",
  "LED bulb kit",
  "Fog lamp projectors",
  "Not sure yet",
];

type Status = { kind: "idle" } | { kind: "copied" } | { kind: "error"; message: string };

/**
 * There is no backend: the form writes the enquiry as a message and hands it to
 * WhatsApp (when a number is set in content/site.ts) or to Instagram DMs,
 * which is where the studio takes bookings today.
 */
export function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const viaWhatsApp = Boolean(site.whatsapp);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = [
      `Hi ${site.shortName}, I'd like a quote.`,
      `Name: ${data.get("name")}`,
      `Car: ${data.get("car")}`,
      `Interested in: ${data.get("interest")}`,
      data.get("phone") ? `Phone: ${data.get("phone")}` : "",
      data.get("notes") ? `Notes: ${data.get("notes")}` : "",
    ].filter(Boolean);
    const message = lines.join("\n");

    if (viaWhatsApp) {
      window.open(whatsappLink(message), "_blank", "noopener");
      return;
    }

    // Instagram can't prefill a DM. Start the copy while this tab still has focus,
    // then open the chat in the same click so pop-up blockers allow it.
    const copied = navigator.clipboard?.writeText(message) ?? Promise.reject();
    const chat = window.open(site.instagram.dm, "_blank");
    if (chat) chat.opener = null;
    try {
      await copied;
      setStatus({ kind: "copied" });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Your browser blocked copying. Type your car and what you'd like into the Instagram chat instead.",
      });
    }
    if (!chat) window.location.href = site.instagram.dm;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <Field label="Your name" htmlFor="name">
        <input id="name" name="name" required autoComplete="name" className={inputClass} />
      </Field>
      <Field label="Car make, model and year" htmlFor="car" hint="For example: Hyundai Creta 2021">
        <input id="car" name="car" required className={inputClass} />
      </Field>
      <Field label="What are you after?" htmlFor="interest">
        <select id="interest" name="interest" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {interests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field label="Phone number" htmlFor="phone" hint="Optional, if you'd like a call back">
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
      </Field>
      <Field label="Anything else?" htmlFor="notes" hint="Optional">
        <textarea id="notes" name="notes" rows={3} className={`${inputClass} resize-y`} />
      </Field>

      <div className="grid gap-3">
        <button
          type="submit"
          className="rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-midnight transition-colors hover:bg-accent-hover"
          style={{ fontStretch: "112%" }}
        >
          {viaWhatsApp ? "Send on WhatsApp" : "Copy message and open Instagram"}
        </button>
        <p aria-live="polite" className="text-xs text-fog">
          {status.kind === "idle" &&
            (viaWhatsApp
              ? "WhatsApp opens with your details filled in. Press send there."
              : "Instagram opens in a new tab with your message copied. Paste it into the chat and send.")}
          {status.kind === "copied" &&
            "Message copied. Paste it into the Instagram chat and press send."}
          {status.kind === "error" && status.message}
        </p>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-midnight px-4 py-3 text-sm text-xenon placeholder:text-fog/60 hover:border-fog/50 focus:border-accent focus:outline-none";

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && <span className="text-xs text-fog">{hint}</span>}
    </div>
  );
}
