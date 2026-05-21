import Link from "next/link";
import type { Route } from "next";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { CategoryFrontmatter } from "@/lib/content/schema";

export function CategoryCard({ category }: { category: CategoryFrontmatter }) {
  const href = `/categories/${category.slug}` as Route;

  return (
    <Link href={href} className="group block">
      <Card className="h-full transition-transform duration-200 group-hover:-translate-y-0.5">
        <CardHeader>
          <CardTitle>{category.title}</CardTitle>
          <CardDescription>{category.excerpt}</CardDescription>
          <p className="pt-2 text-sm text-brand-muted">
            {category.peptideSlugs.length} peptide
            {category.peptideSlugs.length === 1 ? "" : "s"}
          </p>
        </CardHeader>
      </Card>
    </Link>
  );
}
