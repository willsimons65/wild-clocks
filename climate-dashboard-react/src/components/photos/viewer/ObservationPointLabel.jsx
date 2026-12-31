import CameraIcon from "@/images/assets/camera.svg";

export default function ObservationPointLabel({ label }) {
  if (!label) return null;

  return (
    <div className="flex items-center justify-center gap-2 text-sm text-white/85">
      <img
        src={CameraIcon}
        alt=""
        aria-hidden="true"
        className="w-4 h-4"
      />

      <span>{label}</span>
    </div>
  );
}