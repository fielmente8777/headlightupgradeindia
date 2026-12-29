import { ChatIcon, PhoneIcon, telLink, waLink } from "@/components/ContactButtons";
import { site } from "@/content/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-extrabold" style={{ fontStretch: "125%", letterSpacing: "-0.015em" }}>
        Headlight Upgrade
      </span>
      <span className="text-[0.7em] font-semibold text-fog" style={{ fontStretch: "125%", letterSpacing: "0.12em" }}>
        INDIA
      </span>
    </span>
  );
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-midnight/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" aria-label={`${site.name}, back to top`} className="text-base sm:text-lg">
          <Wordmark />
        </a>
        <div className="hidden items-center gap-3 sm:flex">
          <a href="#book" className="hidden rounded-full border border-line px-4 py-2.5 text-xs font-semibold transition-colors hover:border-fog lg:block">
            Get a quote
          </a>
          {telLink && (
            <a href={telLink} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-bold text-midnight transition-colors hover:bg-accent-hover">
              <PhoneIcon />
              Call {site.phone}
            </a>
          )}
          {waLink && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-midnight transition-opacity hover:opacity-90">
              <ChatIcon />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

export function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line/60 bg-midnight/90 p-3 backdrop-blur-md sm:hidden">
      {telLink && (
        <a href={telLink} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-bold text-midnight">
          <PhoneIcon />
          Call now
        </a>
      )}
      {waLink && (
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold text-midnight">
          <ChatIcon />
          WhatsApp
        </a>
      )}
    </div>
  );
}

export function FloatingContact() {
  const button =
    "group relative inline-flex size-14 items-center justify-center rounded-full text-midnight shadow-lg shadow-black/40 ring-1 ring-black/10 transition-transform hover:scale-105 [&_svg]:size-6";
  const label =
    "pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full bg-asphalt px-3 py-1.5 text-xs font-semibold text-xenon opacity-0 ring-1 ring-line transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100";
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden flex-col gap-3 sm:flex">
      <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={`${button} bg-[#25D366]`}>
        <ChatIcon />
        <span aria-hidden="true" className={label}>WhatsApp us</span>
      </a>
      <a href={telLink} aria-label={`Call us on ${site.phone}`} className={`${button} bg-accent`}>
        <PhoneIcon />
        <span aria-hidden="true" className={label}>Call {site.phone}</span>
      </a>
    </div>
  );
}
