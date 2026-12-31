// src/pages/CothillFen.jsx

import { useState } from "react";
import { useNavigate, useParams, useSearchParams, } from "react-router-dom";

import Header from "@/components/layout/Header";
import ObservationToolbar from "@/components/layout/ObservationToolbar";
import SentinelBanner from "@/components/sentinel/SentinelBanner";
import CothillBanner from "@/images/assets/cothill-3-banner.webp";
import ObservationPointSelector from "@/components/ui/ObservationPointSelector";
import MonthBlock from "@/components/layout/MonthBlock";
import { getPhotoManifest } from "@/data/photos/manifests";
import { OBSERVATION_POINTS_BY_PLACE } from "@/config/observationPoints";

const SITE_ID = "cothill-fen";

const OBSERVATION_POINTS =
  OBSERVATION_POINTS_BY_PLACE[SITE_ID];

const YEARS = [
  { year: 2027 },
];

const VIEWS = ["feed", "trends", "archive"];

export default function CothillFen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { view: routeView } = useParams();

  const view = VIEWS.includes(routeView)
    ? routeView
    : "feed";

  const [year, setYear] = useState(2027);
  const [sortOrder, setSortOrder] = useState("oldest");

    const [observationPoint, setObservationPoint] =
    useState(() => {
        const requestedPoint =
        searchParams.get("observationPoint");

    const availablePoint = OBSERVATION_POINTS.find(
      (point) =>
        point.id === requestedPoint &&
        point.available !== false
    );

    return availablePoint?.id ?? OBSERVATION_POINTS[0].id;
  });

    const MONTHS = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December",
    ];

  // Retrieve photographs for the selected observation point
    const photos = getPhotoManifest({
    place: SITE_ID,
    year,
    observationPoint,
    });

    const sortedMonths =
  sortOrder === "newest"
    ? [...MONTHS].reverse()
    : MONTHS;

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white">
      <Header
        place={SITE_ID}
        fixedPlaceLabel="Cothill Fen"
        backTo="/"
        showObservationControls={false}
      />

      <main className="max-w-[1200px] mx-auto p-6 space-y-8 min-[1100px]:space-y-0">

        {/* OBSERVATORY INTRODUCTION */}

        {/* HERO */}

        <SentinelBanner
        title="Cothill Fen"
        landscapeType="Wet woodland and fen"
        sensitivity="water-dependent system"
        image={CothillBanner}
        description="Cothill's wet woodland forms part of a wider fen ecosystem in which water availability and seasonal inundation shape ecological conditions. This proposed Wild Clock will document how the landscape changes through the seasons and over time."
        tracking={[
            "Extent of seasonal inundation",
            "Changes in ground vegetation",
            "Canopy density and light penetration",
            "Timing of leaf flush and fall",
        ]}
        />

        {/* STICKY OBSERVATION TOOLBAR */}

        <div
          className="
            min-[1100px]:sticky
            min-[1100px]:top-[68px]
            min-[1100px]:z-40
            bg-[#1E1E1E]
            min-[1100px]:py-7
            min-[1100px]:mt-2
          "
        >
        <ObservationToolbar
        place={SITE_ID}
        year={year}
        setYear={setYear}
        years={YEARS}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        view={view}
        showMetricControl={false}
        viewpointControl={
            <ObservationPointSelector
            points={OBSERVATION_POINTS}
            selected={observationPoint}
            onChange={setObservationPoint}
            />
        }
        onViewChange={(nextView) =>
            navigate(`/cothill-fen/${nextView}`, {
            replace: true,
            })
        }
        />
        </div>

        {/* CONTENT */}

        {view === "feed" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-5">
            {sortedMonths.map((month) => {
            const monthNumber = MONTHS.indexOf(month) + 1;

            const monthPhotos = photos.filter(
                (photo) => Number(photo.month) === monthNumber
            );

            return (
                <div
                key={`${observationPoint}-${year}-${month}`}
                className="flex flex-col gap-5"
                >
                <MonthBlock
                month={month}
                year={year}
                place={SITE_ID}
                section="photos"
                manifestOnly
                observationPoint={observationPoint}
                photos={monthPhotos}
                />
                <h2 className="text-lg font-medium tracking-tight opacity-90 text-center">
                    {month}
                </h2>
                </div>
            );
            })}
        </div>
        ) : (
        <div className="py-8 text-white/50 text-sm">
            {view === "trends" && "No climate data available yet."}
            {view === "archive" && "No archive entries available yet."}
        </div>
        )}

      </main>
    </div>
  );
}