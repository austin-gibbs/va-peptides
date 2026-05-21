import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductTemplatePage } from "@/components/product/product-template-page";
import {
  getAllPeptideFrontmatter,
  getPeptideBySlug,
  getPeptideSlugs,
} from "@/lib/content/peptides";
import type { PeptideFrontmatter } from "@/lib/content/schema";

type PeptidePageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPeptideSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PeptidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const peptide = await getPeptideBySlug(slug);

  if (!peptide) {
    return { title: "Peptide not found" };
  }

  const title = peptide.frontmatter.title;
  const description = peptide.frontmatter.excerpt;
  const canonicalPath = `/peptides/${peptide.frontmatter.slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalPath,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function getOverlapScore(target: PeptideFrontmatter, candidate: PeptideFrontmatter) {
  const categoryOverlap = candidate.categories.filter((category) =>
    target.categories.includes(category),
  ).length;
  const tagOverlap = candidate.tags.filter((tag) => target.tags.includes(tag)).length;
  const priceDistance = Math.abs(target.priceUsd - candidate.priceUsd);
  const priceCloseness = Math.max(0, 3 - priceDistance / 100);
  const supplyCloseness = target.supplyWeeks === candidate.supplyWeeks ? 1 : 0;

  return categoryOverlap * 6 + tagOverlap * 3 + priceCloseness + supplyCloseness;
}

function getRecommendedProducts(
  target: PeptideFrontmatter,
  allPeptides: PeptideFrontmatter[],
) {
  return allPeptides
    .filter((candidate) => candidate.slug !== target.slug)
    .map((candidate) => ({
      peptide: candidate,
      score: getOverlapScore(target, candidate),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      if (a.peptide.priceUsd !== b.peptide.priceUsd) {
        return a.peptide.priceUsd - b.peptide.priceUsd;
      }

      return a.peptide.title.localeCompare(b.peptide.title);
    });
}

export default async function PeptideDetailPage({ params }: PeptidePageProps) {
  const { slug } = await params;
  const [peptide, allPeptides] = await Promise.all([
    getPeptideBySlug(slug),
    getAllPeptideFrontmatter(),
  ]);

  if (!peptide) {
    notFound();
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://peptides.vahealthandwellness.com";
  const productUrl = `${appUrl}/peptides/${peptide.frontmatter.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: peptide.frontmatter.title,
    description: peptide.frontmatter.excerpt,
    category: peptide.frontmatter.categories.join(", "),
    sku: peptide.frontmatter.slug,
    brand: {
      "@type": "Brand",
      name: "VA Health & Wellness",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: peptide.frontmatter.priceUsd.toFixed(0),
      availability: "https://schema.org/InStock",
      url: productUrl,
    },
  };
  const rankedProducts = getRecommendedProducts(peptide.frontmatter, allPeptides);
  const comparisonProduct = rankedProducts[0]?.peptide;
  const relatedProducts = rankedProducts
    .filter((entry) => entry.peptide.slug !== comparisonProduct?.slug)
    .slice(0, 3)
    .map((entry) => entry.peptide);

  return (
    <>
      <ProductTemplatePage
        peptide={peptide.frontmatter}
        content={peptide.content}
        comparisonProduct={comparisonProduct}
        relatedProducts={relatedProducts}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
