import Link from "next/link";
import type { Route } from "next";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { StackFrontmatter } from "@/lib/content/schema";

export function StackCard({ stack }: { stack: StackFrontmatter }) {
  const href = `/stacks/${stack.slug}` as Route;

  return (
    <Link href={href} className="group block">
      <Card className="h-full bg-brand-navy text-white transition-transform duration-200 group-hover:-translate-y-0.5">
        <CardHeader>
          <CardTitle className="text-white">{stack.title}</CardTitle>
          <CardDescription className="text-white/80">{stack.excerpt}</CardDescription>
          <p className="pt-2 text-sm text-brand-gold-light">
            {stack.peptideSlugs.length} peptide combo
          </p>
        </CardHeader>
      </Card>
    </Link>
  );
}
