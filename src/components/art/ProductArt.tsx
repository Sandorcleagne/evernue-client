import type { ArtKey } from "@/lib/types";

// Placeholder illustrations in the Evernue palette. Replace with next/image product photos
// (Cloudinary) once real photos exist.
export function ProductArt({ art, className = "w-32" }: { art: ArtKey; className?: string }) {
  const svg = (children: React.ReactNode) => (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">{children}</svg>
  );
  switch (art) {
    case "lunchbox":
      return svg(<>
        <rect x="16" y="46" width="88" height="52" rx="12" className="fill-forest" />
        <rect x="16" y="34" width="88" height="22" rx="8" className="fill-gold" />
        <path d="M44 34v-6a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v6" fill="none" strokeWidth="5" className="stroke-forest" />
        <rect x="28" y="68" width="64" height="5" rx="2.5" className="fill-cream" opacity=".6" />
      </>);
    case "bottle":
      return svg(<>
        <rect x="44" y="12" width="32" height="14" rx="4" className="fill-forest" />
        <rect x="34" y="26" width="52" height="86" rx="16" className="fill-gold" />
        <rect x="34" y="60" width="52" height="22" className="fill-forest" />
      </>);
    case "spoons":
      return svg(<>
        <ellipse cx="34" cy="32" rx="12" ry="16" className="fill-forest" /><rect x="31" y="46" width="6" height="58" rx="3" className="fill-forest" />
        <ellipse cx="60" cy="32" rx="12" ry="16" className="fill-gold" /><rect x="57" y="46" width="6" height="58" rx="3" className="fill-gold" />
        <ellipse cx="86" cy="32" rx="12" ry="16" className="fill-bronze" /><rect x="83" y="46" width="6" height="58" rx="3" className="fill-bronze" />
      </>);
    case "earrings":
      return svg(<>
        <path d="M38 12v20M82 12v20" strokeWidth="3" fill="none" className="stroke-bronze" />
        <circle cx="38" cy="44" r="12" className="fill-gold" /><circle cx="82" cy="44" r="12" className="fill-gold" />
        <circle cx="38" cy="80" r="16" strokeWidth="3" className="fill-white stroke-gold" /><circle cx="82" cy="80" r="16" strokeWidth="3" className="fill-white stroke-gold" />
      </>);
    case "bracelet":
      return svg(<>
        <circle cx="60" cy="62" r="34" fill="none" strokeWidth="10" className="stroke-gold" />
        {[[60, 28], [89, 45], [89, 79], [60, 96], [31, 79], [31, 45]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="fill-forest" />)}
      </>);
    case "organiser":
      return svg(<>
        <rect x="20" y="64" width="80" height="36" rx="8" className="fill-forest" />
        <rect x="28" y="38" width="64" height="30" rx="8" className="fill-cream" />
        <rect x="36" y="16" width="48" height="26" rx="8" strokeWidth="3" className="fill-white stroke-forest" />
      </>);
    case "vase":
      return svg(<>
        <path d="M44 56h32c6 12 12 22 8 38a24 24 0 0 1-48 0c-4-16 2-26 8-38z" className="fill-forest" />
        <path d="M52 56V40M68 56V34M60 56V26" strokeWidth="3" className="stroke-bronze" fill="none" />
        <circle cx="52" cy="38" r="8" className="fill-gold" /><circle cx="68" cy="32" r="9" className="fill-honey" /><circle cx="60" cy="24" r="7" className="fill-gold" />
      </>);
    case "socks":
      return svg(<>
        <path d="M20 14h24v42l22 22a13 13 0 0 1-18 18L20 66z" className="fill-forest" />
        <path d="M60 14h24v42l22 22a13 13 0 0 1-18 18L60 66z" className="fill-gold" />
      </>);
    case "gift":
      return svg(<>
        <rect x="22" y="52" width="76" height="50" rx="6" className="fill-forest" />
        <rect x="16" y="38" width="88" height="20" rx="6" className="fill-gold" />
        <rect x="54" y="38" width="12" height="64" className="fill-cream" />
        <path d="M60 38c-10-24-30-14-22-6M60 38c10-24 30-14 22-6" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-gold" />
      </>);
    case "notebook":
      return svg(<>
        <rect x="28" y="14" width="64" height="92" rx="6" className="fill-gold" />
        <rect x="28" y="14" width="10" height="92" rx="4" className="fill-forest" />
        <rect x="48" y="34" width="32" height="5" rx="2.5" className="fill-forest" /><rect x="48" y="46" width="22" height="5" rx="2.5" className="fill-forest" opacity=".6" />
        <path d="M76 106V88l6 5 6-5v18z" className="fill-forest" />
      </>);
    case "ebook":
      return svg(<>
        <rect x="30" y="12" width="60" height="96" rx="6" className="fill-gold" />
        <rect x="38" y="26" width="34" height="5" rx="2" className="fill-night" /><rect x="38" y="38" width="24" height="5" rx="2" className="fill-night" opacity=".6" />
        <path d="M60 78l-10-10h6V56h8v12h6z" className="fill-forest" />
      </>);
  }
}
