import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PillProps = React.ComponentProps<typeof Badge>;

export function Pill({ className, variant = "default", ...props }: PillProps) {
  return (
    <Badge
      variant={variant}
      className={cn("px-3.5 py-1.5 text-sm font-medium", className)}
      {...props}
    />
  );
}
