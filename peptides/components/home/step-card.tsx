import { cn } from "@/lib/utils";

type StepCardProps = {
  index: number;
  title: string;
  description: string;
  className?: string;
};

export function StepCard({ index, title, description, className }: StepCardProps) {
  const padded = String(index).padStart(2, "0");

  return (
    <div className={cn("flex h-full flex-col gap-4", className)}>
      <span
        aria-hidden
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold font-display text-lg font-semibold text-brand-navy"
      >
        {padded}
      </span>
      <div className="space-y-2">
        <h3 className="font-display text-lg text-brand-navy">{title}</h3>
        <p className="text-sm leading-relaxed text-brand-muted">{description}</p>
      </div>
    </div>
  );
}
