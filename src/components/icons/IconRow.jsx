import NeonIcon from "@/components/icons/NeonIcon";

const ROW = [
  { name: "building", tilt: "-rotate-6" },
  { name: "cat", tilt: "rotate-6" },
  { name: "panda", tilt: "rotate-3" },
  { name: "curtain", tilt: "-rotate-3" },
];

export default function IconRow({ caption = "the studio icons" }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4 md:gap-5">
      {ROW.map((icon) => (
        <NeonIcon key={icon.name} name={icon.name} className={`h-14 w-14 ${icon.tilt}`} />
      ))}
      <span className="mono-label ml-1 text-[hsl(var(--neon-pink))]">{caption}</span>
    </div>
  );
}