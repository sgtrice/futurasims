import { BunnySticker, PlumbobSticker, CowplantSticker } from "@/components/stickers/Stickers";

const BY_TAG = {
  Series: PlumbobSticker,
  Builds: CowplantSticker,
  Community: BunnySticker,
  build: PlumbobSticker,
  cas: BunnySticker,
  story: CowplantSticker,
  detail: PlumbobSticker,
};

export default function StickerCover({ variant, className = "" }) {
  const Sticker = BY_TAG[variant] || BunnySticker;

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[hsl(var(--card))] ${className}`}
    >
      <div className="absolute inset-0 aurora opacity-80" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
      <Sticker className="relative h-20 w-20 -rotate-6 drop-shadow-[0_0_30px_rgba(77,201,255,0.45)]" />
    </div>
  );
}