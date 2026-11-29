// Photos are downloaded from Unsplash during the build and served by OxinTurbo itself.
// If the build environment cannot reach Unsplash, the image falls back to its optimized CDN URL.
const SOURCES = {
  turbo: "photo-1768387666438-b3da75373846",
  engine: "photo-1757950178011-618b99b623fa",
  modified: "photo-1758620320792-08af6f1f4f35",
} as const;

const PHOTO_SOURCE: Record<PhotoName, keyof typeof SOURCES> = {
  "cine-hero": "turbo",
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
  "cine-hero": { w: 1920, h: 1088, widths: [480, 800, 1200, 1920] },
  "cap-repair": { w: 1280, h: 960, widths: [480, 800, 1200] },
  "cap-sales": { w: 1280, h: 960, widths: [480, 800, 1200] },
  "cap-diagnosis": { w: 1280, h: 960, widths: [480, 800, 1200] },
  hero: { w: 1536, h: 1024, widths: [480, 800, 1200, 1536] },
  assembly: { w: 1536, h: 1024, widths: [480, 800, 1200] },
  "oil-line": { w: 1536, h: 1024, widths: [480, 800, 1200] },
  wastegate: { w: 1672, h: 941, widths: [480, 800, 1200] },
  compressor: { w: 1448, h: 1086, widths: [480, 800, 1200] },
  vgt: { w: 1448, h: 1086, widths: [480, 800, 1200] },
  "damage-compressor": { w: 1448, h: 1086, widths: [480, 800, 1200] },
  "damage-shaft": { w: 1448, h: 1086, widths: [480, 800, 1200] },
  priming: { w: 1536, h: 1024, widths: [480, 800, 1200] },
} as const;

export type PhotoName = keyof typeof PHOTOS;

function cdnUrl(source: keyof typeof SOURCES, width: number) {
  return `https://images.unsplash.com/${SOURCES[source]}?auto=format&fit=crop&w=${width}&q=74`;
}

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
  const localSet = meta.widths
    .map((width) => `/images/${source}-${width}.webp ${width}w`)
    .join(", ");

  return (
    <img
      src={`/images/${source}-1200.webp`}
      srcSet={localSet}
      sizes={sizes}
      alt={alt}
      width={meta.w}
      height={meta.h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.dataset.cdnFallback === "true") return;
        image.dataset.cdnFallback = "true";
        image.removeAttribute("srcset");
        image.src = cdnUrl(source, 1200);
      }}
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
