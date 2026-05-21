import { cn } from "@/lib/utils";
import styles from "@/components/primitives/premium-effects.module.css";

export const premiumEffects = styles;

export function premiumSectionShell(className?: string) {
  return cn(
    "relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-white shadow-[0_1px_0_rgba(15,23,42,0.05),0_24px_80px_rgba(15,23,42,0.08)]",
    className,
  );
}

export function premiumDarkSectionShell(className?: string) {
  return cn(
    "relative overflow-hidden rounded-[30px] border border-white/10 bg-[#081733] shadow-[0_1px_0_rgba(255,255,255,0.06),0_28px_90px_rgba(3,10,26,0.48)]",
    className,
  );
}

type PremiumSectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  inverse?: boolean;
  align?: "left" | "center";
};

export function PremiumSectionHeading({
  eyebrow,
  title,
  intro,
  inverse = false,
  align = "left",
}: PremiumSectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
      )}
    >
      <p
        className={cn(
          "text-[11px] font-medium uppercase tracking-[0.22em]",
          inverse ? "text-brand-gold-light" : "text-brand-text/45",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-[1.95rem] leading-[1.02] tracking-[-0.05em] sm:text-[2.4rem] md:text-[3.2rem] md:leading-[0.97]",
          inverse ? "text-white" : "text-black",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-4 text-sm leading-6 md:text-base md:leading-7",
            inverse ? "text-white/72" : "text-brand-text/68",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
