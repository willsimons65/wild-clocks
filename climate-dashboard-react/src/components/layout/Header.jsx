// src/components/layout/Header.jsx

import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import PlaceSelector from "@/components/ui/PlaceSelector";
import YearSelector from "@/components/ui/YearSelector";
import MetricSelector from "@/components/ui/MetricSelector";
import InfoTooltip from "@/components/ui/tooltip/InfoTooltip";
import ViewToggle from "@/components/layout/ViewToggle";
import GalleryIcon from "@/images/assets/gallery-1.svg";
import NavPill from "@/components/ui/NavPill";
import { places } from "@/data/places";
import { getObservationYears } from "@/utils/observationYears";

export default function Header({
  place,
  setPlace,
  year,
  setYear,
  metric,
  setMetric,
  showObservationControls = true,
  showGalleryLink = false,
  fixedPlaceLabel = null,
  backTo = null,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const viewMode =
    location.pathname === "/insights" ? "insights" : "feed";

  const SHOW_VIEW_TOGGLE = false;

  function handleBack() {
    if (backTo) {
      navigate(backTo);
      return;
    }

  const pathname = location.pathname;

    if (pathname === "/thousand-year-trust/gallery") {
      navigate("/thousand-year-trust");
      return;
    }

    const isPlacePage = places.some(
      (p) => pathname === `/${p.slug}`
    );

    const isInsights = pathname === "/insights";

    if (isPlacePage || isInsights) {
      navigate("/");
      return;
    }

    navigate(-1);
  }

  const years = getObservationYears(2025);

  const metricControl = (
    <MetricSelector
      selected={metric}
      onChange={setMetric}
      place={place}
      disabled={viewMode === "insights"}
      subtle={viewMode === "insights"}
    />
  );

  return (
    <header className="sticky top-0 z-50 bg-[#1E1E1E]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4">

        {/* ROW A — Context Bar */}

        <div className="py-4 flex items-center justify-between relative">

          {SHOW_VIEW_TOGGLE && (
            <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
              <ViewToggle />
            </div>
          )}

          {/* LEFT — Back and place */}

          <div className="flex items-center gap-3 min-w-0 flex-1">
            <NavPill
              onClick={handleBack}
              ariaLabel="Back"
              variant="icon"
            >
              <ArrowLeft className="w-5 h-5" />
            </NavPill>

            <div className="min-w-0 flex-1 flex items-center">
            {fixedPlaceLabel ? (
              <span className="text-sm font-medium truncate">
                {fixedPlaceLabel}
              </span>
            ) : (
              <PlaceSelector
                place={place}
                setPlace={setPlace}
                className="min-w-0 max-w-[16ch] md:max-w-none"
              />
            )}
            </div>
          </div>

          {/* RIGHT — Gallery and observation controls */}

          <div className="flex items-center gap-3 shrink-0">

          {showGalleryLink && (
            <div className="mr-2">
              <NavPill
                onClick={() => navigate("/thousand-year-trust/gallery")}
                ariaLabel="Open Cabilla gallery"
              >
                <img
                  src={GalleryIcon}
                  alt=""
                  aria-hidden="true"
                  className="w-4 h-4 mr-1"
                />

                <span className="hidden sm:inline">
                  Gallery
                </span>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline text-[1.5em] leading-none"
                >
                  ›
                </span>
              </NavPill>
            </div>
          )}

            {showObservationControls && (
              <>
                <YearSelector
                  years={years}
                  selectedYear={year}
                  onYearChange={setYear}
                  compact
                />

                <div className="hidden md:block">
                  {viewMode === "insights" ? (
                    <InfoTooltip
                      content="In Insights, metrics are viewed together rather than individually."
                      maxWidth="260px"
                      hideIcon
                    >
                      {metricControl}
                    </InfoTooltip>
                  ) : (
                    metricControl
                  )}
                </div>
              </>
            )}

          </div>
        </div>

        {/* ROW B — Mobile controls */}

        {showObservationControls && (
          <div className="pb-4 md:hidden grid grid-cols-[1fr_auto_1fr] items-center">
            <div />

            <div className="flex justify-center">
              {SHOW_VIEW_TOGGLE ? <ViewToggle /> : null}
            </div>

            <div className="flex justify-end">
              {viewMode === "feed" ? metricControl : <div />}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}





 
