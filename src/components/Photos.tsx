import Image from "next/image";
import { photos, type Photo } from "@/content/photos";

function Shot({ photo, sizes, className = "" }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-asphalt ring-1 ring-line ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export function PhotoBand() {
  return (
    <section aria-label="Lights on the road" className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:pt-24">
      <div className="grid grid-cols-2 gap-3 md:h-[440px] md:grid-cols-[1fr_1.7fr_1fr] md:gap-4">
        <Shot photo={photos.jeep} sizes="(min-width: 768px) 46vw, 100vw" className="col-span-2 aspect-[16/9] md:order-2 md:col-span-1 md:aspect-auto" />
        <Shot photo={photos.suvForest} sizes="(min-width: 768px) 27vw, 50vw" className="aspect-[4/5] md:order-1 md:aspect-auto" />
        <Shot photo={photos.nightRoad} sizes="(min-width: 768px) 27vw, 50vw" className="aspect-[4/5] md:order-3 md:aspect-auto" />
      </div>
    </section>
  );
}

export function Gallery() {
  const shots = [photos.forestBeam, photos.amberGlow, photos.amberRoad, photos.pillarPod];
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <h2 id="gallery-title" className="heading text-2xl sm:text-3xl">
          Light for every kind of night drive
        </h2>
        <p className="measure text-fog">
          City streets, highways, hill roads or trails: the right setup depends on where you
          drive. Tell us yours and we&apos;ll match the lights to it.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {shots.map((photo) => (
          <Shot key={photo.src} photo={photo} sizes="(min-width: 768px) 24vw, 50vw" className="aspect-[4/5]" />
        ))}
      </div>
    </section>
  );
}
