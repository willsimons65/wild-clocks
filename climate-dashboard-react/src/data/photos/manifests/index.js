// src/data/photos/manifests/index.js

import cabilla2026Photos from "./cabilla/2026.json";

import cothillWetWoodland2027 from "./cothill-fen/wet-woodland/2027.json";
import cothillOpenFen2027 from "./cothill-fen/open-fen/2027.json";

// Single observation point observatories

export const PHOTO_MANIFESTS = {
  cabilla: {
    2026: cabilla2026Photos,
  },
};

// Multiple observation point observatories

export const OBSERVATION_POINT_MANIFESTS = {
  "cothill-fen": {
    "wet-woodland": {
      2027: cothillWetWoodland2027,
    },
    "open-fen": {
      2027: cothillOpenFen2027,
    },
  },
};

// Shared manifest lookup

export function getPhotoManifest({
  place,
  year,
  observationPoint,
}) {
  if (observationPoint) {
    return (
      OBSERVATION_POINT_MANIFESTS[place]
        ?.[observationPoint]
        ?.[year] ?? []
    );
  }

  return PHOTO_MANIFESTS[place]?.[year] ?? [];
}