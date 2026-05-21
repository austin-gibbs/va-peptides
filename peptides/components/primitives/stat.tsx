import { cn } from "@/lib/utils";

type StatProps = {
  value: string;
  label: string;
  suffix?: string;
  align?: "left" | "center";
  className?: string;
};

export function Stat({
  value,
  label,
  suffix,
  align = "left",
  className,
}: StatProps) {
  return (
    <div className={cn("flex flex-col gap-1", align === "center" ? "text-center" : "text-left", className)}>
      <p className="font-display text-4xl font-semibold leading-none text-brand-navy md:text-5xl">
        {value}
        {suffix ? <span className="ml-1 text-brand-gold">{suffix}</span> : null}
      </p>
      <p className="text-sm text-brand-muted">{label}</p>
    </div>
  );
}
