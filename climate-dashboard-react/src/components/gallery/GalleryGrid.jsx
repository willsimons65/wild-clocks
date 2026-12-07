// src/components/gallery/GalleryGrid.jsx

import ExternalLinkIcon from "@/images/assets/external-link-2.svg";

// Each number refers to a photograph.
// The second value determines its desktop column span.

const layout = [
  [[1, 2], [2, 1], [3, 1], [4, 2]],
  [[5, 2], [6, 2], [7, 1], [8, 1]],
  [[9, 2], ["fundraising", 2], [10, 2]],
  [[11, 2], [12, 1], [13, 1], [14, 2]],
];

export default function GalleryGrid({
  photos,
  fundraising,
  onPhotoSelect,
}) {
  const items = layout.flat();

  return (
    <div
    className="
        grid grid-cols-2 lg:grid-cols-6
        gap-2.5 lg:gap-3
        lg:auto-rows-[clamp(140px,18vw,210px)]
    "
    >
      {items.map(([item, span]) => {
        const spanClass =
          span === 2
            ? "lg:col-span-2"
            : "lg:col-span-1";

        if (item === "fundraising") {
          return (
            <div
              key="fundraising"
                className={`
                col-span-2 ${spanClass}
                flex flex-col
                items-center justify-center
                text-center
                px-5 py-10
                lg:px-4 lg:py-4
                min-h-[240px] lg:min-h-0
                `}
            >
              <h2 className="text-lg font-medium leading-snug mb-3">
                {fundraising.title}
              </h2>

                <p className="text-sm text-white/80 leading-relaxed mb-4">
                {fundraising.description.before}
                <strong className="font-semibold">
                    {fundraising.description.emphasis}
                </strong>
                {fundraising.description.after}
                </p>

                <a
                href={fundraising.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    inline-flex items-center gap-2
                    text-sm text-emerald-400
                    hover:text-emerald-300
                    transition-colors
                "
                >
                {fundraising.linkLabel}

                <span
                aria-hidden="true"
                className="inline-block w-5 h-5 shrink-0 bg-current"
                style={{
                    mask: `url("${ExternalLinkIcon}") center / contain no-repeat`,
                    WebkitMask: `url("${ExternalLinkIcon}") center / contain no-repeat`,
                }}
                />
                </a>
            </div>
          );
        }

        const photo = photos[item - 1];

        if (!photo) return null;

        return (
        <button
            key={photo.id}
            type="button"
            onClick={() => onPhotoSelect(item - 1)}
            aria-label={`View ${photo.alt}`}
            className={`
            ${spanClass}
            relative overflow-hidden
            ${item === 9 || item === 14 
                ? "col-span-2 aspect-[3/2] lg:aspect-auto"
                : "aspect-[4/5] lg:aspect-auto"}
            group cursor-pointer
            block w-full p-0 border-0 bg-transparent
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white/80
                        `}
                    >
            <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className="
                w-full h-full object-cover
                brightness-90
                transition-[filter] duration-300
                motion-reduce:transition-none
                [@media(hover:hover)_and_(pointer:fine)]:group-hover:brightness-100
            "
            />
        </button>
        );
      })}
    </div>
  );
}