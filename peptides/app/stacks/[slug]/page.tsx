import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/product-card";
import {
  ImagePlaceholder,
  PremiumGlassCard,
  PremiumHeroBadge,
  PremiumMdxPanel,
  PremiumPageFrame,
  PremiumSectionHeading,
  PremiumStatCard,
  PriceTag,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives";
import type { HomeImageId } from "@/content/home-images";
import { getContentBySlug, getContentSlugs } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";
import { cn } from "@/lib/utils";

type StackPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

const STACK_IMAGE_BY_SLUG: Partial<Record<string, HomeImageId>> = {
  glow: "featured-glow-stack",
};

export async function generateStaticParams() {
  const slugs = await getContentSlugs("stacks");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: StackPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stack = await getContentBySlug("stacks", slug);

  if (!stack) {
    return { title: "Stack not found" };
  }

  return {
    title: stack.frontmatter.title,
    description: stack.frontmatter.excerpt,
    openGraph: {
      title: stack.frontmatter.title,
      description: stack.frontmatter.excerpt,
      type: "website",
      url: `/stacks/${stack.frontmatter.slug}`,
    },
  };
}

export default async function StackPage({ params }: StackPageProps) {
  const { slug } = await params;
  const stack = await getContentBySlug("stacks", slug);

  if (!stack) {
    notFound();
  }

  const peptides = await getAllPeptideFrontmatter();
  const stackPeptides = peptides.filter((peptide) =>
    stack.frontmatter.peptideSlugs.includes(peptide.slug),
  );

  const stackPrice = stackPeptides.reduce((total, peptide) => total + peptide.priceUsd, 0);
  const stackImageId = STACK_IMAGE_BY_SLUG[stack.frontmatter.slug];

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
            "absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(231,196,145,0.2),transparent_28%),radial-gradient(circle_at_100%_0%,rgba(184,204,228,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(248,244,239,0.84)_100%)]",
          )}
        />
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1.04fr)_minmax(340px,0.96fr)] xl:items-center">
          <div className="pt-3">
            <PremiumHeroBadge>Stack</PremiumHeroBadge>
            <h1 className="mt-5 max-w-3xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4rem]">
              {stack.frontmatter.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
              {stack.frontmatter.excerpt}
            </p>
            <div className="mt-8 grid max-w-[720px] gap-3 sm:grid-cols-2 xl:max-w-none xl:grid-cols-3">
              <PremiumGlassCard className="px-5 py-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-text/42">
                  Combined price
                </p>
                <PriceTag priceUsd={stackPrice} className="mt-3 bg-black text-white" />
              </PremiumGlassCard>
              <PremiumStatCard
                label="Included therapies"
                value={stackPeptides.length}
                detail="peptides included in this stack"
              />
              <PremiumStatCard
                label="Catalog"
                value="See all peptides"
                detail={
                  <Link href="/peptides" className="text-black underline underline-offset-4">
                    Open the full storefront
                  </Link>
                }
              />
            </div>
          </div>

          {stackImageId ? (
            <div
              className={cn(
                styles.chrome,
                "rounded-[30px] border border-black/6 bg-[linear-gradient(160deg,#f5eadf_0%,#efe4d7_46%,#ddd0c0_100%)] p-3 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.36)]",
              )}
            >
              <ImagePlaceholder
                id={stackImageId}
                maxWidthPx={1000}
                className="w-full"
                boxClassName="rounded-[24px] bg-transparent"
              />
            </div>
          ) : (
            <PremiumGlassCard className="p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
                At a glance
              </p>
              <h2 className="mt-4 font-display text-[2rem] leading-[1.02] tracking-[-0.05em] text-black">
                {stack.frontmatter.title} includes
              </h2>
              <p className="mt-4 text-sm leading-6 text-brand-text/72">
                {stack.frontmatter.excerpt}
              </p>
              <p className="mt-6 text-sm leading-6 text-brand-text/72">
                This stack currently bundles {stackPeptides.length} peptide
                {stackPeptides.length === 1 ? "" : "s"} inside the same premium
                shopping flow.
              </p>
            </PremiumGlassCard>
          )}
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Included overview"
          title={`${stack.frontmatter.title} includes`}
          intro={stack.frontmatter.excerpt}
        />
        <div className="mt-8">
          <PremiumMdxPanel>{stack.content}</PremiumMdxPanel>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Included peptides"
          title={`Explore everything in ${stack.frontmatter.title}`}
          intro="Browse the individual therapies bundled into this stack without losing the new premium page feel."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stackPeptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </section>
    </PremiumPageFrame>
  );
}
