// src/pages/GalleryPage.jsx

import { useEffect, useState } from "react";

import Header from "@/components/layout/Header";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryViewer from "@/components/gallery/GalleryViewer";

import { cabillaGallery } from "@/data/galleries/cabilla";

export default function GalleryPage({
  place,
  setPlace,
}) {

const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    setPlace(place);
  }, [place, setPlace]);

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white">
      <Header
        place={place}
        setPlace={setPlace}
        showObservationControls={false}
      />

      <main className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 md:py-8">
        <section className="max-w-[960px] mx-auto">

            <div className="flex items-center justify-between mb-5 gap-3">
            <h1 className="text-base md:text-lg font-medium">
                {cabillaGallery.title}
            </h1>

            <span className="text-xs md:text-sm text-white/70 whitespace-nowrap">
                {cabillaGallery.photos.length} photos
            </span>
            </div>

            <GalleryGrid
            photos={cabillaGallery.photos}
            fundraising={cabillaGallery.fundraising}
            onPhotoSelect={setSelectedIndex}
            />

        </section>
      </main>
            {selectedIndex !== null && (
            <GalleryViewer
            photos={cabillaGallery.photos}
            index={selectedIndex}
            onClose={() => setSelectedIndex(null)}
            onChange={setSelectedIndex}
            />
            )}
    </div>
  );
}