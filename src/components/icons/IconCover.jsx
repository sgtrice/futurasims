import NeonIcon from "@/components/icons/NeonIcon";

const BY_TAG = {
  Series: "curtain",
  Builds: "building",
  Community: "woman",
  Channel: "alien",
  build: "building",
  cas: "woman",
  story: "curtain",
  detail: "alien",
};

export default function IconCover({ variant, className = "" }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[hsl(var(--card))] ${className}`}
    >
      <div className="absolute inset-0 aurora opacity-80" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
      <NeonIcon name={BY_TAG[variant] || "alien"} className="relative h-28 w-28 -rotate-6" />
    </div>
  );
}