// src/components/gallery/GalleryViewer.jsx

import { useEffect, useRef } from "react";
import "./GalleryViewer.css";

export default function GalleryViewer({
  photos,
  index,
  onClose,
  onChange,
}) {
  const dialogRef = useRef(null);

  const photo = photos[index];

  const hasPrev = index > 0;
  const hasNext = index < photos.length - 1;

  // Open the modal and restore focus when closed
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;

    dialog.showModal();

    return () => {
      dialog.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  // Keyboard navigation
  function handleKeyDown(event) {
    if (event.key === "ArrowLeft" && hasPrev) {
      event.preventDefault();
      onChange(index - 1);
    }

    if (event.key === "ArrowRight" && hasNext) {
      event.preventDefault();
      onChange(index + 1);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Gallery photo viewer"
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
        fixed inset-0 m-0
        w-full h-full
        max-w-none max-h-none
        bg-[#1E1E1E] text-white
        p-0 overflow-hidden
      "
    >
      <div className="flex flex-col h-full">

        {/* HEADER */}

        <div
          className="
            relative flex items-center
            justify-between
            px-6 py-4
            border-b border-white/10
          "
        >
          <span className="text-lg font-medium">
            A portrait of Cabilla
          </span>

          <span
            aria-live="polite"
            aria-atomic="true"
            className="
              text-sm text-white/70
              ml-auto mr-4
              md:absolute md:left-1/2
              md:-translate-x-1/2
              md:m-0
            "
          >
            {index + 1} of {photos.length}
          </span>

          <button
            type="button"
            autoFocus
            aria-label="Close gallery viewer"
            onClick={onClose}
            className="
              w-10 h-10 shrink-0
              rounded-full
              bg-white/5 border border-white/20
              text-2xl text-white/80
              hover:text-white hover:bg-white/10
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-white
              transition-colors
            "
          >
            ×
          </button>
        </div>

        {/* PHOTOGRAPH */}

        <div
        className="
            relative flex-1 min-h-0
            flex items-center justify-center
            px-12 md:px-24
            pt-6 pb-2
        "
        >

        <figure
        key={photo.id}
        className="
            gallery-photo-fade
            m-0
            flex flex-col items-center
            max-w-full h-full
            min-w-0
        "
        >
        {/* PHOTOGRAPH */}

        <div
            className="
            flex-1 min-h-0
            flex items-center justify-center
            w-full
            "
        >
            <img
            src={photo.src}
            alt={photo.alt}
            draggable={false}
            className="
                block
                max-w-full max-h-full
                w-auto h-auto
                object-contain
            "
            />
        </div>

        {/* CAPTION AND PHOTOGRAPHER CREDIT */}

        <figcaption
            className="
            shrink-0
            w-full max-w-[1000px]
            min-h-[100px]
            pt-4
            text-center
            "
        >
            {photo.caption && (
            <p className="text-sm text-white/90 leading-relaxed text-balance">
                {photo.caption}
            </p>
            )}

            {photo.photographer && (
            <p className="mt-1.5 text-xs text-white/60">
                Photograph: {photo.photographer}
            </p>
            )}
        </figcaption>
        </figure>

          {/* PREVIOUS */}

          <button
            type="button"
            aria-label="Previous photograph"
            aria-disabled={!hasPrev}
            onClick={() => {
              if (hasPrev) onChange(index - 1);
            }}
            className="
              absolute left-1 md:left-6
              top-1/2 -translate-y-1/2
              w-10 h-12
              text-4xl md:text-5xl
              text-white
              hover:text-white/70
              aria-disabled:opacity-30
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-white
            "
          >
            ‹
          </button>

          {/* NEXT */}

          <button
            type="button"
            aria-label="Next photograph"
            aria-disabled={!hasNext}
            onClick={() => {
              if (hasNext) onChange(index + 1);
            }}
            className="
              absolute right-1 md:right-6
              top-1/2 -translate-y-1/2
              w-10 h-12
              text-4xl md:text-5xl
              text-white
              hover:text-white/70
              aria-disabled:opacity-30
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-white
            "
          >
            ›
          </button>
        </div>

      </div>
    </dialog>
  );
}