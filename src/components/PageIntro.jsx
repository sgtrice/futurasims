import NeonIcon from "@/components/icons/NeonIcon";

export default function PageIntro({ code, title, description, children, icon }) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 aurora opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24">
        <p className="mono-label text-[hsl(var(--neon-pink))]">{code}</p>
        <div className="mt-5 flex items-center gap-4 md:gap-5">
          {icon && <NeonIcon name={icon} className="h-16 w-16 md:h-20 md:w-20" />}
          <h1 className="max-w-3xl font-heading text-4xl font-medium leading-[1.02] tracking-[-0.03em] md:text-6xl">
            {title}
          </h1>
        </div>
        {description && (
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}