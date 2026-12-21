import type { BrandName } from "./products";

export interface FitmentModel {
  id: string;
  name: string;
  productIds: string[];
  statusLabel?: string;
}

export interface FitmentBrand {
  brand: BrandName;
  models: FitmentModel[];
}

export const FITMENT_CATALOG: FitmentBrand[] = [
  {
    brand: "Royal Enfield",
    models: [
      {
        id: "gt-650",
        name: "Continental GT 650",
        productIds: ["titan-2x2", "scrambler-2x2", "fatcans-2x2", "adaptable-slipon"],
      },
      {
        id: "int-650",
        name: "Interceptor 650",
        productIds: ["titan-2x2", "scrambler-2x2", "fatcans-2x2", "adaptable-slipon"],
      },
      {
        id: "shotgun-650",
        name: "Shotgun 650",
        productIds: ["adaptable-slipon"],
      },
      {
        id: "super-meteor-650",
        name: "Super Meteor 650",
        productIds: ["adaptable-slipon"],
        statusLabel: "Dedicated 650 cruiser systems available on store",
      },
      {
        id: "bear-650",
        name: "Bear 650",
        productIds: [],
        statusLabel: "Upcoming scrambler 2x1 fitment on store",
      },
      {
        id: "himalayan-450",
        name: "Himalayan 450",
        productIds: [],
        statusLabel: "Free flow header pipes & rally cans on store",
      },
    ],
  },
  {
    brand: "KTM",
    models: [
      {
        id: "adv-390-2025",
        name: "2025 Adventure 390",
        productIds: ["adv390-guards", "adv390-rack", "adv390-rad"],
      },
      {
        id: "adv-390-old",
        name: "Adventure 390 Previous Gen",
        productIds: [],
        statusLabel: "Touring & protection hardware available on store",
      },
    ],
  },
  {
    brand: "Harley-Davidson",
    models: [
      {
        id: "hd-x440",
        name: "Harley Davidson X440",
        productIds: [],
        statusLabel: "Custom X440 exhaust lineup available on store",
      },
    ],
  },
];
