import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/product-card";
import { PriceTag, Section, Stat } from "@/components/primitives";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContentBySlug, getContentSlugs } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";

type StackPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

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

  return (
    <main>
      <Section
        tone="navy"
        eyebrow="Stack"
        title={stack.frontmatter.title}
        intro={stack.frontmatter.excerpt}
      >
        <div className="grid gap-5 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{stack.frontmatter.title} includes</CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="mdx-content text-brand-text">{stack.content}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>At a glance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pb-6">
              <PriceTag priceUsd={stackPrice} />
              <Stat
                value={String(stackPeptides.length)}
                label="peptides included in this stack"
              />
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stackPeptides.map((peptide) => (
            <ProductCard key={peptide.slug} peptide={peptide} />
          ))}
        </div>
      </Section>
    </main>
  );
}
