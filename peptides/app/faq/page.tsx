import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/primitives";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContentBySlug } from "@/lib/content/mdx";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about memberships and peptide options.",
};

export default async function FaqPage() {
  const page = await getContentBySlug("faqs", "peptide-faqs");

  if (!page) {
    notFound();
  }

  return (
    <main>
      <Section tone="cream" eyebrow={page.frontmatter.slug} title={page.frontmatter.title}>
        <Card>
          <CardHeader>
            <CardTitle>Frequently asked questions</CardTitle>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="mdx-content">{page.content}</div>
          </CardContent>
        </Card>
      </Section>
    </main>
  );
}
