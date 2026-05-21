import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PremiumGlassCard,
  PremiumHeroBadge,
  PremiumMdxPanel,
  PremiumPageFrame,
  PremiumSectionHeading,
  PremiumStatCard,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives";
import { getContentBySlug } from "@/lib/content/mdx";
import { cn } from "@/lib/utils";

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
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] xl:items-start">
          <div className="pt-3">
            <PremiumHeroBadge>{page.frontmatter.slug}</PremiumHeroBadge>
            <h1 className="mt-5 max-w-3xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4rem]">
              {page.frontmatter.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
              Frequently asked questions about memberships and peptide options.
            </p>
            <PremiumGlassCard className="mt-8 max-w-xl p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
                Frequently asked questions
              </p>
              <p className="mt-4 text-sm leading-6 text-brand-text/72">
                The original FAQ content remains below, presented in the same
                premium shell used across the redesigned site.
              </p>
            </PremiumGlassCard>
          </div>
          <div className="grid gap-4">
            <PremiumStatCard
              label="Need more context?"
              value="How it works"
              detail={
                <Link href="/how-it-works" className="text-black underline underline-offset-4">
                  Review the care flow
                </Link>
              }
            />
            <PremiumStatCard
              label="Need product details?"
              value="Browse peptides"
              detail={
                <Link href="/peptides" className="text-black underline underline-offset-4">
                  Explore the catalog
                </Link>
              }
            />
          </div>
        </div>
      </section>

      <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
        <PremiumSectionHeading
          eyebrow="Frequently asked questions"
          title={page.frontmatter.title}
        />
        <div className="mt-8">
          <PremiumMdxPanel>{page.content}</PremiumMdxPanel>
        </div>
      </section>
    </PremiumPageFrame>
  );
}
