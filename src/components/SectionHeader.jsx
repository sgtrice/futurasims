export default function SectionHeader({ code, title, description, action }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-4">
        <span className="mono-label text-[hsl(var(--neon-blue))]">{code}</span>
        <span className="h-px flex-1 bg-border" />
        {action}
      </div>
      <h2 className="mt-5 font-heading text-3xl font-medium tracking-[-0.02em] md:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}