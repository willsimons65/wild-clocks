// src/pages/PhotoViewer.jsx

import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";

import ViewerNavBar from "@/components/photos/viewer/ViewerNavBar";
import CompareActionsRow from "@/components/photos/viewer/CompareActionsRow";
import PhotosView from "@/components/photos/viewer/PhotosView";
import CompareView from "@/components/photos/viewer/CompareView";
import Toast from "@/components/ui/Toast";

import {
  getQueryEnum,
  getQueryNumber,
  setQueryParams,
} from "@/utils/queryState";

import { MONTH_NAMES } from "@/constants/months";
import { getPhotoManifest } from "@/data/photos/manifests";
import { OBSERVATION_POINTS_BY_PLACE } from "@/config/observationPoints";
import ObservationPointLabel from "@/components/photos/viewer/ObservationPointLabel";

function normalizePlaceSlug(raw) {
  if (!raw) return null;
  return String(raw).trim().toLowerCase();
}

function monthSlugToIndex(slug) {
  const lower = String(slug || "").trim().toLowerCase();
  return MONTH_NAMES.findIndex((m) => m.toLowerCase() === lower);
}

const PLACE_META = {
  "little-knepp": {
    title: "Little Knepp",
    feedPath: "/little-knepp",
  },
  "appleton-woods": {
    title: "Appleton Woods",
    feedPath: "/appleton-woods",
  },
    "thousand-year-trust": {
    title: "Thousand Year Trust",
    feedPath: "/thousand-year-trust",
    manifestPlace: "cabilla",
  },
    "cothill-fen": {
    title: "Cothill Fen",
    feedPath: "/cothill-fen",
    manifestPlace: "cothill-fen",
  },
};

export default function PhotoViewer() {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const place = useMemo(() => normalizePlaceSlug(params.place), [params.place]);
  const year = useMemo(() => Number(params.year), [params.year]);
  const monthIndex = useMemo(() => monthSlugToIndex(params.month), [params.month]);

  const placeMeta = PLACE_META[place] || {
    title: "Little Knepp",
    feedPath: "/little-knepp",
  };

  const manifestPlace = placeMeta.manifestPlace || place;

  const manifestOnly = place === "cothill-fen";

  const requestedPoint =
    searchParams.get("observationPoint");

  const selectedPoint =
    OBSERVATION_POINTS_BY_PLACE[place]?.find(
      (point) =>
        point.id === requestedPoint &&
        point.available !== false
    );

  const observationPoint = selectedPoint?.id ?? null;

  const observationPointLabel =
    selectedPoint?.label ?? null;

  const manifestPhotos = useMemo(() => {
  return getPhotoManifest({
    place: manifestPlace,
    year,
    observationPoint,
  });
  }, [manifestPlace, year, observationPoint]);

  const monthPhotos = useMemo(() => {
    if (monthIndex < 0) return [];
    return manifestPhotos.filter(
      (p) => Number(p.month) === monthIndex + 1
    );
  }, [manifestPhotos, monthIndex]);

  // -----------------------------
  // Read initial state from URL
  // -----------------------------
  const urlMode = getQueryEnum(searchParams, "mode", ["photos", "compare"]);
  const urlSlot = getQueryNumber(searchParams, "slot"); // 1..4
  const urlCompareYear = getQueryNumber(searchParams, "compare");
  const urlPhoto = getQueryNumber(searchParams, "photo"); // 1..4

  const [mode, setMode] = useState(urlMode || "compare");

  const [slotIndex, setSlotIndex] = useState(() => {
    if (!urlSlot) return 0;
    return Math.max(0, Math.min(3, urlSlot - 1));
  });

  const [compareYear, setCompareYear] = useState(() => {
    return urlCompareYear || (Number.isFinite(year) ? year - 1 : 2025);
  });

  const comparisonPhotos = useMemo(() => {
  return getPhotoManifest({
    place: manifestPlace,
    year: compareYear,
    observationPoint,
  }).filter(
    (photo) => Number(photo.month) === monthIndex + 1
  );
  }, [
    manifestPlace,
    compareYear,
    observationPoint,
    monthIndex,
  ]);

  const [swapSides, setSwapSides] = useState(false);

  const [activePhotoIndex, setActivePhotoIndex] = useState(() => {
    if (!urlPhoto) return 0;
    return Math.max(0, Math.min(3, urlPhoto - 1));
  });

  // whenever month changes, reset slot to first slot
  useEffect(() => {
    setSlotIndex(0);
  }, [monthIndex]);

  // Reset selected photo only when entering a new album,
  // but do not override explicit ?photo=...
  useEffect(() => {
  if (urlPhoto != null) return;
    setActivePhotoIndex(0);
  }, [place, observationPoint, year, monthIndex, urlPhoto]);

  // Reset swap when selection changes
  useEffect(() => {
    setSwapSides(false);
  }, [
    place,
    observationPoint,
    year,
    monthIndex,
    slotIndex,
    compareYear,
  ]);

  // Toast
  const [toastOpen, setToastOpen] = useState(false);

  // ---------------------------------------
  // Keep local state in sync if URL changes
  // ---------------------------------------
  useEffect(() => {
    if (urlMode && urlMode !== mode) setMode(urlMode);

    if (urlSlot != null) {
      const nextSlotIndex = Math.max(0, Math.min(3, urlSlot - 1));
      if (nextSlotIndex !== slotIndex) setSlotIndex(nextSlotIndex);
    }

    if (urlCompareYear != null && urlCompareYear !== compareYear) {
      setCompareYear(urlCompareYear);
    }

    if (urlPhoto != null) {
      const nextPhotoIndex = Math.max(0, Math.min(3, urlPhoto - 1));
      if (nextPhotoIndex !== activePhotoIndex) {
        setActivePhotoIndex(nextPhotoIndex);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // ---------------------------------------
  // Write state → URL
  // ---------------------------------------
  useEffect(() => {
    if (!place || !Number.isFinite(year) || monthIndex < 0) return;

    const next = setQueryParams(searchParams, {
      mode,
      slot: slotIndex + 1,
      compare: compareYear,
      photo: activePhotoIndex + 1,
    });

    const currentStr = searchParams.toString();
    const nextStr = next.toString();
    if (currentStr === nextStr) return;

    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, slotIndex, compareYear, activePhotoIndex, place, year, monthIndex]);

  // If main year changes, ensure compare year stays sensible
  useEffect(() => {
    if (!Number.isFinite(year)) return;
    if (compareYear === year) setCompareYear(year - 1);
  }, [year, compareYear]);

  // Sync slot with selected photo only in Photos mode
  useEffect(() => {
    if (mode !== "photos") return;
    setSlotIndex(activePhotoIndex);
  }, [mode, activePhotoIndex]);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setToastOpen(true);
    } catch {
      window.prompt("Copy this link:", window.location.href);
      setToastOpen(true);
    }
  }

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white">
      <Toast
        isOpen={toastOpen}
        message="Link copied"
        onClose={() => setToastOpen(false)}
      />

      <ViewerNavBar
        title={placeMeta.title}
        mode={mode}
        setMode={setMode}
        months={MONTH_NAMES}
        monthIndex={monthIndex}
        onMonthChange={(nextMonthIndex) => {
          const monthSlug = MONTH_NAMES[nextMonthIndex]?.toLowerCase();
          if (!monthSlug) return;

          navigate(
            `/viewer/${params.place}/${year}/${monthSlug}?${searchParams.toString()}`,
            { replace: false }
          );
        }}
        maxSlots={4}
        slotIndex={slotIndex}
        onSlotChange={(i) => setSlotIndex(i)}
        slotEnabled={mode === "compare"}
        onBack={() => {
          const query = observationPoint
            ? `?observationPoint=${encodeURIComponent(observationPoint)}`
            : "";

          navigate(`${placeMeta.feedPath}${query}`);
        }}
      />

      {mode === "compare" ? (
        <CompareActionsRow
          onSwap={() => setSwapSides((v) => !v)}
          onShare={handleShare}
          swapDisabled={false}
        />
      ) : null}

      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {mode === "photos" ? (
          <PhotosView
            key={`${place}-${observationPoint}`}
            place={place}
            year={year}
            monthIndex={monthIndex}
            activeIndex={activePhotoIndex}
            setActiveIndex={setActivePhotoIndex}
            photos={monthPhotos}
            manifestOnly={manifestOnly}
            observationPointLabel={observationPointLabel}
          />
        ) : (
          <div className="space-y-4">
            <ObservationPointLabel
              label={observationPointLabel}
            />

            <CompareView
              key={`${place}-${observationPoint}`}
              place={place}
              monthIndex={monthIndex}
              slotIndex={slotIndex}
              primaryYear={year}
              compareYear={compareYear}
              swapSides={swapSides}
              photos={monthPhotos}
              comparisonPhotos={comparisonPhotos}
              manifestOnly={manifestOnly}
            />
          </div>
        )}
      </main>
    </div>
  );
}

