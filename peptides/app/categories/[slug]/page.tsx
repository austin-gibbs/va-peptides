import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/product-card";
import { Section } from "@/components/primitives";
import { getContentBySlug, getContentSlugs } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";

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

  return (
    <main>
      <Section
        tone="cream"
        eyebrow="Category"
        title={category.frontmatter.title}
        intro={category.frontmatter.excerpt}
      >
        <div className="mdx-content rounded-card border border-brand-navy/10 bg-white p-6 md:p-8">
          {category.content}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categoryPeptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </Section>
    </main>
  );
}
