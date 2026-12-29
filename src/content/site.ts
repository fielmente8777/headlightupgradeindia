export const site = {
  name: "Headlight Upgrade INDIA",
  shortName: "Headlight Upgrade",
  city: "Gurugram",
  region: "Haryana",
  country: "IN",
  motto: "Quality over quantity. Always.",
  mission: "On a mission to make night driving safer for all.",
  description:
    "Headlight retrofits, projector setups, DRLs and auxiliary lights in Gurugram. Sharper cut-off, longer throw, no glare for oncoming traffic.",
  instagram: {
    handle: "headlight_upgrade_india",
    url: "https://www.instagram.com/headlight_upgrade_india/",
    dm: "https://ig.me/m/headlight_upgrade_india",
    followers: "69K",
    posts: "1,000+",
  },
  facebook: {
    url: "https://www.facebook.com/headlightupgradeindia/",
    followers: "22K",
  },
  whatsapp: "919555185554",
  leads: {
    endpoint: "https://gn.eazotel.com/api/v1/public/leads",
    domain: "headlightupgradeindia",
  },
  phone: "+91 95551 85554",
  address: "",
  mapsUrl: "",
  hours: {
    open: "Saturday to Thursday",
    closed: "Closed on Fridays",
    times: "",
  },
};

export function whatsappLink(message?: string) {
  if (!site.whatsapp) return "";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

export type Service = {
  id: "retrofit" | "drl" | "aux" | "bulbs" | "fog";
  name: string;
  summary: string;
  fixes: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: "retrofit",
    name: "Projector retrofits",
    summary:
      "We open your headlamp, replace the low-output stock setup with a brighter bi-LED projector setup inside the original housing, align it and reseal it. Your car keeps its factory look from the outside.",
    fixes: "Weak reflector headlamps, short throw, and light that scatters into oncoming drivers' eyes.",
  },
  {
    id: "drl",
    name: "Daytime running lights",
    summary:
      "Stock DRLs tend to fail with time, so we upgrade them to close to OEM level. They're wired to run cleanly with your car's electrics.",
    fixes: "A front end that looks dated, and a car that's hard to spot in daylight traffic.",
  },
  {
    id: "aux",
    name: "Auxiliary lights",
    summary:
      "Driving and spot lights for highway and hill runs, mounted and wired properly with a relay and their own switch.",
    fixes: "Unlit stretches of highway where your main beam runs out of reach.",
  },
  {
    id: "bulbs",
    name: "LED bulb kits",
    summary:
      "Conversion kits for cars with stock halogens: halogen-to-LED upgrades for cars with factory reflector or projector headlamps.",
    fixes: "Yellow, dim or ageing bulbs in a headlamp that's otherwise good.",
    note: "LED conversion kits come with a 2-year warranty.",
  },
  {
    id: "fog",
    name: "Fog lamp projectors",
    summary:
      "Bi-LED projectors for fog lamp housings, with a low, wide beam that lights the road edges without bouncing back off fog.",
    fixes: "Stock fog lamps that glare in fog and do little in rain.",
  },
];

export const process = [
  {
    title: "Send us your car",
    body: "Call or WhatsApp us the make, model and year, with a photo of your headlamps. We'll tell you which setups fit.",
  },
  {
    title: "Choose your setup",
    body: "Pick the projector, colour temperature and any DRL work. You get a clear quote before anything is opened.",
  },
  {
    title: "Retrofit in the studio",
    body: "The headlamp is warmed to soften the factory sealant, opened, fitted with the new projector and resealed against dust and water.",
  },
  {
    title: "Align on the wall",
    body: "We aim each beam against a wall so the cut-off sits level and low enough that oncoming drivers aren't dazzled.",
  },
  {
    title: "Drive away",
    body: "We hand the car back with the beams set and the wiring tidy, and walk you through what was fitted.",
  },
];

export const builds = [
  {
    car: "Audi Q7",
    setup: "HID-to-LED conversion for the headlamps, bi-xenon projectors in the fog lamps",
    source: "https://www.facebook.com/headlightupgradeindia/",
  },
];

export const faqs = [
  {
    q: "Will brighter headlights blind other drivers?",
    a: "Not when they're set up right. Brightness isn't the problem; where the light goes is. A projector throws a sharp cut-off, so light stays on the road below the eye line of oncoming drivers. A cheap, badly matched bulb dropped into a headlamp does the opposite, and it's behind most of the glare on Indian roads.",
  },
  {
    q: "Should I get an LED bulb or a projector retrofit?",
    a: "If your headlamps are otherwise good and the halogen bulbs are just dim or yellow, an LED conversion kit is the simple upgrade. If the beam is weak, throws short or scatters into oncoming drivers' eyes, a projector retrofit fixes that with a sharp cut-off and longer reach. Send us a photo of your headlamps and we'll tell you which suits your car.",
  },
  {
    q: "Which cars do you work on?",
    a: "Almost all cars, from hatchbacks to luxury SUVs. Call or WhatsApp us your make, model and year and we'll confirm what fits.",
  },
  {
    q: "Which colour temperature should I choose?",
    a: "Colour has nothing to do with visibility. On low beam, every colour gives the same visibility, whether it's white or yellow. On high beam, every colour scatters, yellow less and white more, and none of that scatter is useful.",
  },
  {
    q: "Is there a warranty?",
    a: "Yes. LED conversion kits carry a 2-year warranty. All projectors and auxiliary lights come with a 1-year unconditional warranty.",
  },
  {
    q: "When are you open?",
    a: "Saturday to Thursday. The studio is closed on Fridays. Work is by appointment, so call or WhatsApp us to book a slot.",
  },
];
