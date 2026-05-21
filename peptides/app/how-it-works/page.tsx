import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ImagePlaceholder,
  PremiumGlassCard,
  PremiumHeroBadge,
  PremiumMdxPanel,
  PremiumPageFrame,
  PremiumSectionHeading,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives";
import { getContentBySlug } from "@/lib/content/mdx";
import { cn } from "@/lib/utils";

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
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.92fr)] xl:items-center">
          <div className="pt-3">
            <PremiumHeroBadge>{page.frontmatter.slug}</PremiumHeroBadge>
            <h1 className="mt-5 max-w-3xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4rem]">
              {page.frontmatter.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
              {page.frontmatter.excerpt}
            </p>
            <PremiumGlassCard className="mt-8 max-w-xl p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
                Process overview
              </p>
              <p className="mt-4 text-sm leading-6 text-brand-text/72">
                The existing care-flow copy remains intact below, now presented
                inside the same premium page frame used across the redesigned
                site.
              </p>
            </PremiumGlassCard>
          </div>
          <div
            className={cn(
              styles.chrome,
              "rounded-[30px] border border-black/6 bg-[linear-gradient(160deg,#f5eadf_0%,#efe4d7_46%,#ddd0c0_100%)] p-3 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.36)]",
            )}
          >
            <ImagePlaceholder
              id="how-it-works"
              maxWidthPx={1100}
              className="w-full"
              boxClassName="rounded-[24px] bg-transparent"
            />
          </div>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Process overview"
          title={page.frontmatter.title}
          intro={page.frontmatter.excerpt}
        />
        <div className="mt-8">
          <PremiumMdxPanel>{page.content}</PremiumMdxPanel>
        </div>
      </section>
    </PremiumPageFrame>
  );
}
