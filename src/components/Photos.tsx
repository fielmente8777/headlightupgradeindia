import Image from "next/image";
import { ContactButtons } from "@/components/ContactButtons";
import { gallery, heroPhoto, type Photo } from "@/content/photos";
import { site } from "@/content/site";

function Shot({ photo, sizes, priority = false, className = "" }: { photo: Photo; sizes: string; priority?: boolean; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-2xl bg-asphalt ring-1 ring-line ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={priority} className="object-cover" style={{ objectPosition: photo.position }} />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 to-transparent px-4 pt-10 pb-3 text-xs font-semibold sm:text-sm">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-7xl gap-10 px-5 pt-24 sm:px-8 sm:pt-28 lg:min-h-[min(100svh,860px)] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14 lg:pt-24 lg:pb-8">
      <div>
        <h1 id="hero-title" className="display text-[2.6rem] sm:text-[3.6rem] lg:text-4xl">
          See the road properly at night.
        </h1>
        <p className="measure mt-5 text-base text-fog sm:text-lg">
          Projector headlight upgrades for Fortuner, Thar, Defender, Safari and more, fitted at our {site.city} studio. You get a quote before any work starts.
        </p>
        <ContactButtons className="mt-7" />
      </div>
      <Shot photo={heroPhoto} priority sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[72svh] lg:w-full" />
    </section>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <h2 id="gallery-title" className="heading text-2xl sm:text-3xl">Cars from our studio</h2>
        <p className="measure text-fog">
          Real cars we&apos;ve worked on in {site.city}. Don&apos;t see yours? Send us the model and year and we&apos;ll tell you what fits.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {gallery.map((photo) => (
          <Shot key={photo.src} photo={photo} sizes="(min-width: 768px) 32vw, 50vw" className="aspect-[4/5]" />
        ))}
      </div>
      <ContactButtons className="mt-10" />
    </section>
  );
}
