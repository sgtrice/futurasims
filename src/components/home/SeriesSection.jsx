import SectionHeader from "@/components/SectionHeader";
import SeriesCard from "@/components/home/SeriesCard";

export default function SeriesSection({ id, code, title, description, icon, items, className = "" }) {
  if (!items?.length) return null;

  return (
    <section
      id={id}
      className={`mx-auto max-w-[1400px] scroll-mt-20 px-5 py-20 md:px-10 md:py-20 ${className}`}
    >
      <SectionHeader code={code} icon={icon} title={title} description={description} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {items.map((item) => (
          <SeriesCard
            key={item.id}
            item={item}
            className="aspect-[16/11] md:col-span-12 md:aspect-[21/9]"
          />
        ))}
      </div>
    </section>
  );
}