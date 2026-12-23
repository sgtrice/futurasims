import NeonIcon from "@/components/icons/NeonIcon";

export default function SectionHeader({ code, title, description, action, icon }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-4">
        <span className="mono-label text-[hsl(var(--neon-blue))]">{code}</span>
        <span className="h-px flex-1 bg-border" />
        {action}
      </div>
      <div className="mt-5 flex items-center gap-4 md:gap-5">
        {icon && <NeonIcon name={icon} className="h-14 w-14 md:h-16 md:w-16" />}
        <h2 className="font-heading text-3xl font-medium tracking-[-0.02em] md:text-5xl">{title}</h2>
      </div>
      {description && (
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}