import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MEMBERSHIP_BENEFITS = [
  "Provider-guided wellness support",
  "Prescription management",
  "Ongoing access to therapies",
  "Convenient reorder management",
  "Educational resources",
  "Home delivery coordination",
] as const;

type MembershipCardProps = {
  className?: string;
};

export function MembershipCard({ className }: MembershipCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-6 rounded-card border border-brand-navy/10 bg-white p-8 shadow-sm md:p-10",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold to-transparent"
      />
      <div className="space-y-2">
        <p className="font-display text-xs uppercase tracking-[0.18em] text-brand-navy/70">
          Membership Includes
        </p>
        <h3 className="font-display text-2xl text-brand-navy md:text-3xl">
          Everything you need to start, simply.
        </h3>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {MEMBERSHIP_BENEFITS.map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-3 text-sm text-brand-text"
          >
            <span
              aria-hidden
              className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-4 border-t border-brand-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-brand-muted">
          <span className="font-display text-base text-brand-navy">$99</span>
          <span className="mx-1.5 text-brand-muted">/ month</span>·{" "}
          <span className="ml-1.5">Cancel anytime</span>
        </p>
        {/* TODO: Wire to membership signup flow when route exists. */}
        <Button asChild variant="gold" size="lg">
          <Link href="/peptides">Become a Member</Link>
        </Button>
      </div>
    </div>
  );
}
