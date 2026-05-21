import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/primitives";
import type { HomeImageId } from "@/content/home-images";
import { cn } from "@/lib/utils";

type FeaturedTherapyCardProps = {
  imageId: HomeImageId;
  title: string;
  excerpt: string;
  href: Route;
  className?: string;
};

export function FeaturedTherapyCard({
  imageId,
  title,
  excerpt,
  href,
  className,
}: FeaturedTherapyCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card border border-brand-navy/10 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5",
        className,
      )}
    >
      <ImagePlaceholder
        id={imageId}
        className="!max-w-none"
        boxClassName="rounded-none rounded-t-card"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg text-brand-navy">{title}</h3>
        <p className="text-sm leading-relaxed text-brand-muted">{excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand-navy">
          Learn more
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </span>
      </div>
    </Link>
  );
}
