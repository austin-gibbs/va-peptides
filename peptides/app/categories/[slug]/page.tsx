import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/product-card";
import {
  ImagePlaceholder,
  PremiumHeroBadge,
  PremiumMdxPanel,
  PremiumPageFrame,
  PremiumSectionHeading,
  PremiumStatCard,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives";
import type { HomeImageId } from "@/content/home-images";
import { getContentBySlug, getContentSlugs } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";
import { cn } from "@/lib/utils";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getContentSlugs("categories");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getContentBySlug("categories", slug);

  if (!category) {
    return { title: "Category not found" };
  }

  return {
    title: category.frontmatter.title,
    description: category.frontmatter.excerpt,
    openGraph: {
      title: category.frontmatter.title,
      description: category.frontmatter.excerpt,
      type: "website",
      url: `/categories/${category.frontmatter.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getContentBySlug("categories", slug);

  if (!category) {
    notFound();
  }

  const peptides = await getAllPeptideFrontmatter();
  const categoryPeptides = peptides.filter((peptide) =>
    category.frontmatter.peptideSlugs.includes(peptide.slug),
  );
  const imageId = `category-${category.frontmatter.slug}` as HomeImageId;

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
            "absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(231,196,145,0.18),transparent_30%),radial-gradient(circle_at_100%_0%,rgba(184,204,228,0.16),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(248,244,239,0.84)_100%)]",
          )}
        />
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] xl:items-center">
          <div className="pt-3">
            <PremiumHeroBadge>Category</PremiumHeroBadge>
            <h1 className="mt-5 max-w-3xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4rem]">
              {category.frontmatter.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
              {category.frontmatter.excerpt}
            </p>
            <div className="mt-8 grid max-w-[560px] gap-3 sm:grid-cols-2">
              <PremiumStatCard label="Therapies in this category" value={categoryPeptides.length} />
              <PremiumStatCard
                label="Browse the full catalog"
                value="All peptides"
                detail={
                  <Link href="/peptides" className="text-black underline underline-offset-4">
                    Explore every option
                  </Link>
                }
              />
            </div>
          </div>
          <div
            className={cn(
              styles.chrome,
              "rounded-[30px] border border-black/6 bg-[linear-gradient(160deg,#f5eadf_0%,#efe4d7_46%,#ddd0c0_100%)] p-3 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.36)]",
            )}
          >
            <ImagePlaceholder
              id={imageId}
              maxWidthPx={1100}
              className="w-full"
              boxClassName="rounded-[24px] bg-transparent"
            />
          </div>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Overview"
          title={`Inside ${category.frontmatter.title}`}
          intro={category.frontmatter.excerpt}
        />
        <div className="mt-8">
          <PremiumMdxPanel>{category.content}</PremiumMdxPanel>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Therapies"
          title={`Explore peptides in ${category.frontmatter.title}`}
          intro="Browse every peptide currently connected to this category without leaving the new premium page flow."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categoryPeptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </section>
    </PremiumPageFrame>
  );
}
