import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/primitives";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContentBySlug } from "@/lib/content/mdx";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "How it Works",
  description: "What to expect from consultation through fulfillment.",
};

export default async function HowItWorksPage() {
  const page = await getContentBySlug("how-it-works", "how-it-works");

  if (!page) {
    notFound();
  }

  return (
    <main>
      <Section
        tone="cream"
        eyebrow={page.frontmatter.slug}
        title={page.frontmatter.title}
        intro={page.frontmatter.excerpt}
      >
        <Card>
          <CardHeader>
            <CardTitle>Process overview</CardTitle>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="mdx-content">{page.content}</div>
          </CardContent>
        </Card>
      </Section>
    </main>
  );
}
