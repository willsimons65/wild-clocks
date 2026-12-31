// src/components/ui/ObservationPointSelector.jsx

import { ChevronDown } from "lucide-react";
import CameraIcon from "@/images/assets/camera.svg";

export default function ObservationPointSelector({
  points = [],
  selected,
  onChange,
}) {
  return (
    <div className="relative inline-flex items-center">

      <img
        src={CameraIcon}
        alt=""
        aria-hidden="true"
        className="absolute left-4 w-4 h-4 pointer-events-none"
      />

      <select
        aria-label="Observation point"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="
          appearance-none
          rounded-full
          border border-white/15
          bg-white/5
          text-sm text-white/85
          pl-10 pr-10 py-2
          cursor-pointer
          hover:bg-white/10
          focus:outline-none
          focus-visible:ring-2
          focus-visible:ring-white/30
          transition-colors
        "
      >
        {points.map((point) => (
        <option
        key={point.id}
        value={point.id}
        disabled={point.available === false}
        className="bg-[#292929] text-white disabled:text-white/35"
        >
        {point.label}
        </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="absolute right-3 w-4 h-4 text-white/60 pointer-events-none"
      />

    </div>
  );
}