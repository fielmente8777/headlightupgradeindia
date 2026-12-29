import { BeamHero } from "@/components/BeamHero";
import { ContactButtons } from "@/components/ContactButtons";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Header, MobileBookingBar, Wordmark } from "@/components/Header";
import { Gallery, PhotoBand } from "@/components/Photos";
import { ServiceIcon } from "@/components/ServiceIcon";
import { builds, faqs, process, services, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="pb-20 sm:pb-0">
        <BeamHero>
          <div className="max-w-5xl pt-6 sm:pt-10">
            <h1 id="hero-title" className="display text-[2.6rem] sm:text-[3.6rem] lg:text-4xl">
              <span className="lg:block">See further at night. </span>
              <span className="lg:block">Blind no one.</span>
            </h1>
            <p className="measure mt-5 text-base text-fog sm:text-lg">
              Projector retrofits, DRLs and auxiliary lights for almost any car, fitted in {site.city}.
            </p>
            <ContactButtons className="mt-7" />
          </div>
        </BeamHero>

        <PhotoBand />
        <Services />
        <Process />
        <Gallery />
        <Proof />
        <Faq />
        <Book />
      </main>
      <Footer />
      <MobileBookingBar />
    </>
  );
}

function Services() {
  return (
    <section aria-labelledby="services-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <h2 id="services-title" className="heading text-2xl sm:text-3xl">What we fit</h2>
        <p className="measure text-fog">Tell us what bothers you about your lights at night, and we&apos;ll match it to one of these.</p>
      </div>
      <ul className="mt-14 border-t border-line">
        {services.map((service) => (
          <li key={service.id} className="grid gap-6 border-b border-line py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[12rem_1.3fr_1fr] lg:gap-10">
            <div className="aspect-[5/3] w-40 overflow-hidden rounded-xl bg-asphalt ring-1 ring-line lg:w-48">
              <ServiceIcon id={service.id} />
            </div>
            <div>
              <h3 className="heading text-xl">{service.name}</h3>
              <p className="measure mt-3 text-fog">{service.summary}</p>
              {service.note && <p className="mt-3 text-sm font-semibold text-accent">{service.note}</p>}
            </div>
            <div className="sm:col-start-2 lg:col-start-auto">
              <p className="text-sm font-semibold">Fixes</p>
              <p className="mt-1 text-sm text-fog">{service.fixes}</p>
            </div>
          </li>
        ))}
      </ul>
      <ContactButtons className="mt-10" />
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="border-y border-line bg-asphalt">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <h2 id="process-title" className="heading text-2xl sm:text-3xl">How a retrofit works</h2>
        <p className="measure mt-5 text-fog">Most of the work happens inside your headlamp, so from the outside your car keeps its factory look. What changes is the light.</p>
        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {process.map((step, index) => (
            <li key={step.title} className="relative md:pt-10">
              <span aria-hidden="true" className="absolute top-3 right-0 left-12 hidden h-px bg-line md:block" />
              <span className="block text-2xl font-extrabold text-accent md:absolute md:top-0 md:left-0 md:text-xl" style={{ fontStretch: "125%" }}>
                {index + 1}
              </span>
              <h3 className="heading mt-2 text-lg md:mt-0">{step.title}</h3>
              <p className="mt-2 text-sm text-fog">{step.body}</p>
            </li>
          ))}
        </ol>
        <ContactButtons className="mt-12" />
      </div>
    </section>
  );
}

function Proof() {
  const featured = builds[0];
  return (
    <section aria-labelledby="proof-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-32">
        <div>
          <h2 id="proof-title" className="display text-[2.4rem] sm:text-3xl lg:text-[3.6rem]">
            {site.instagram.followers} people follow the work on Instagram.
          </h2>
          <p className="measure mt-6 text-fog">
            Our Instagram is a running log of the cars we&apos;ve worked on, with {site.instagram.posts} posts and counting. Look up your model before you book.
          </p>
          <ContactButtons className="mt-8" />
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-fog">
              <InstagramIcon />
              See builds on Instagram
            </a>
            <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold text-fog transition-colors hover:text-xenon">
              Facebook, {site.facebook.followers} followers
            </a>
          </div>
        </div>
        {featured && (
          <figure className="rounded-2xl border border-line bg-asphalt p-6 sm:p-8">
            <figcaption className="text-sm text-fog">One of our builds</figcaption>
            <p className="heading mt-3 text-2xl">{featured.car}</p>
            <p className="mt-3 text-fog">{featured.setup}.</p>
          </figure>
        )}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:py-32">
        <div>
          <h2 id="faq-title" className="heading text-2xl sm:text-3xl lg:sticky lg:top-28">Questions people ask before they book</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span aria-hidden="true" className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-line text-fog transition-transform group-open:rotate-45">
                  <svg viewBox="0 0 12 12" className="size-2.5">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </summary>
              <p className="measure mt-3 text-fog">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" aria-labelledby="book-title" className="border-t border-line bg-asphalt">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-32">
        <div>
          <h2 id="book-title" className="display text-[2.4rem] sm:text-3xl">Get a quote for your car</h2>
          <p className="measure mt-6 text-fog">
            Call us, or send your car&apos;s details on {site.whatsapp ? "WhatsApp" : "Instagram"} and we&apos;ll reply there.
          </p>
          <ContactButtons className="mt-8" />
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold">Where</dt>
              <dd className="mt-1 text-fog">
                {site.address || `${site.city}, ${site.region}`}
                {!site.address && <span className="block text-sm">Call or WhatsApp us for the studio location.</span>}
                {site.mapsUrl && (
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-accent underline underline-offset-4">
                    Open in Google Maps
                  </a>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">When</dt>
              <dd className="mt-1 text-fog">
                {site.hours.open}
                {site.hours.times && <span className="block">{site.hours.times}</span>}
                <span className="block text-sm">{site.hours.closed}</span>
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-line bg-midnight p-6 sm:p-8">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

async function Footer() {
  const year = await currentYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Wordmark className="text-lg" />
          <p className="mt-3 text-sm text-fog">{site.mission} {site.motto}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-xenon">Instagram</a>
          <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" className="hover:text-xenon">Facebook</a>
          <span>© {year} {site.name}, {site.city}</span>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
