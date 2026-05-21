import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  title?: string;
  eyebrow?: string;
  intro?: string;
  tone?: "white" | "cream" | "navy";
};

const toneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-white",
  cream: "bg-brand-cream",
  navy: "bg-brand-navy text-white",
};

export function Section({
  className,
  title,
  eyebrow,
  intro,
  tone = "white",
  children,
  ...props
}: SectionProps) {
  const isNavy = tone === "navy";

  return (
    <section
      className={cn("py-16 md:py-24", toneClasses[tone], className)}
      {...props}
    >
      <div className="container-site">
        {eyebrow ? (
          <p
            className={cn(
              "font-display text-xs uppercase tracking-[0.18em]",
              isNavy ? "text-brand-gold-light" : "text-brand-navy-soft",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2
            className={cn(
              "mt-3 font-display text-3xl md:text-4xl",
              isNavy ? "text-white" : "text-brand-navy",
            )}
          >
            {title}
          </h2>
        ) : null}
        {intro ? (
          <p
            className={cn(
              "mt-4 max-w-3xl text-base md:text-lg",
              isNavy ? "text-white/80" : "text-brand-muted",
            )}
          >
            {intro}
          </p>
        ) : null}
        <div className={cn(title || eyebrow || intro ? "mt-8" : "")}>{children}</div>
      </div>
    </section>
  );
}
