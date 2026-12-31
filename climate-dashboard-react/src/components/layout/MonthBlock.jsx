// src/components/layout/MonthBlock.jsx

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PhotoGrid from "@/components/photos/PhotoGrid";
import ChartCard from "@/components/layout/ChartCard";

import TemperatureChart from "@/components/charts/TemperatureChart";
import RainfallChart from "@/components/charts/RainfallChart";
import HumidityChart from "@/components/charts/HumidityChart";
import PhotoperiodChart from "@/components/charts/PhotoperiodChart";

import CabillaMicroclimateChart from "@/components/charts/CabillaMicroclimateChart";
import CabillaDailyMicroclimateChart from "@/components/charts/CabillaDailyMicroclimateChart";
import CabillaRainfallSummary from "@/components/charts/CabillaRainfallSummary";
import CabillaRainfallChart from "@/components/charts/CabillaRainfallChart";
import CanopyBufferingChart from "@/components/charts/CanopyBufferingChart";
import CanopyBufferingSummary from "@/components/charts/CanopyBufferingSummary";

import { MONTH_NAMES } from "@/constants/months";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const HEATWAVE_THRESHOLDS = {
  "appleton-woods": 27,
  "littleknepp": 27,
  "thousand-year-trust": 25,
};

export default function MonthBlock({
  month,
  year,
  place,
  metric,
  section = "all",
  bufferingMetric = "cooling",
  onBufferingMetricChange,
  data,
  fullData,
  temperatureData,
  microclimateDailyData,
  ecowittMonthlyData,
  ecowittDailyData,
  rainfallDailyData,
  photos = [],
  manifestOnly = place === "thousand-year-trust",
  observationPoint = null,
  }) {
  const navigate = useNavigate();
  const [microclimateMetric, setMicroclimateMetric] = useState("temperature");

  const [microclimateLocation, setMicroclimateLocation] =
  useState("outside");

  const [comparisonFocus, setComparisonFocus] =
  useState("outside");

  const heatwaveThreshold =
  HEATWAVE_THRESHOLDS[place] ?? null;

  const monthIndex0 = MONTHS.indexOf(month);
  const monthIndex = monthIndex0 + 1;

  const monthSlug = useMemo(() => {
    return (MONTH_NAMES[monthIndex0] || month).toLowerCase();
  }, [monthIndex0, month]);

  const hasData = Array.isArray(data) && data.length > 0;

  const monthRows = hasData
    ? data.filter(
        (d) =>
          Number(d.year) === Number(year) &&
          d.month === month
      )
    : [];

const renderChart = () => {
  switch (metric) {
    case "temperature":
      return (
      <TemperatureChart
        data={monthRows}
        month={month}
        monthIndex={monthIndex}
        year={year}
        heatwaveThreshold={heatwaveThreshold}
      />
      );

case "rainfall":
  if (rainfallDailyData) {
    return (
      <div className="space-y-5">
        <CabillaRainfallSummary
          dailyData={rainfallDailyData}
          year={year}
          monthIndex={monthIndex}
        />

        {place === "thousand-year-trust" ? (
          <CabillaRainfallChart
            dailyData={rainfallDailyData}
            year={year}
            monthIndex={monthIndex}
          />
        ) : (
          <RainfallChart
            data={monthRows}
            month={month}
            monthIndex={monthIndex}
            year={year}
          />
        )}
      </div>
    );
  }

  return (
    <RainfallChart
      data={monthRows}
      month={month}
      monthIndex={monthIndex}
      year={year}
    />
  );

      case "humidity":
        return (
          <HumidityChart
            data={monthRows}
            month={month}
            monthIndex={monthIndex}
            year={year}
          />
        );

      case "photoperiod":
        return (
          <PhotoperiodChart
            data={monthRows}
            month={month}
            monthIndex={monthIndex}
            year={year}
          />
        );

      case "canopy-buffering": {
        if (place !== "thousand-year-trust") {
          return null;
        }

        const dailyRecords =
          ecowittDailyData?.years?.[String(year)]?.[
            String(monthIndex)
          ] ?? {};

        const hasSoilMoisture = Object.values(
          dailyRecords
        ).some(
          (record) =>
            Number.isFinite(record?.soilMoisture?.mean)
        );

        if (!hasSoilMoisture) {
          return null;
        }

        return (
          <CanopyBufferingChart
            dailyData={ecowittDailyData}
            year={year}
            monthIndex={monthIndex}
            metric={bufferingMetric}
          />
        );
      }

        case "microclimate":
          if (place !== "thousand-year-trust") {
            return (
              <div className="px-4 pb-6 text-center text-sm text-white/45">
                Microclimate data is not available for this site yet
              </div>
            );
          }

          return (
            <div className="space-y-0">
              <CabillaMicroclimateChart
                data={temperatureData}
                ecowittData={ecowittMonthlyData}
                monthIndex={monthIndex}
                year={year}
                selectedMetric={microclimateMetric}
                onMetricChange={setMicroclimateMetric}
                location={
                  microclimateLocation === "compare"
                    ? comparisonFocus
                    : microclimateLocation
                }
                view={microclimateLocation}
                comparisonFocus={comparisonFocus}
                onComparisonFocusChange={setComparisonFocus}
              />

              <CabillaDailyMicroclimateChart
                dailyData={microclimateDailyData}
                ecowittData={ecowittDailyData}
                year={year}
                monthIndex={monthIndex}
                metric={microclimateMetric}
                location={
                  microclimateLocation === "compare"
                    ? comparisonFocus
                    : microclimateLocation
                }
                view={microclimateLocation}
                comparisonFocus={comparisonFocus}
                heatwaveThreshold={
                  microclimateLocation === "outside"
                    ? heatwaveThreshold
                    : null
                }
              />
            </div>
          );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-2 relative overflow-visible">
      {section !== "charts" && (
        <div className="rounded-2xl bg-[#1E1E1E] relative">
          <PhotoGrid
            photos={photos}
            manifestOnly={manifestOnly}
            month={monthIndex}
            year={year}
            place={place}
            onPhotoClick={(i) => {
              const params = new URLSearchParams({
                mode: "photos",
                photo: String(i + 1),
              });

              if (observationPoint) {
                params.set("observationPoint", observationPoint);
              }

              navigate(
                `/viewer/${place}/${year}/${monthSlug}?${params.toString()}`,
                { state: { from: "feed" } }
              );
            }}
          />
        </div>
      )}

      {section !== "photos" && (

      <ChartCard>
        <div className="relative overflow-visible">
          <div className="px-4 pt-2 pb-5 flex flex-col items-center justify-center">
            <h2 className="text-lg font-medium tracking-tight opacity-90">
              {month}
            </h2>


        {metric === "microclimate" &&
          place === "thousand-year-trust" &&
          ecowittMonthlyData?.years?.[String(year)]?.[String(monthIndex)] && (
            <div
              className="mt-2 inline-flex items-center rounded-full border border-white/20 bg-black/20 p-0.5"
              role="group"
              aria-label="Microclimate view"
            >
              {[
                { value: "outside", label: "Outside" },
                { value: "underCanopy", label: "Under canopy" },
                { value: "compare", label: "Compare" },
              ].map((option) => {
                const isSelected =
                  microclimateLocation === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setMicroclimateLocation(option.value);

                      if (
                        option.value !== "outside" &&
                        microclimateMetric === "radiation"
                      ) {
                        setMicroclimateMetric("temperature");
                      }
                    }}
                    aria-pressed={isSelected}
                    className={`
                      rounded-full px-2.5 py-1
                      text-[11px] leading-none
                      transition-colors
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-white/70
                      ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "text-white/45 hover:text-white/80"
                      }
                    `}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}


      </div>

          {metric === "canopy-buffering" &&
            place === "thousand-year-trust" && (
              <div className="px-1 pb-5">
                <CanopyBufferingSummary
                  monthlyData={ecowittMonthlyData}
                  year={year}
                  monthIndex={monthIndex}
                  selectedMetric={bufferingMetric}
                  onMetricChange={onBufferingMetricChange}
                />
              </div>
            )}

          {renderChart()}
        </div>
      </ChartCard>
      )}

    </div>
  );
}






