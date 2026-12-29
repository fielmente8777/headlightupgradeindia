export type Photo = { src: string; alt: string; caption: string; position?: string };

/** Photos of cars worked on at the studio. Files are in public/photos, 1200 x 1600. */
export const heroPhoto: Photo = {
  src: "/photos/jimny-night.jpg",
  alt: "Suzuki Jimny at night with its upgraded lights throwing white and amber beams across the road",
  caption: "Suzuki Jimny",
  position: "50% 70%",
};

export const gallery: Photo[] = [
  { src: "/photos/fortuner.jpg", alt: "Toyota Fortuner in the studio with its headlights and auxiliary lights on", caption: "Toyota Fortuner", position: "50% 75%" },
  { src: "/photos/defender-lens.jpg", alt: "Close-up of a Land Rover Defender headlight with four lenses lit", caption: "Land Rover Defender", position: "50% 45%" },
  { src: "/photos/fortuner-road.jpg", alt: "Road lit far ahead at night, seen from beside a Fortuner", caption: "Fortuner beam on the road", position: "50% 70%" },
  { src: "/photos/thar.jpg", alt: "White Mahindra Thar with round LED headlights lit", caption: "Mahindra Thar", position: "50% 70%" },
  { src: "/photos/safari.jpg", alt: "Tata Safari in the studio with its headlights on", caption: "Tata Safari", position: "50% 50%" },
  { src: "/photos/seltos.jpg", alt: "Kia Seltos in the studio with its headlights on", caption: "Kia Seltos", position: "50% 55%" },
];
