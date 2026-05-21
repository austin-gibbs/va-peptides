import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/primitives";
import type { HomeImageId } from "@/content/home-images";
import type { CategoryFrontmatter } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

type HomeCategoryCardProps = {
  category: CategoryFrontmatter;
  className?: string;
};

export function HomeCategoryCard({ category, className }: HomeCategoryCardProps) {
  const href = `/categories/${category.slug}` as Route;
  const imageId = `category-${category.slug}` as HomeImageId;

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
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-lg text-brand-navy">
          {category.title}
        </h3>
        <p className="text-sm leading-relaxed text-brand-muted">
          {category.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand-navy">
          Explore
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </span>
      </div>
    </Link>
  );
}
