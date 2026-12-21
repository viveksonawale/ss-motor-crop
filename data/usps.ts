export interface UspItem {
  id: string;
  num: string;
  title: string;
  detail: string;
  metric: string;
}

export const MARQUEE_CLAIMS: string[] = [
  "304 Stainless Steel Rust Proof Body",
  "Lifetime Warranty* on 304 SS",
  "Removable DB Killers",
  "Repackable Openable Exhaust Body*",
  "No Tuning or Mods Required",
  "5+ BHP Power Gain in Full Systems*",
  "Zero Cost No Card EMI Available",
  "Free Shipping Within Mainland India*",
];

export const SIX_STANDOUT_THINGS: UspItem[] = [
  {
    id: "material",
    num: "01",
    title: "304 Stainless & Titanium",
    detail:
      "Every steel exhaust body is crafted from rust proof 304 grade stainless steel, stepping up to full titanium on the flagship Titan Series.",
    metric: "304 SS & Ti",
  },
  {
    id: "warranty",
    num: "02",
    title: "Lifetime Body Warranty*",
    detail:
      "Engineered for Indian monsoons, coastal humidity, and long highway miles with lifetime protection against through rust on 304 SS bodies.",
    metric: "Lifetime*",
  },
  {
    id: "db-killer",
    num: "03",
    title: "Removable DB Killers",
    detail:
      "Keep the baffles in for a deep street friendly rumble on city commutes, or pull them out in minutes for an unfiltered track note.",
    metric: "Dual Stage",
  },
  {
    id: "repackable",
    num: "04",
    title: "Openable & Repackable*",
    detail:
      "Serviceable end cap construction lets you refresh internal acoustic packing over the years instead of replacing the entire canister.",
    metric: "Serviceable",
  },
  {
    id: "no-tuning",
    num: "05",
    title: "No Tuning or Mods",
    detail:
      "Bolt on installation calibrated to factory fueling tolerances so you get cleaner throttle response without mandatory ECU remapping.",
    metric: "Plug & Ride",
  },
  {
    id: "bhp-gain",
    num: "06",
    title: "5+ BHP Full System Gain*",
    detail:
      "Free flowing mandrel bent headers and tuned collector geometry unlock stronger mid range pull across 2x2 full system setups.",
    metric: "5+ BHP*",
  },
];

export const SOUND_CHAPTERS = [
  { id: "crank", label: "Starter Crank", timeSec: 1.0, hint: "Ignition catch" },
  { id: "idle", label: "Deep Twin Idle", timeSec: 4.0, hint: "Warm bass pulse" },
  { id: "rev1", label: "Throttle Blip One", timeSec: 9.0, hint: "Crisp sweep" },
  { id: "rev2", label: "Throttle Blip Two", timeSec: 12.2, hint: "Peak bark" },
  { id: "kill", label: "Kill Switch", timeSec: 18.0, hint: "Clean settle" },
] as const;
