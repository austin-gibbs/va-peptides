import type { ComponentProps, ReactNode } from "react";
import styles from "@/components/primitives/premium-effects.module.css";
import { cn } from "@/lib/utils";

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

export function PremiumPageFrame({
  className,
  children,
  ...props
}: ComponentProps<"main">) {
  return (
    <main
      className={cn(
        "relative overflow-hidden bg-[#f7f2ec] pb-16 pt-4 md:pb-24 md:pt-6",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_20%_0%,rgba(231,196,145,0.25),transparent_34%),radial-gradient(circle_at_82%_6%,rgba(127,138,168,0.16),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.45),rgba(247,242,236,0))]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-50"
      >
        <div className={cn(styles.noise, "h-full w-full")} />
      </div>
      <div className="relative mx-auto flex max-w-[1185px] flex-col gap-4 px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </main>
  );
}

export function PremiumGlassCard({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        styles.chrome,
        "rounded-[28px] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] shadow-[0_18px_50px_-38px_rgba(15,23,42,0.3)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type PremiumStatCardProps = {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  className?: string;
};

export function PremiumStatCard({
  label,
  value,
  detail,
  className,
}: PremiumStatCardProps) {
  return (
    <PremiumGlassCard className={cn("p-5", className)}>
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-text/42">
        {label}
      </p>
      <p className="mt-3 font-display text-[1.9rem] leading-none tracking-[-0.05em] text-black md:text-[2.2rem]">
        {value}
      </p>
      {detail ? (
        <p className="mt-2 text-sm leading-6 text-brand-text/68">{detail}</p>
      ) : null}
    </PremiumGlassCard>
  );
}

export function PremiumMdxPanel({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <PremiumGlassCard className={cn("p-6 sm:p-8", className)} {...props}>
      <div className="mdx-content">{children}</div>
    </PremiumGlassCard>
  );
}

type PremiumHeroBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function PremiumHeroBadge({
  children,
  className,
}: PremiumHeroBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-black/8 bg-white/78 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-text/55 shadow-[0_12px_30px_-26px_rgba(15,23,42,0.28)] backdrop-blur",
        className,
      )}
    >
      {children}
    </span>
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
