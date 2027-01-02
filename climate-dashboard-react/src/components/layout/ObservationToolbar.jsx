// src/components/layout/ObservationToolbar.jsx

import YearSelector from "@/components/ui/YearSelector";
import MetricSelector from "@/components/ui/MetricSelector";
import MonthSortControl from "@/components/ui/MonthSortControl";
import { getObservationYears } from "@/utils/observationYears";

const DEFAULT_YEARS = getObservationYears();

const VIEWS = [
  { value: "feed", label: "Observations" },
  { value: "trends", label: "Trends" },
  { value: "archive", label: "Archive" },
];

export default function ObservationToolbar({
  place,
  year,
  setYear,
  metric,
  setMetric,
  sortOrder,
  setSortOrder,
  view,
  onViewChange,
  years = DEFAULT_YEARS,
  viewpointControl = null,
  showMetricControl = true,
}) {
  const isObservations = view === "feed";

  return (
    <div
      className="
        relative z-20
        grid grid-cols-1
        min-[1100px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
        min-[1100px]:min-h-[36px]
        items-center gap-4
      "
    >

      {/* LEFT — Temporal controls */}

      <div
        className="
          order-2 min-[1100px]:order-1
          flex flex-wrap items-center justify-center
          min-[1100px]:justify-start gap-3
        "
      >
        {isObservations && (
          <>
            <YearSelector
              years={years}
              selectedYear={year}
              onYearChange={setYear}
              compact
            />

            <MonthSortControl
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
            />
          </>
        )}
      </div>

      {/* CENTRE — Content navigation */}

      <div
        className="
          order-1 min-[1100px]:order-2
          flex justify-center
        "
      >
        <div className="inline-flex rounded-full border border-white/15 bg-black/20 p-0.5 text-sm">
          {VIEWS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => onViewChange(value)}
              aria-pressed={view === value}
              className={`rounded-full px-4 sm:px-8 py-1 transition-colors ${
                view === value
                  ? "bg-white/15 text-white"
                  : "text-white/55 hover:text-white/80"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT — Observation controls */}

      <div
        className="
          order-3
          flex flex-wrap items-center justify-center
          min-[1100px]:justify-end gap-3
        "
      >
        {isObservations && (
          <>
          {showMetricControl && (
            <MetricSelector
              selected={metric}
              onChange={setMetric}
              place={place}
            />
          )}

          {viewpointControl}
          </>
        )}
      </div>
    </div>
  );
}
