
// src/pages/LittleKnepp.jsx

import React, { useEffect } from "react";
import Header from "@/components/layout/Header";

export default function LittleKnepp({ place, setPlace }) {

  useEffect(() => {
    setPlace("little-knepp");
  }, [setPlace]);

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white">

      <Header
        place={place}
        setPlace={setPlace}
        showObservationControls={false}
      />

      <main className="px-6 pt-24 md:pt-48">

        <div className="max-w-[650px] mx-auto text-center text-base md:text-xl leading-6 space-y-8">

          <p>
            Little Knepp was one of the original Wild Clocks
            observation sites and played an important role in
            the development of the project.
          </p>

          <p>
            As Wild Clocks has evolved to focus on Britain's
            woodlands, active observations at Little Knepp
            have concluded. The photographic and environmental
            records collected during its observation period
            have been preserved as part of the project's
            historical archive.
          </p>

        </div>

      </main>

    </div>
  );
}




