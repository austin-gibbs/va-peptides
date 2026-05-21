import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type BenefitCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

export function BenefitCard({
  icon: Icon,
  title,
  description,
  className,
}: BenefitCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-4 rounded-card border border-brand-navy/10 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-cream text-brand-navy"
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <div className="space-y-2">
        <h3 className="font-display text-lg text-brand-navy">{title}</h3>
        <p className="text-sm leading-relaxed text-brand-muted">{description}</p>
      </div>
    </div>
  );
}
