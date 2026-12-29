// src/pages/CothillFen.jsx

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Header from "@/components/layout/Header";
import ObservationToolbar from "@/components/layout/ObservationToolbar";
import SentinelBanner from "@/components/sentinel/SentinelBanner";
import CothillBanner from "@/images/assets/cothill-1-banner.webp";

const SITE_ID = "cothill-fen";

const YEARS = [
  { year: 2027 },
];

const VIEWS = ["feed", "trends", "archive"];

export default function CothillFen() {
  const navigate = useNavigate();
  const { view: routeView } = useParams();

  const view = VIEWS.includes(routeView)
    ? routeView
    : "feed";

  const [year, setYear] = useState(2027);
  const [sortOrder, setSortOrder] = useState("newest");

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
            onViewChange={(nextView) =>
              navigate(`/cothill-fen/${nextView}`, {
                replace: true,
              })
            }
          />
        </div>

        {/* CONTENT */}

        <div className="py-8 text-white/50 text-sm">
          {view === "feed" && "No observations available yet."}
          {view === "trends" && "No climate data available yet."}
          {view === "archive" && "No archive entries available yet."}
        </div>

      </main>
    </div>
  );
}