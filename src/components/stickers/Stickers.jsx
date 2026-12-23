const OUTLINE = "#0B0716";

export function BunnySticker({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Blue bunny sticker">
      <g stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="44" cy="34" rx="10" ry="24" transform="rotate(-10 44 34)" fill="#4DC9FF" />
        <ellipse cx="76" cy="34" rx="10" ry="24" transform="rotate(10 76 34)" fill="#4DC9FF" />
        <ellipse cx="44" cy="36" rx="4.5" ry="14" transform="rotate(-10 44 36)" fill="#B9ECFF" stroke="none" />
        <ellipse cx="76" cy="36" rx="4.5" ry="14" transform="rotate(10 76 36)" fill="#B9ECFF" stroke="none" />
        <circle cx="60" cy="74" r="30" fill="#4DC9FF" />
        <circle cx="50" cy="70" r="3.4" fill={OUTLINE} stroke="none" />
        <circle cx="70" cy="70" r="3.4" fill={OUTLINE} stroke="none" />
        <ellipse cx="60" cy="79" rx="4" ry="3" fill="#FF7FC4" stroke="none" />
        <path d="M60 82v4M60 86q-4 4-8 1M60 86q4 4 8 1" fill="none" strokeWidth="2.5" />
        <ellipse cx="42" cy="80" rx="5" ry="3" fill="#FF7FC4" opacity="0.55" stroke="none" />
        <ellipse cx="78" cy="80" rx="5" ry="3" fill="#FF7FC4" opacity="0.55" stroke="none" />
      </g>
    </svg>
  );
}

export function PlumbobSticker({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cyan crystal sticker">
      <defs>
        <linearGradient id="plumbGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DF9FF" />
          <stop offset="55%" stopColor="#4DA6FF" />
          <stop offset="100%" stopColor="#B57BFF" />
        </linearGradient>
      </defs>
      <g stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M60 8 92 60 60 112 28 60Z" fill="url(#plumbGrad)" />
        <path d="M60 8v104M28 60h64" fill="none" strokeWidth="2" opacity="0.3" />
      </g>
    </svg>
  );
}

export function LlamaSticker({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Lavender llama sticker">
      <g stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 88v14M58 88v14M72 88v14M84 88v14" fill="none" strokeWidth="6" stroke="#C9B6FF" />
        <rect x="34" y="52" width="58" height="40" rx="19" fill="#C9B6FF" />
        <path d="M41 62q19-10 39 0v12q-19 9-39 0z" fill="#FF7FC4" strokeWidth="3" />
        <path d="M84 58q9-6 9-18" fill="none" strokeWidth="13" stroke="#C9B6FF" />
        <ellipse cx="93" cy="38" rx="15" ry="12" fill="#C9B6FF" />
        <path d="M86 28q-3-12 3-14 4 4 3 14" fill="#C9B6FF" />
        <path d="M99 28q4-12 10-11 1 6-5 13" fill="#C9B6FF" />
        <circle cx="88" cy="36" r="2.6" fill={OUTLINE} stroke="none" />
        <circle cx="99" cy="36" r="2.6" fill={OUTLINE} stroke="none" />
        <ellipse cx="94" cy="45" rx="4" ry="2.6" fill="#FF7FC4" stroke="none" />
      </g>
    </svg>
  );
}

export function CowplantSticker({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Mint plant sticker">
      <g stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 96v12" stroke="#3EE6B0" strokeWidth="8" fill="none" />
        <path d="M60 102q-24-4-28-22 22 0 28 13" fill="#3EE6B0" />
        <path d="M60 102q24-4 28-22-22 0-28 13" fill="#3EE6B0" />
        <path d="M34 56q0-30 26-30t26 30q0 22-26 22T34 56Z" fill="#8AF0D2" />
        <path d="M41 30q-8-14 2-18 6 6 4 16" fill="#8AF0D2" />
        <path d="M79 30q8-14-2-18-6 6-4 16" fill="#8AF0D2" />
        <path d="M48 57q12 12 24 0-12 4-24 0" fill={OUTLINE} stroke="none" />
        <ellipse cx="60" cy="64" rx="6" ry="4" fill="#FF7FC4" stroke="none" />
        <circle cx="49" cy="46" r="3" fill={OUTLINE} stroke="none" />
        <circle cx="71" cy="46" r="3" fill={OUTLINE} stroke="none" />
      </g>
    </svg>
  );
}

export function StickerRow({ caption = "studio stickers — collect them all" }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4 md:gap-5">
      <BunnySticker className="h-14 w-14 -rotate-6 drop-shadow-[0_0_18px_rgba(77,201,255,0.5)] drift" />
      <PlumbobSticker className="h-14 w-14 rotate-6 drop-shadow-[0_0_18px_rgba(181,123,255,0.5)]" />
      <LlamaSticker className="h-14 w-14 rotate-3 drop-shadow-[0_0_18px_rgba(255,127,196,0.45)]" />
      <CowplantSticker className="h-14 w-14 -rotate-3 drop-shadow-[0_0_18px_rgba(62,230,176,0.45)]" />
      <span className="mono-label ml-1 text-[hsl(var(--neon-pink))]">{caption}</span>
    </div>
  );
}