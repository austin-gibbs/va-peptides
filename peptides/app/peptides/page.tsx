import type { Metadata, Route } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/product-card";
import {
  PremiumHeroBadge,
  PremiumPageFrame,
  PremiumSectionHeading,
  PremiumStatCard,
  premiumDarkSectionShell as darkShell,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { getAllFrontmatter } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";
import { marketingSiteUrl } from "@/lib/site-urls";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Peptide Catalog",
  description:
    "Browse peptide options, weekly supply details, and educational protocol information.",
};

export default async function PeptidesIndexPage() {
  const [peptides, categories] = await Promise.all([
    getAllPeptideFrontmatter(),
    getAllFrontmatter("categories"),
  ]);
  const startingPrice = Math.min(...peptides.map((peptide) => peptide.priceUsd));
  const longestSupply = Math.max(...peptides.map((peptide) => peptide.supplyWeeks));
  const averagePrice = Math.round(
    peptides.reduce((total, peptide) => total + peptide.priceUsd, 0) / peptides.length,
  );

  return (
    <PremiumPageFrame>
      <section
        className={sectionShell(
          "px-4 pb-5 pt-4 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10",
        )}
      >
        <div
          aria-hidden
          className={cn(
            styles.gradientShift,
            "absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(231,196,145,0.2),transparent_30%),radial-gradient(circle_at_100%_0%,rgba(184,204,228,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(248,244,239,0.84)_100%)]",
          )}
        />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)] lg:items-start">
          <div className="pt-3">
            <PremiumHeroBadge>Peptide storefront</PremiumHeroBadge>
            <h1 className="mt-5 max-w-4xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4.25rem]">
              The newest peptide experience now matches the rest of the site.
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
              Browse provider-guided peptide options by goal, then move into the
              redesigned product pages for protocol context, FAQs, pricing, and
              membership-backed support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 bg-black px-6 text-white hover:bg-black/90">
                <a href={`${marketingSiteUrl}/book`}>Book a consultation</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 border-black/12 bg-white/85 px-6 text-black hover:bg-white"
              >
                <Link href="/how-it-works">See how peptide care works</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}` as Route}
                  className="rounded-full border border-black/8 bg-white/76 px-4 py-2.5 text-sm font-medium text-black/78 shadow-[0_12px_30px_-26px_rgba(15,23,42,0.26)] backdrop-blur transition-colors hover:bg-white hover:text-black"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <div
            className={cn(
              styles.chrome,
              "rounded-[30px] border border-black/6 bg-[linear-gradient(160deg,#f5eadf_0%,#efe4d7_46%,#ddd0c0_100%)] p-6 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.36)]",
            )}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/45">
              Catalog snapshot
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <PremiumStatCard label="Active therapies" value={peptides.length} />
              <PremiumStatCard label="Starts at" value={`$${startingPrice}`} />
              <PremiumStatCard
                label="Typical supply window"
                value={`Up to ${longestSupply} weeks`}
              />
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-brand-text/74">
              <li>
                Every peptide detail page now follows the same premium template
                and support story instead of the older MVP layout.
              </li>
              <li>
                Categories help patients browse by goal before they land on a
                specific product page.
              </li>
              <li>
                The current catalog average entry point is ${averagePrice}, with
                provider review and membership guidance built into the care flow.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="All peptides"
          title="Browse by goal, then go deep on the right product page"
          intro="The catalog now acts like a polished entry point into the redesigned detail-page system."
        />
        <div className="mt-8 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}` as Route}
              className="rounded-full border border-black/8 bg-[#faf7f2] px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-[#f3eee7]"
            >
              {category.title}
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {peptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </section>

      <section className={darkShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <div
          aria-hidden
          className={cn(
            styles.gradientShift,
            "absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(218,167,92,0.24),transparent_24%),radial-gradient(circle_at_100%_20%,rgba(184,204,228,0.16),transparent_26%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.08),transparent_35%)]",
          )}
        />
        <div className="relative">
          <PremiumSectionHeading
            eyebrow="Membership support"
            title="A consistent experience from discovery to provider review"
            intro="Patients should move from the latest marketing site into peptides without hitting an older-looking page in between."
            inverse
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: "Better first impression",
                body:
                  "The storefront now speaks with the same premium tone as the current marketing site instead of internal MVP copy.",
              },
              {
                title: "Faster product selection",
                body:
                  "Category filters, pricing clarity, and surfaced protocol details help patients narrow options before opening a specific peptide page.",
              },
              {
                title: "Clear next step",
                body:
                  "When someone is ready to move forward, the storefront points back into the same provider-led process used everywhere else on the site.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[26px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur"
              >
                <h3 className="font-display text-[1.5rem] leading-[1.02] tracking-[-0.04em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/75">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 bg-white px-6 text-black hover:bg-white/92">
              <Link href="/how-it-works">
                Review the care flow
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="h-12 bg-white/[0.08] px-6 text-white hover:bg-white/[0.14]"
            >
              <a href={`${marketingSiteUrl}/book`}>Talk to the team</a>
            </Button>
          </div>
        </div>
      </section>
    </PremiumPageFrame>
  );
}
