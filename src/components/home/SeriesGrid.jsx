import SectionHeader from "@/components/SectionHeader";
import SeriesCard from "@/components/home/SeriesCard";

const LAYOUT = [
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-5 aspect-[16/11]",
  "md:col-span-5 aspect-[16/11]",
  "md:col-span-7 aspect-[16/11]",
];

export default function SeriesGrid({ items }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeader
        code="[ 03 — what i make ]"
        icon="building"
        title="Four kinds of video, one save file."
        description="Pick a lane. Every series has its own rhythm, its own set of rules, and its own folder in the downloads."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {items.map((item, index) => (
          <SeriesCard key={item.id} item={item} className={LAYOUT[index % LAYOUT.length]} />
        ))}
      </div>
    </section>
  );
}