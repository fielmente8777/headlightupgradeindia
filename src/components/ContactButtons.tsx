import { site, whatsappLink } from "@/content/site";

export const telLink = "tel:+919555185554";
export const waMessage = `Hi ${site.name}, I'd like a quote for a headlight upgrade.

Car (make, model, year):
Interested in (projector retrofit / LED bulbs / DRLs / auxiliary lights / fog lamps):`;
export const waLink = whatsappLink(waMessage);

const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-midnight transition-opacity hover:opacity-90";

/** The two main calls to action. Tracking.tsx counts clicks on tel: and wa.me links. */
export function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {telLink && (
        <a href={telLink} className={`${base} bg-accent`} style={{ fontStretch: "112%" }}>
          <PhoneIcon />
          Call {site.phone}
        </a>
      )}
      {waLink && (
        <a href={waLink} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#25D366]`} style={{ fontStretch: "112%" }}>
          <ChatIcon />
          WhatsApp us
        </a>
      )}
    </div>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" />
    </svg>
  );
}
