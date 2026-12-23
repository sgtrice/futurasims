import { useState } from "react";
import DownloadCard from "@/components/DownloadCard";

const CATEGORIES = [
  { value: "all", label: "Everything" },
  { value: "build", label: "Builds" },
  { value: "cas", label: "CAS" },
  { value: "wallpaper", label: "Wallpapers" },
  { value: "poses", label: "Poses" },
];

export default function DownloadsGrid({ items }) {
  const [category, setCategory] = useState("all");
  const counts = items.reduce((acc, item) => {
    if (item.category) acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const visible = category === "all" ? items : items.filter((item) => item.category === category);

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-14 md:px-10 md:py-20">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.filter((option) => option.value === "all" || counts[option.value]).map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setCategory(option.value)}
            className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
              category === option.value
                ? "border-[hsl(var(--neon-violet))] bg-[hsl(var(--neon-violet))]/15 text-foreground"
                : "border-border text-muted-foreground hover:border-[hsl(var(--neon-blue))] hover:text-[hsl(var(--neon-blue))]"
            }`}
          >
            {option.label}
            {option.value !== "all" && counts[option.value] ? ` (${counts[option.value]})` : ""}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {visible.map((item) => (
          <DownloadCard key={item.id} item={item} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-sm text-muted-foreground">Nothing here yet.</p>
      )}

      <p className="mono-label mt-12 border-t border-border/60 pt-6">
        Files are hosted as-is — unzip tray files into your Tray folder before launching the game
      </p>
    </section>
  );
}