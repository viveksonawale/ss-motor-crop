export type BrandName = "Royal Enfield" | "KTM" | "Harley-Davidson";

export interface ExhaustSpecTile {
  label: string;
  value: string;
  iconKey: "material" | "dbkiller" | "sound" | "tuning" | "repack" | "warranty";
}

export interface FinishVariant {
  id: string;
  label: string;
  swatchHex: string;
  secondaryHex?: string;
  image: string;
}

export interface ExhaustSystem {
  id: string;
  ghostWord: string;
  series: string;
  name: string;
  fitmentLine: string;
  priceInr: number;
  compareAtInr?: number;
  fromPrice?: boolean;
  badge?: string;
  image: string;
  isCutout?: boolean;
  bikePreviewImage: string;
  specs: ExhaustSpecTile[];
  finishes?: FinishVariant[];
  footnote?: string;
}

export interface TouringAccessory {
  id: string;
  name: string;
  bikeModel: string;
  priceInr: number;
  compareAtInr?: number;
  badge?: string;
  highlight: string;
  material: string;
}

export const HERO_EXHAUST_SYSTEMS: ExhaustSystem[] = [
  {
    id: "titan-2x2",
    ghostWord: "TITAN",
    series: "TITAN SERIES",
    name: "Full Titanium 2x2 System",
    fitmentLine: "Interceptor 650 & Continental GT 650",
    priceInr: 70000,
    compareAtInr: 80000,
    badge: "Limited Time Intro Price",
    image: "/images/generated/titan-2x2-cutout.png",
    isCutout: true,
    bikePreviewImage: "/images/exhaustOnly/20261108_071652.avif",
    specs: [
      { label: "Material", value: "Titanium", iconKey: "material" },
      { label: "Noise Control", value: "Removable DB Killer", iconKey: "dbkiller" },
      { label: "Sound Note", value: "Distinctive", iconKey: "sound" },
      { label: "ECU Mapping", value: "No Tuning Needed", iconKey: "tuning" },
      { label: "Maintenance", value: "Repackable Body*", iconKey: "repack" },
      { label: "Full System Gain", value: "5+ BHP*", iconKey: "warranty" },
    ],
    footnote: "*Terms apply. See official warranty and product pages on ssmotocorp.com.",
  },
  {
    id: "scrambler-2x2",
    ghostWord: "SCRAMBLER",
    series: "LIMITED EDITION",
    name: "Scrambler Style 2x2 System",
    fitmentLine: "Interceptor 650 & Continental GT 650",
    priceInr: 39000,
    fromPrice: true,
    badge: "Limited Edition",
    image: "/images/generated/scrambler-2x2-cutout.png",
    isCutout: true,
    bikePreviewImage: "/images/exhaustOnly/20261108_071652.avif",
    specs: [
      { label: "Material", value: "304 Stainless Steel", iconKey: "material" },
      { label: "Noise Control", value: "Removable DB Killer", iconKey: "dbkiller" },
      { label: "Sound Note", value: "Distinctive", iconKey: "sound" },
      { label: "ECU Mapping", value: "No Tuning Needed", iconKey: "tuning" },
      { label: "Maintenance", value: "Repackable Body*", iconKey: "repack" },
      { label: "304 SS Body", value: "Lifetime Warranty*", iconKey: "warranty" },
    ],
    footnote: "*Lifetime warranty covers through rust on 304 SS body.",
  },
  {
    id: "fatcans-2x2",
    ghostWord: "FAT CANS",
    series: "SIGNATURE 2x2",
    name: "2x2 Full System Fat Cans",
    fitmentLine: "Interceptor 650 & Continental GT 650",
    priceInr: 36000,
    fromPrice: true,
    badge: "Bestseller",
    image: "/images/generated/fatcans-2x2-clean.png",
    isCutout: false,
    bikePreviewImage: "/images/exhaustOnly/20261108_071652.avif",
    specs: [
      { label: "Material", value: "304 Stainless Steel", iconKey: "material" },
      { label: "Noise Control", value: "Removable DB Killer", iconKey: "dbkiller" },
      { label: "Sound Note", value: "Deep Twin Note", iconKey: "sound" },
      { label: "ECU Mapping", value: "No Tuning Needed", iconKey: "tuning" },
      { label: "Maintenance", value: "Repackable Body*", iconKey: "repack" },
      { label: "304 SS Body", value: "Lifetime Warranty*", iconKey: "warranty" },
    ],
    finishes: [
      {
        id: "brushed-ss",
        label: "Brushed 304 Stainless",
        swatchHex: "#c9ccd1",
        secondaryHex: "#6e737b",
        image: "/images/generated/fatcans-2x2-clean.png",
      },
      {
        id: "matte-black",
        label: "Matte Black Finish",
        swatchHex: "#1e1f24",
        secondaryHex: "#9ca3af",
        image: "/images/generated/slipon-black-clean.png",
      },
    ],
    footnote: "*Representative finish preview shown for slip on and full system cans.",
  },
  {
    id: "adaptable-slipon",
    ghostWord: "SLIP ON",
    series: "ADAPTABLE PAIR",
    name: "Adaptable Slip On Silencer",
    fitmentLine: "Continental GT 650, Interceptor 650 & Shotgun 650",
    priceInr: 21500,
    fromPrice: true,
    badge: "Direct Bolt On",
    image: "/images/generated/slipon-black-clean.png",
    isCutout: false,
    bikePreviewImage: "/images/exhaustOnly/20261108_071652.avif",
    specs: [
      { label: "Material", value: "304 Stainless Steel", iconKey: "material" },
      { label: "Noise Control", value: "Removable DB Killer", iconKey: "dbkiller" },
      { label: "Sound Note", value: "Distinctive", iconKey: "sound" },
      { label: "ECU Mapping", value: "No Tuning Needed", iconKey: "tuning" },
      { label: "Maintenance", value: "Repackable Body*", iconKey: "repack" },
      { label: "304 SS Body", value: "Lifetime Warranty*", iconKey: "warranty" },
    ],
    finishes: [
      {
        id: "matte-black",
        label: "Matte Black Finish",
        swatchHex: "#1e1f24",
        secondaryHex: "#9ca3af",
        image: "/images/generated/slipon-black-clean.png",
      },
      {
        id: "brushed-ss",
        label: "Brushed 304 Stainless",
        swatchHex: "#c9ccd1",
        secondaryHex: "#6e737b",
        image: "/images/generated/fatcans-2x2-clean.png",
      },
    ],
    footnote: "*Black finish available on select 650 models. Confirm exact fitment before ordering.",
  },
];

export const KTM_ACCESSORIES: TouringAccessory[] = [
  {
    id: "adv390-guards",
    name: "Clip On Crash Guards",
    bikeModel: "2025 New KTM Adventure 390",
    priceInr: 6499,
    compareAtInr: 6999,
    badge: "Sale",
    highlight: "Frame mounted impact protection built for off road drops",
    material: "Heavy Duty Powder Coated Steel",
  },
  {
    id: "adv390-rack",
    name: "Touring Tail Rack",
    bikeModel: "2025 New KTM Adventure 390",
    priceInr: 5499,
    compareAtInr: 5999,
    badge: "Sale",
    highlight: "Reinforced luggage mounting plate with tie down slots",
    material: "CNC Cut Steel & Powder Coat",
  },
  {
    id: "adv390-rad",
    name: "Radiator Guard",
    bikeModel: "2025 New KTM Adventure 390",
    priceInr: 1900,
    highlight: "High airflow honeycomb shield against trail stones and debris",
    material: "Rust Resistant Metal Shield",
  },
];
