import type { Metadata, Route } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/product-card";
import { Section } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { getAllFrontmatter } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";
import { marketingSiteUrl } from "@/lib/site-urls";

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
    <main>
      <section className="overflow-hidden bg-brand-cream">
        <div className="container-site grid gap-10 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-end lg:py-24">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.18em] text-brand-navy-soft">
              Peptide storefront
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] text-brand-navy sm:text-5xl lg:text-6xl">
              The newest peptide experience now matches the rest of the site.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-brand-muted md:text-xl">
              Browse provider-guided peptide options by goal, then move into the redesigned
              product pages for protocol context, FAQs, pricing, and membership-backed support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <a href={`${marketingSiteUrl}/book`}>Book a consultation</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/how-it-works">See how peptide care works</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <Button key={category.slug} asChild variant="secondary" size="sm">
                  <Link href={`/categories/${category.slug}` as Route}>{category.title}</Link>
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-brand-navy/10 bg-white/90 p-6 shadow-[0_22px_55px_-35px_rgba(11,24,52,0.45)] backdrop-blur">
            <p className="font-display text-xs uppercase tracking-[0.18em] text-brand-navy-soft">
              Catalog snapshot
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-[24px] bg-brand-cream px-5 py-4">
                <p className="text-sm text-brand-muted">Active therapies</p>
                <p className="mt-2 font-display text-3xl text-brand-navy">{peptides.length}</p>
              </div>
              <div className="rounded-[24px] bg-brand-cream px-5 py-4">
                <p className="text-sm text-brand-muted">Starts at</p>
                <p className="mt-2 font-display text-3xl text-brand-navy">${startingPrice}</p>
              </div>
              <div className="rounded-[24px] bg-brand-cream px-5 py-4">
                <p className="text-sm text-brand-muted">Typical supply window</p>
                <p className="mt-2 font-display text-3xl text-brand-navy">
                  Up to {longestSupply} weeks
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-brand-muted">
              <li>
                Every peptide detail page now follows the same premium template and support
                story instead of the older MVP layout.
              </li>
              <li>
                Categories help patients browse by goal before they land on a specific
                product page.
              </li>
              <li>
                The current catalog average entry point is ${averagePrice}, with provider
                review and membership guidance built into the care flow.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Section
        tone="white"
        eyebrow="All peptides"
        title="Browse by goal, then go deep on the right product page"
        intro="The catalog now acts like a polished entry point into the redesigned detail-page system."
      >
        <div className="mb-8 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <Button key={category.slug} asChild variant="outline" size="sm">
              <Link href={`/categories/${category.slug}` as Route}>{category.title}</Link>
            </Button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {peptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </Section>

      <Section
        tone="navy"
        eyebrow="Membership support"
        title="A consistent experience from discovery to provider review"
        intro="Patients should move from the latest marketing site into peptides without hitting an older-looking page in between."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-2xl text-white">Better first impression</h3>
            <p className="mt-3 text-sm leading-6 text-white/75">
              The storefront now speaks with the same premium tone as the current marketing
              site instead of internal MVP copy.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-2xl text-white">Faster product selection</h3>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Category filters, pricing clarity, and surfaced protocol details help patients
              narrow options before opening a specific peptide page.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-2xl text-white">Clear next step</h3>
            <p className="mt-3 text-sm leading-6 text-white/75">
              When someone is ready to move forward, the storefront points back into the same
              provider-led process used everywhere else on the site.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="gold" size="lg">
            <Link href="/how-it-works">
              Review the care flow
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href={`${marketingSiteUrl}/book`}>Talk to the team</a>
          </Button>
        </div>
      </Section>
    </main>
  );
}
