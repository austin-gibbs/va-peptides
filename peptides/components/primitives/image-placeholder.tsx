import Image from "next/image";
import { HOME_IMAGES, type HomeImageId } from "@/content/home-images";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  id: HomeImageId;
  /** Override the rendered max-width (defaults to the manifest `w`). */
  maxWidthPx?: number;
  /** Hide the visible meta label (used for the decorative final-cta background). */
  hideLabel?: boolean;
  /** Additional classes applied to the outer wrapper. */
  className?: string;
  /** Additional classes applied to the inner placeholder box. */
  boxClassName?: string;
  /** Render hint surfaced in the visible label (e.g. "xl+ only"). */
  renderHint?: string;
};

/**
 * Sized AI-image placeholder backed by `content/home-images.json`.
 *
 * The box reserves layout space using `aspect-ratio` so swapping in the final
 * <Image /> later is a 1:1 visual replacement. The visible label exposes the
 * id, dimensions, and AI prompt to make on-screen QA easy.
 */
export function ImagePlaceholder({
  id,
  maxWidthPx,
  hideLabel = false,
  className,
  boxClassName,
  renderHint,
}: ImagePlaceholderProps) {
  const entry = HOME_IMAGES[id];

  if (!entry) {
    return (
      <div
        className={cn(
          "rounded-card border border-dashed border-red-500/60 bg-red-50 p-4 text-sm text-red-700",
          className,
        )}
      >
        Missing image manifest entry: <code>{id}</code>
      </div>
    );
  }

  const widthCap = maxWidthPx ?? entry.w;
  const hasImage = Boolean(entry.src);

  return (
    <figure
      className={cn("w-full", className)}
      style={{ maxWidth: `${widthCap}px` }}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-card",
          hasImage
            ? "bg-brand-cream"
            : "border border-dashed border-brand-gold/60 bg-[radial-gradient(120%_120%_at_30%_20%,_var(--color-brand-cream)_0%,_color-mix(in_oklab,_var(--color-brand-navy)_12%,_white)_100%)]",
          boxClassName,
        )}
        style={{ aspectRatio: `${entry.w} / ${entry.h}` }}
        role="img"
        aria-label={entry.alt}
      >
        {hasImage && entry.src ? (
          <Image
            src={entry.src}
            alt={entry.alt}
            fill
            sizes={`(min-width: 1024px) ${entry.w}px, 100vw`}
            className="object-cover"
            style={
              entry.objectPosition
                ? { objectPosition: entry.objectPosition }
                : undefined
            }
            priority={id === "hero"}
          />
        ) : null}
        {hasImage || hideLabel ? null : (
          <div className="absolute inset-0 flex flex-col justify-between p-4 text-brand-navy">
            <div className="flex items-start justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-brand-navy/70">
              <span className="rounded-full bg-white/70 px-2 py-1 backdrop-blur">
                AI image · {id}
              </span>
              <span className="rounded-full bg-white/70 px-2 py-1 backdrop-blur">
                {entry.w}×{entry.h}
                {renderHint ? ` · ${renderHint}` : ""}
              </span>
            </div>
            <p className="line-clamp-5 max-w-prose self-end rounded-md bg-white/75 p-3 text-[11px] leading-snug text-brand-text/80 backdrop-blur">
              {entry.prompt}
            </p>
          </div>
        )}
      </div>
    </figure>
  );
}
