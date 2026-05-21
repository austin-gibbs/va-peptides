import { cn } from "@/lib/utils";

type PriceTagProps = {
  priceUsd: number;
  supplyWeeks?: number;
  className?: string;
};

export function PriceTag({ priceUsd, supplyWeeks, className }: PriceTagProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-pill bg-brand-navy px-4 py-2 text-sm font-medium text-white",
        className,
      )}
    >
      <span>${priceUsd.toFixed(0)}</span>
      {supplyWeeks ? (
        <span className="text-white/70">/ {supplyWeeks} weeks</span>
      ) : null}
    </div>
  );
}
