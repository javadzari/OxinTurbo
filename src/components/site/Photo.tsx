// OxinTurbo photos are served from the public SakooStorage bucket.
// Upload these four files to oxinturbo-images/Images using the exact names below.
const IMAGE_BASE = "https://s3.sakoostorage.ir/oxinturbo-images/Images";

const SOURCES = {
  turbo: "turbo.jpg",
  engine: "engine.jpg",
  modified: "modified.jpg",
  brandHero: "oxinturbo-hero.png",
} as const;

const PHOTO_SOURCE: Record<PhotoName, keyof typeof SOURCES> = {
  "cine-hero": "brandHero",
  "cap-repair": "engine",
  "cap-sales": "turbo",
  "cap-diagnosis": "modified",
  hero: "turbo",
  assembly: "modified",
  "oil-line": "engine",
  wastegate: "modified",
  compressor: "turbo",
  vgt: "modified",
  "damage-compressor": "engine",
  "damage-shaft": "modified",
  priming: "engine",
};

const PHOTOS = {
  "cine-hero": { w: 1536, h: 1024 },
  "cap-repair": { w: 1280, h: 960 },
  "cap-sales": { w: 1280, h: 960 },
  "cap-diagnosis": { w: 1280, h: 960 },
  hero: { w: 1536, h: 1024 },
  assembly: { w: 1536, h: 1024 },
  "oil-line": { w: 1536, h: 1024 },
  wastegate: { w: 1672, h: 941 },
  compressor: { w: 1448, h: 1086 },
  vgt: { w: 1448, h: 1086 },
  "damage-compressor": { w: 1448, h: 1086 },
  "damage-shaft": { w: 1448, h: 1086 },
  priming: { w: 1536, h: 1024 },
} as const;

export type PhotoName = keyof typeof PHOTOS;

export function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const meta = PHOTOS[name];
  const source = PHOTO_SOURCE[name];

  return (
    <img
      src={name === "cine-hero" ? "/images/oxin-hero-1200.webp" : `${IMAGE_BASE}/${SOURCES[source]}`}
      srcSet={name === "cine-hero" ? "/images/oxin-hero-480.webp 480w, /images/oxin-hero-768.webp 768w, /images/oxin-hero-1200.webp 1200w" : undefined}
      sizes={sizes}
      alt={alt}
      width={meta.w}
      height={meta.h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

export type Callout = { x: number; y: number; label: string };

/** Numbered pins placed over a photo; positions are percentages of the image box. */
export function Pins({ callouts }: { callouts: readonly Callout[] }) {
  return (
    <>
      {callouts.map((c, i) => (
        <span
          key={c.label}
          aria-hidden="true"
          className="tech absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-[11px] font-medium text-primary-foreground shadow-[0_0_0_3px_oklch(0_0_0/0.45)]"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
        >
          {i + 1}
        </span>
      ))}
    </>
  );
}

/** Legend matching the pins, as an ordered list. */
export function Legend({
  callouts,
  className,
}: {
  callouts: readonly Callout[];
  className?: string;
}) {
  return (
    <ol className={className ?? "grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2"}>
      {callouts.map((c, i) => (
        <li key={c.label} className="flex items-start gap-3 text-muted-foreground">
          <span className="tech mt-[0.3em] flex size-5 shrink-0 items-center justify-center border border-primary text-[11px] text-primary">
            {i + 1}
          </span>
          <span>{c.label}</span>
        </li>
      ))}
    </ol>
  );
}

/** Framed photo with numbered technical callouts and a matching legend. */
export function AnnotatedPhoto({
  name,
  alt,
  sizes,
  callouts,
  code,
  note,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  callouts: readonly Callout[];
  code?: string;
  note?: string;
}) {
  return (
    <figure className="reveal">
      <div className="relative overflow-hidden border border-border bg-card shadow-plate">
        <Photo name={name} alt={alt} sizes={sizes} className="block h-auto w-full" />
        <Pins callouts={callouts} />
        {code ? (
          <span className="tech absolute left-0 top-0 bg-background/85 px-2.5 py-1 text-[11px] text-steel">
            {code}
          </span>
        ) : null}
      </div>
      <figcaption className="mt-5">
        <Legend callouts={callouts} />
        {note ? <p className="mt-4 text-xs text-muted-foreground">{note}</p> : null}
      </figcaption>
    </figure>
  );
}
