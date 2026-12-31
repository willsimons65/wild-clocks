// src/data/photos/photoIndex.js

export function makeSlotKey(
  place,
  year,
  monthIndex,
  slotIndex,
  observationPoint
) {
  const month = monthIndex + 1;
  const slot = slotIndex + 1;

  const locationKey = observationPoint
    ? `${place}__${observationPoint}`
    : place;

  return `${locationKey}__${year}__m${String(month).padStart(2, "0")}__s${slot}`;
}

export function sortPhotosDeterministically(a, b) {
  const aShot = Number.isFinite(a.shot) ? a.shot : 9999;
  const bShot = Number.isFinite(b.shot) ? b.shot : 9999;
  if (aShot !== bShot) return aShot - bShot;

  // final stable tie-breaker
  return String(a.id).localeCompare(String(b.id));
}

function normalizePhotoUrl(url) {
  if (!url) return url;

  // If already absolute, leave it alone
  if (/^https?:\/\//i.test(url)) return url;

  const base = import.meta.env.VITE_R2_PUBLIC_BASE_URL;
  if (!base) return url;

  // base might be like "https://<r2-domain>" OR ".../photos"
  const baseNoSlash = String(base).replace(/\/+$/, "");

  // Your manifests currently store "/photos/<place>/<year>/<month>/<file>"
  // If base is the bucket root, drop "/photos" prefix.
  if (url.startsWith("/photos/")) {
    return `${baseNoSlash}${url.replace(/^\/photos/, "")}`;
  }

  // Any other leading-slash path
  if (url.startsWith("/")) {
    return `${baseNoSlash}${url}`;
  }

  // Plain relative path
  return `${baseNoSlash}/${url}`;
}

export function buildPhotoIndex(manifests) {
  const photosBySlot = new Map();

  for (const manifest of manifests || []) {
    const {
      place,
      year,
      photos,
      observationPoint,
    } = manifest || {};

    if (!place || !Number.isFinite(year) || !Array.isArray(photos)) continue;

    for (const p of photos) {
      const monthIndex = Number(p.month) - 1; // month is 1–12 in manifest
      const slotIndex = Number(p.slot) - 1;   // slot is 1–4 in manifest

      if (
        !Number.isFinite(monthIndex) ||
        monthIndex < 0 ||
        monthIndex > 11 ||
        !Number.isFinite(slotIndex) ||
        slotIndex < 0 ||
        slotIndex > 3
      ) {
        // ignore invalid rows
        continue;
      }

      const key = makeSlotKey(
        place,
        year,
        monthIndex,
        slotIndex,
        p.observationPoint ?? observationPoint
      );
      const arr = photosBySlot.get(key) || [];
        arr.push({
        ...p,
        url: normalizePhotoUrl(p.url),
        });
       photosBySlot.set(key, arr);
    }
  }

  // deterministically sort each slot bucket
  for (const [key, arr] of photosBySlot.entries()) {
    arr.sort(sortPhotosDeterministically);
    photosBySlot.set(key, arr);
  }

  return { photosBySlot };
}

export function getPhotosForSlot(
  index,
  { place, year, monthIndex, slotIndex, observationPoint }
) {
  if (!index?.photosBySlot) return [];

  const key = makeSlotKey(
    place,
    year,
    monthIndex,
    slotIndex,
    observationPoint
  );

  return index.photosBySlot.get(key) || [];
}

export function getLeadPhoto(index, options) {
  const photos = getPhotosForSlot(index, options);

  return photos.length ? photos[0] : null;
}

export function hasSlotData(index, options) {
  return getPhotosForSlot(index, options).length > 0;
}
