import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { Pill, PriceTag } from "@/components/primitives";
import { premiumEffects as styles } from "@/components/primitives/premium-page-shell";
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
    <article
      className={[
        styles.chrome,
        styles.chromeInteractive,
        "group flex h-full flex-col rounded-[30px] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] p-6 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.34)]",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <Pill
            variant="secondary"
            className="bg-[#f1efe8] text-black"
          >
            Provider guided
          </Pill>
          {categories.map((category) => (
            <Pill
              key={category}
              variant="secondary"
              className="bg-[#f4f1ea] text-black/78"
            >
              {category}
            </Pill>
          ))}
        </div>
        <PriceTag
          priceUsd={peptide.priceUsd}
          supplyWeeks={peptide.supplyWeeks}
          className="bg-black px-4 py-2 text-white"
        />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-[1.8rem] leading-[1.02] tracking-[-0.045em] text-black">
          {peptide.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-brand-text/70">
          {peptide.excerpt}
        </p>
      </div>

      <div className="mt-6 space-y-3 rounded-[24px] border border-black/6 bg-[#f6f1ea] p-4 text-sm">
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-text/52">Protocol</span>
          <span className="max-w-[14rem] text-right font-medium text-black">
            {peptide.protocol}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-text/52">Dose</span>
          <span className="max-w-[14rem] text-right font-medium text-black">
            {peptide.injectedPerDose}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-brand-text/52">Concentration</span>
          <span className="max-w-[14rem] text-right font-medium text-black">
            {peptide.concentration}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2 text-sm text-brand-text/62">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
        <p>Education, pricing, FAQs, and provider support all live on the detail page.</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <Button
          asChild
          variant="link"
          size="sm"
          className="h-auto px-0 text-black hover:text-black/72"
        >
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
          className="h-10 bg-black px-5 text-white hover:bg-black/90"
        />
      </div>
    </article>
  );
}
