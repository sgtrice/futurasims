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
      className={`icon-glow shrink-0 select-none object-contain ${className}`}
      fittingType="fit"
    />
  );
}