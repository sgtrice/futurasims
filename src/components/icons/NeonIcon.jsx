import { Image } from "@/components/ui/image";
import { ICONS } from "@/lib/icons";

export default function NeonIcon({ name, className = "h-12 w-12", alt }) {
  const icon = ICONS[name];
  if (!icon) return null;

  return (
    <Image
      src={icon.src}
      alt={alt ?? ""}
      aria-hidden={alt ? undefined : "true"}
      className={`shrink-0 select-none object-contain drop-shadow-[0_0_24px_hsl(var(--neon-violet)/0.45)] ${className}`}
      fittingType="fit"
    />
  );
}