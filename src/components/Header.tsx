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
