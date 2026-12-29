const AUXBEAM_CDN = "https://cdn.shopify.com/s/files/1/0679/7449/6562/files/";

export type Photo = { src: string; alt: string; width: number; height: number };

const photo = (file: string, alt: string, width: number, height: number): Photo => ({
  src: AUXBEAM_CDN + file,
  alt,
  width,
  height,
});

export const photos = {
  suvForest: photo("03_1080x_e45612bc-d04a-4882-ae10-1e56a9cbc6cd.jpg", "SUV with amber auxiliary lights on a forest trail", 1080, 1350),
  jeep: photo("15_c918f3d3-84f6-4bd3-9803-13a36_1_1_1_1_1.png", "Off-roader with round LED lights on its bumper, parked in a forest", 1584, 891),
  nightRoad: photo("11_1080x_26a8c9d1-260c-41cc-a7f6-de7b11585a68.jpg", "Car on a dark road, lit far ahead by its lights", 1080, 1350),
  forestBeam: photo("07_1080x_50eb0a94-75e9-4784-84c9-581dd74c702d.jpg", "A light beam cutting through a forest at night", 1080, 1350),
  amberGlow: photo("DSC00509_1_1_1_1.png", "Amber-backlit LED light glowing on a 4x4", 1584, 891),
  whiteBeam: photo("DSC00948_1_1_1_1.png", "White LED light switched on, close up", 1584, 884),
  amberRoad: photo("10_1080x_2e3305a6-8d8a-40ac-af6c-224e8e24014e.jpg", "Amber light beam on a night road", 1080, 1350),
  pillarPod: photo("04_1080x_514175aa-8d35-4658-9f08-cfbef5e0fb68.jpg", "Pod light mounted at the windscreen pillar of an SUV", 1080, 1350),
};
