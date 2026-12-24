const pillClass = (isActive) =>
  `rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
    isActive
      ? "border-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink))]/15 text-foreground"
      : "border-border text-muted-foreground hover:border-[hsl(var(--neon-pink))] hover:text-[hsl(var(--neon-pink))]"
  }`;

export default function CategoryFilter({ code, options, value, onChange, total }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-14 md:px-10 md:pb-12 md:pt-20">
      <div className="mb-6">
        <p className="mono-label text-[hsl(var(--neon-blue))]">{code}</p>
        <h2 className="mt-3 font-heading text-2xl uppercase tracking-[0.05em] md:text-3xl">
          Browse by category
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => onChange("all")} className={pillClass(value === "all")}>
          All ({total})
        </button>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={pillClass(value === option.value)}
          >
            {option.label} ({option.count})
          </button>
        ))}
      </div>
    </section>
  );
}