// src/App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Login still exists but no longer used
import Login from "@/pages/Login";

import Home from "@/pages/Home";
import LittleKnepp from "@/pages/LittleKnepp";
import AppletonWoods from "@/pages/AppletonWoods";
import ThousandYearTrust from "@/pages/ThousandYearTrust";
import CothillFen from "@/pages/CothillFen";
import CabillaFutureHeatStressPrototype from "@/pages/prototypes/CabillaFutureHeatStressPrototype";
import littleKneppClimate from "@/data/aggregates/little-knepp.json";
import appletonWoodsClimate from "@/data/aggregates/appleton-woods.json";
import About from "@/pages/About";
import FieldNotes from "@/pages/FieldNotes";
import InsightsPage from "@/components/insights/InsightsPage";
import PhotoViewer from "@/pages/PhotoViewer";
import GalleryPage from "@/pages/GalleryPage";

import {
  isMetricAvailable,
  getDefaultMetricForPlace,
} from "@/config/metricAvailability";

import ArchiveReview from "@/pages/ArchiveReview";

export default function App() {
  const DEFAULT_YEAR = 2026;

  const [year, setYear] = useState(() => {
    const stored = localStorage.getItem("wildclocks:year");
    return stored ? Number(stored) : DEFAULT_YEAR;
  });

  const [place, setPlace] = useState(() => {
    const stored = localStorage.getItem("wildclocks:place");

    return stored && stored !== "little-knepp"
      ? stored
      : "appleton-woods";
  });

  const [metric, setMetric] = useState(() => {
    return getDefaultMetricForPlace(place);
  });

  const climateData =
    place === "appleton-woods"
      ? appletonWoodsClimate
      : littleKneppClimate;

  useEffect(() => {
    localStorage.setItem("wildclocks:year", String(year));
  }, [year]);

  useEffect(() => {
    localStorage.setItem("wildclocks:place", place);

    const defaultMetric = getDefaultMetricForPlace(place);
    setMetric(defaultMetric);
  }, [place]);

  useEffect(() => {
  if (!isMetricAvailable(place, metric)) {
    setMetric(getDefaultMetricForPlace(place));
  }
  }, [place, metric]);

  useEffect(() => {
  localStorage.setItem("wildclocks:metric", metric);
  }, [metric]);

  return (
    <Router>
      <div className="min-h-screen bg-[#1E1E1E] text-white flex flex-col">
        <div className="flex-1">
          <Routes>

            {/* Login route kept but unused */}
            <Route path="/login" element={<Login />} />

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route
              path="/little-knepp"
              element={
                <LittleKnepp
                  place="little-knepp"
                  setPlace={setPlace}
                />
              }
            />

            <Route
              path="/appleton-woods"
              element={
                <AppletonWoods
                  year={year}
                  setYear={setYear}
                  place="appleton-woods"
                  setPlace={setPlace}
                  metric={metric}
                  setMetric={setMetric}
                />
              }
            />

            <Route
              path="/thousand-year-trust/gallery"
              element={
                <GalleryPage
                  place="thousand-year-trust"
                  setPlace={setPlace}
                />
              }
            />

            {/* Prevent access to Cothill viewer in production */}
            {!import.meta.env.DEV && (
              <Route
                path="/viewer/cothill-fen/:year/:month"
                element={<Navigate to="/" replace />}
              />
            )}

            {/* Cothill Fen — local development only */}
            {import.meta.env.DEV && (
              <Route
                path="/cothill-fen/:view?"
                element={<CothillFen />}
              />
            )}

            <Route
              path="/thousand-year-trust/:view?"
              element={
                <ThousandYearTrust
                  year={year}
                  setYear={setYear}
                  place="thousand-year-trust"
                  setPlace={setPlace}
                  metric={metric}
                  setMetric={setMetric}
                />
              }
            />

            <Route
              path="/prototypes/cabilla-future-heat-stress"
              element={
                <CabillaFutureHeatStressPrototype
                  year={year}
                  setYear={setYear}
                  place="thousand-year-trust"
                  setPlace={setPlace}
                  metric={metric}
                  setMetric={setMetric}
                />
              }
            />

            <Route
              path="/viewer/:place/:year/:month"
              element={<PhotoViewer />}
            />

            <Route
              path="/insights"
              element={
                <InsightsPage
                  year={year}
                  setYear={setYear}
                  place={place}
                  climateData={climateData}
                />
              }
            />

            <Route path="/field-notes" element={<FieldNotes />} />

            <Route path="/parklands" 
            element={<Navigate 
            to="/little-knepp" replace />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />

            <Route
              path="/archive/review/:id"
              element={<ArchiveReview />}
            />

          </Routes>
        </div>
      </div>
    </Router>
  );
}
















