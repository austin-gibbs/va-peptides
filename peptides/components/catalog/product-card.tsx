import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { Pill, PriceTag } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import type { PeptideFrontmatter } from "@/lib/content/schema";

function formatTaxonomyLabel(value: string) {
  return value
    .split(/[\s-]+/u)
    .map((segment) =>
      segment.length <= 3 ? segment.toUpperCase() : segment[0]!.toUpperCase() + segment.slice(1),
    )
    .join(" ");
}

export function ProductCard({ peptide }: { peptide: PeptideFrontmatter }) {
  const categories = peptide.categories.slice(0, 2).map(formatTaxonomyLabel);

  return (
    <article className="group flex h-full flex-col rounded-[32px] border border-brand-navy/10 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(11,24,52,0.35)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_24px_55px_-30px_rgba(11,24,52,0.45)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <Pill variant="secondary">Provider guided</Pill>
          {categories.map((category) => (
            <Pill key={category} variant="secondary">
              {category}
            </Pill>
          ))}
        </div>
        <PriceTag priceUsd={peptide.priceUsd} supplyWeeks={peptide.supplyWeeks} />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-2xl text-brand-navy">{peptide.title}</h3>
        <p className="mt-3 text-sm leading-6 text-brand-muted">{peptide.excerpt}</p>
      </div>

      <div className="mt-6 space-y-3 rounded-[24px] bg-brand-cream/80 p-4 text-sm">
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-muted">Protocol</span>
          <span className="max-w-[14rem] text-right font-medium text-brand-navy">
            {peptide.protocol}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-muted">Dose</span>
          <span className="max-w-[14rem] text-right font-medium text-brand-navy">
            {peptide.injectedPerDose}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-muted">Concentration</span>
          <span className="max-w-[14rem] text-right font-medium text-brand-navy">
            {peptide.concentration}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2 text-sm text-brand-muted">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
        <p>Education, pricing, FAQs, and provider support all live on the detail page.</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <Button asChild variant="link" size="sm" className="h-auto px-0">
          <Link href={`/peptides/${peptide.slug}`}>
            View details
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <AddToCartButton
          item={{
            slug: peptide.slug,
            title: peptide.title,
            priceUsd: peptide.priceUsd,
            supplyWeeks: peptide.supplyWeeks,
          }}
          className="h-10 px-5"
        />
      </div>
    </article>
  );
}
