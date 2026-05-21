import type { ComponentType } from "react";
import Link from "next/link";
import type { Metadata, Route } from "next";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
} from "lucide-react";
import { ImagePlaceholder } from "@/components/primitives";
import {
  PremiumSectionHeading as SectionHeading,
  premiumDarkSectionShell as darkShell,
  premiumEffects as styles,
  premiumSectionShell as sectionShell,
} from "@/components/primitives/premium-page-shell";
import { Button } from "@/components/ui/button";
import type { HomeImageId } from "@/content/home-images";
import { getAllFrontmatter, getFrontmatterBySlug } from "@/lib/content/mdx";
import { getAllPeptideFrontmatter } from "@/lib/content/peptides";
import type { CategoryFrontmatter } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Homepage Redesign Preview",
  description: "Internal preview route for a premium homepage redesign concept.",
  robots: {
    index: false,
    follow: false,
  },
};

export const revalidate = 600;

const CATEGORY_ORDER = [
  "energy-metabolism",
  "weight-loss-body-composition",
  "recovery-repair",
  "sleep-recovery",
  "cognitive-mood-support",
  "hormone-sexual-wellness",
  "aesthetic-skin-hair-optimization",
  "longevity-healthy-aging",
] as const;

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Pharmaceutical-Grade Peptides",
    description:
      "Sourced through licensed pharmacies with strict quality and safety standards.",
  },
  {
    icon: Stethoscope,
    title: "Provider-Guided Care",
    description:
      "All therapies reviewed and overseen by licensed medical professionals.",
  },
  {
    icon: Truck,
    title: "Convenient Home Delivery",
    description:
      "Therapies shipped directly to your door with ongoing membership support.",
  },
  {
    icon: Sparkles,
    title: "Ongoing Membership Support",
    description:
      "Simple access to therapies, renewals, provider oversight, and wellness education in one place.",
  },
] as const;

const STEPS = [
  {
    title: "Join the Membership",
    description: "Complete onboarding and wellness intake.",
  },
  {
    title: "Explore Therapies",
    description:
      "Browse provider-supported peptide therapies based on your goals.",
  },
  {
    title: "Provider Review & Approval",
    description:
      "Licensed providers review your information and approve therapies when appropriate.",
  },
  {
    title: "Delivered to Your Door",
    description:
      "Convenient home delivery with ongoing support and prescription management.",
  },
] as const;

const OVERSIGHT_GAPS = [
  "Quality control",
  "Dosing standards",
  "Provider oversight",
  "Pharmacy verification",
] as const;

const MEMBERSHIP_BENEFITS = [
  "Provider-guided wellness support",
  "Prescription management",
  "Ongoing access to therapies",
  "Convenient reorder management",
  "Educational resources",
  "Home delivery coordination",
] as const;

type FeaturedConfig = {
  imageId: HomeImageId;
  source:
    | { kind: "peptide"; slug: string }
    | { kind: "stack"; slug: string };
  titleOverride?: string;
};

const FEATURED: readonly FeaturedConfig[] = [
  {
    imageId: "featured-nad-plus",
    source: { kind: "peptide", slug: "nad-plus" },
  },
  {
    imageId: "featured-tesamorelin",
    source: { kind: "peptide", slug: "tesamorelin" },
  },
  {
    imageId: "featured-glow-stack",
    source: { kind: "stack", slug: "glow" },
    titleOverride: "Glow Stack",
  },
  {
    imageId: "featured-mots-c",
    source: { kind: "peptide", slug: "mots-c" },
  },
  {
    imageId: "featured-cjc-ipamorelin",
    source: { kind: "peptide", slug: "cjc-ipamorelin" },
  },
] as const;

const CATEGORY_THEMES: Record<
  (typeof CATEGORY_ORDER)[number],
  { surface: string; glow: string; accent: string }
> = {
  "energy-metabolism": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#f5ebd8_100%)]",
    glow: "bg-[#e7c491]/70",
    accent: "bg-[#fcf4e6]",
  },
  "weight-loss-body-composition": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#ece8df_100%)]",
    glow: "bg-[#b8cce4]/75",
    accent: "bg-[#f5f3ed]",
  },
  "recovery-repair": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#efe5dd_100%)]",
    glow: "bg-[#d7b99a]/75",
    accent: "bg-[#f7efe8]",
  },
  "sleep-recovery": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#e8edf8_100%)]",
    glow: "bg-[#7f8aa8]/65",
    accent: "bg-[#f0f3fa]",
  },
  "cognitive-mood-support": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#edf1f8_100%)]",
    glow: "bg-[#9fb0c9]/75",
    accent: "bg-[#f1f4fa]",
  },
  "hormone-sexual-wellness": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#f3e4e0_100%)]",
    glow: "bg-[#d8a0a3]/70",
    accent: "bg-[#faf0ed]",
  },
  "aesthetic-skin-hair-optimization": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#f6eadf_100%)]",
    glow: "bg-[#ddb18f]/75",
    accent: "bg-[#fbf2e9]",
  },
  "longevity-healthy-aging": {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#eee5cf_100%)]",
    glow: "bg-[#c7b096]/75",
    accent: "bg-[#f6f1e3]",
  },
};

const FEATURE_THEMES = [
  {
    surface: "bg-[linear-gradient(180deg,#fffdf9_0%,#f3e6d6_100%)]",
    glow: "bg-[#ddb18f]/65",
    accent: "bg-[#fbf4eb]",
  },
  {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#ece8df_100%)]",
    glow: "bg-[#c7b096]/70",
    accent: "bg-[#f7f4ef]",
  },
  {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#f2e8df_100%)]",
    glow: "bg-[#d7b99a]/70",
    accent: "bg-[#faf3eb]",
  },
  {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#eceff4_100%)]",
    glow: "bg-[#9fb0c9]/70",
    accent: "bg-[#f4f6fa]",
  },
  {
    surface: "bg-[linear-gradient(180deg,#ffffff_0%,#e6ebf5_100%)]",
    glow: "bg-[#7f8aa8]/65",
    accent: "bg-[#f2f5fb]",
  },
] as const;

type BenefitItem = (typeof BENEFITS)[number];

type FeaturedCardData = {
  key: string;
  imageId: HomeImageId;
  title: string;
  excerpt: string;
  href: Route;
};

function BenefitShowcaseCard({ benefit }: { benefit: BenefitItem }) {
  const Icon = benefit.icon as ComponentType<{ className?: string }>;

  return (
    <div
      className={cn(
        styles.chrome,
        styles.chromeInteractive,
        "flex h-full flex-col rounded-[28px] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] p-6 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.35)]",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f3ede5] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-black/8 bg-black/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-text/50">
          Medical credibility
        </span>
      </div>
      <div className="mt-7 space-y-3">
        <h3 className="font-display text-[1.35rem] leading-[1.05] tracking-[-0.035em] text-black">
          {benefit.title}
        </h3>
        <p className="text-sm leading-6 text-brand-text/70">
          {benefit.description}
        </p>
      </div>
    </div>
  );
}

function CategoryShowcaseCard({ category }: { category: CategoryFrontmatter }) {
  const href = `/categories/${category.slug}` as Route;
  const imageId = `category-${category.slug}` as HomeImageId;
  const theme =
    CATEGORY_THEMES[category.slug as (typeof CATEGORY_ORDER)[number]] ??
    CATEGORY_THEMES["energy-metabolism"];

  return (
    <Link
      href={href}
      className={cn(
        styles.chrome,
        styles.chromeInteractive,
        theme.surface,
        "group flex h-full flex-col rounded-[28px] border border-black/6 p-3 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.3)]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[22px] border border-white/70",
          theme.accent,
        )}
      >
        <div
          className={cn(
            styles.pulse,
            "pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full blur-3xl",
            theme.glow,
          )}
        />
        <ImagePlaceholder
          id={imageId}
          maxWidthPx={900}
          className="w-full"
          boxClassName="rounded-[22px] bg-transparent"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 px-2 pb-2 pt-5">
        <h3 className="font-display text-[1.3rem] leading-[1.05] tracking-[-0.035em] text-black">
          {category.title}
        </h3>
        <p className="text-sm leading-6 text-brand-text/72">
          {category.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-black">
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function TherapyShowcaseCard({
  card,
  index,
  featured = false,
}: {
  card: FeaturedCardData;
  index: number;
  featured?: boolean;
}) {
  const theme = FEATURE_THEMES[index % FEATURE_THEMES.length];

  return (
    <Link
      href={card.href}
      className={cn(
        styles.chrome,
        styles.chromeInteractive,
        theme.surface,
        "group flex h-full flex-col rounded-[28px] border border-black/6 p-3 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.3)]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[22px] border border-white/70",
          theme.accent,
        )}
      >
        <div
          className={cn(
            styles.pulse,
            "pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl",
            theme.glow,
          )}
        />
        <ImagePlaceholder
          id={card.imageId}
          maxWidthPx={900}
          className="w-full"
          boxClassName="rounded-[22px] bg-transparent"
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col",
          featured ? "gap-4 px-3 pb-3 pt-6" : "gap-3 px-2 pb-2 pt-5",
        )}
      >
        <h3
          className={cn(
            "font-display leading-[1.03] tracking-[-0.04em] text-black",
            featured ? "text-[1.7rem] md:text-[2rem]" : "text-[1.25rem]",
          )}
        >
          {card.title}
        </h3>
        <p className="text-sm leading-6 text-brand-text/70">{card.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-black">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export async function PremiumHomeExperience() {
  const [peptides, categories, featuredItems] = await Promise.all([
    getAllPeptideFrontmatter(),
    getAllFrontmatter("categories"),
    Promise.all(
      FEATURED.map(async (item) => {
        if (item.source.kind === "stack") {
          const frontmatter = await getFrontmatterBySlug(
            "stacks",
            item.source.slug,
          );
          if (!frontmatter) return null;
          return {
            imageId: item.imageId,
            title: item.titleOverride ?? frontmatter.title,
            excerpt: frontmatter.excerpt,
            href: `/stacks/${frontmatter.slug}` as Route,
          };
        }
        return null;
      }),
    ),
  ]);

  const peptideBySlug = new Map(peptides.map((peptide) => [peptide.slug, peptide]));

  const featuredCards = FEATURED.map((item, index) => {
    if (item.source.kind === "peptide") {
      const peptide = peptideBySlug.get(item.source.slug);
      if (!peptide) return null;
      return {
        key: peptide.slug,
        imageId: item.imageId,
        title: item.titleOverride ?? peptide.title,
        excerpt: peptide.excerpt,
        href: `/peptides/${peptide.slug}` as Route,
      };
    }

    const stack = featuredItems[index];
    if (!stack) return null;
    return {
      key: `stack-${item.source.slug}`,
      imageId: stack.imageId,
      title: stack.title,
      excerpt: stack.excerpt,
      href: stack.href,
    };
  }).filter(Boolean) as FeaturedCardData[];

  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));
  const orderedCategories = CATEGORY_ORDER.map((slug) =>
    categoryBySlug.get(slug),
  ).filter(
    (category): category is NonNullable<typeof category> =>
      category !== undefined,
  );

  const primaryFeature = featuredCards[0] ?? null;
  const secondaryFeatures = primaryFeature ? featuredCards.slice(1) : featuredCards;

  return (
    <main className="relative overflow-hidden bg-[#f7f2ec] pb-16 pt-4 md:pb-24 md:pt-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_20%_0%,rgba(231,196,145,0.25),transparent_34%),radial-gradient(circle_at_82%_6%,rgba(127,138,168,0.16),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.45),rgba(247,242,236,0))]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-50"
      >
        <div className={cn(styles.noise, "h-full w-full")} />
      </div>

      <div className="mx-auto flex max-w-[1185px] flex-col gap-4 px-4 sm:px-6 lg:px-8">
        <section className={sectionShell("px-4 pb-5 pt-4 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10")}>
          <div
            aria-hidden
            className={cn(
              styles.gradientShift,
              "absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(231,196,145,0.2),transparent_30%),radial-gradient(circle_at_100%_0%,rgba(184,204,228,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.86)_0%,rgba(248,244,239,0.82)_100%)]",
            )}
          />
          <div className="relative grid gap-10 xl:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)] xl:items-center">
            <div className="pt-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/45">
                Peptide Membership
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-[2.35rem] leading-[0.96] tracking-[-0.065em] text-black sm:text-[3rem] md:text-[4.2rem]">
                Pharmaceutical-Grade Peptide Therapy, Guided by Medical
                Professionals
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-brand-text/72 md:text-lg">
                Personalized wellness optimization focused on recovery,
                metabolism, longevity, energy, sleep, and performance.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-black px-6 text-white hover:bg-black/90"
                >
                  <Link href="/peptides">Explore Peptides</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 border-black/12 bg-white/85 px-6 text-black hover:bg-white"
                >
                  <Link href="#membership">See Membership</Link>
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  "Licensed pharmacies",
                  "Provider-guided",
                  "Private & secure",
                ].map((item) => (
                  <div
                    key={item}
                    className={cn(
                      styles.chrome,
                      "rounded-[22px] border border-black/6 bg-white/78 px-4 py-3 shadow-[0_18px_40px_-32px_rgba(15,23,42,0.28)] backdrop-blur",
                    )}
                  >
                    <div className="flex items-center gap-2.5 text-sm font-medium text-black">
                      <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className={cn(
                  styles.floatSlow,
                  "pointer-events-none absolute -left-10 top-10 h-28 w-28 rounded-full bg-brand-gold/25 blur-3xl",
                )}
              />
              <div
                aria-hidden
                className={cn(
                  styles.float,
                  "pointer-events-none absolute -right-10 bottom-10 h-32 w-32 rounded-full bg-brand-sky/30 blur-3xl",
                )}
              />

              <div
                className={cn(
                  styles.chrome,
                  "relative rounded-[32px] border border-black/6 bg-[linear-gradient(160deg,#f3eadf_0%,#ece4db_42%,#d9ccb9_100%)] p-3 shadow-[0_28px_90px_-40px_rgba(15,23,42,0.42)]",
                )}
              >
                <div className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0))]">
                  <div className="absolute left-5 top-5 z-10 rounded-full border border-white/45 bg-white/18 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                    Provider-guided care
                  </div>
                  <ImagePlaceholder
                    id="hero"
                    maxWidthPx={1200}
                    className="w-full"
                    boxClassName="rounded-[26px] bg-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-5 bottom-5 rounded-[22px] border border-white/30 bg-white/16 p-5 text-white backdrop-blur-md">
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/78">
                      Premium oversight
                    </p>
                    <p className="mt-3 max-w-sm font-display text-[1.75rem] leading-[1.02] tracking-[-0.045em]">
                      Provider-guided wellness from discovery to delivery.
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/84">
                      Simple access to therapies, renewals, provider oversight,
                      and wellness education in one place.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={cn(
                  styles.float,
                  "absolute -left-2 bottom-6 hidden max-w-[260px] rounded-[24px] border border-black/6 bg-white/92 p-4 shadow-[0_22px_60px_-34px_rgba(15,23,42,0.42)] backdrop-blur xl:block",
                )}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
                  Membership-backed
                </p>
                <div className="mt-3 space-y-2 text-sm text-brand-text/72">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-brand-gold" />
                    Ongoing membership support
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-brand-gold" />
                    Convenient home delivery
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <SectionHeading
            eyebrow="Why Patients Choose Us"
            title="Built around medical credibility"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <BenefitShowcaseCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        </section>

        <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <SectionHeading
            eyebrow="Shop By Goal"
            title="Explore Wellness Categories"
            intro="Visually clean entry points into provider-supported peptide therapies, organized around the outcomes that matter most."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {orderedCategories.map((category) => (
              <CategoryShowcaseCard key={category.slug} category={category} />
            ))}
          </div>
        </section>

        <section
          id="how-it-works"
          className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:items-center">
            <div
              className={cn(
                styles.chrome,
                "relative overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#c7b096_0%,#af8f72_42%,#876f5b_100%)] p-3 shadow-[0_24px_70px_-36px_rgba(17,28,42,0.35)]",
              )}
            >
              <div
                aria-hidden
                className={cn(
                  styles.pulse,
                  "absolute inset-x-10 top-8 h-28 rounded-full bg-white/18 blur-3xl",
                )}
              />
              <div className="absolute left-6 top-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/16 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                <FlaskConical className="h-3.5 w-3.5" />
                Provider guided
              </div>
              <ImagePlaceholder
                id="how-it-works"
                maxWidthPx={900}
                className="w-full"
                boxClassName="rounded-[22px] bg-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 rounded-[22px] bg-white/18 p-5 text-white backdrop-blur-md">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/78">
                  Membership-backed care
                </p>
                <p className="mt-3 font-display text-[1.65rem] leading-[1.04] tracking-[-0.04em]">
                  Review, prescribe, fulfill, and support.
                </p>
                <p className="mt-3 max-w-sm text-sm leading-6 text-white/84">
                  A simple, supervised path from sign-up to delivery,
                  designed to keep the experience low-touch without
                  compromising medical oversight.
                </p>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Process"
                title="How It Works"
                intro="A simple, supervised path from sign-up to delivery — designed to keep the experience low-touch without compromising medical oversight."
              />
              <ol className="mt-7 grid gap-4">
                {STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className={cn(
                      styles.chrome,
                      "rounded-[24px] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] p-5 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.24)]",
                    )}
                  >
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffc671] font-display text-sm font-semibold text-black">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-black">{step.title}</p>
                        <p className="mt-2 text-sm leading-6 text-brand-text/70">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <SectionHeading
            eyebrow="Best Sellers"
            title="Featured Therapies"
            intro="Provider-loved options patients reach for across recovery, longevity, body composition, and performance."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            {primaryFeature ? (
              <TherapyShowcaseCard
                card={primaryFeature}
                index={0}
                featured
              />
            ) : null}
            <div className="grid gap-4 sm:grid-cols-2">
              {secondaryFeatures.map((card, index) => (
                <TherapyShowcaseCard
                  key={card.key}
                  card={card}
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </section>

        <section className={darkShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <div
            aria-hidden
            className={cn(
              styles.gradientShift,
              "absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(218,167,92,0.24),transparent_24%),radial-gradient(circle_at_100%_20%,rgba(184,204,228,0.16),transparent_26%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.08),transparent_35%)]",
            )}
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Education"
                title="Why Medical Oversight Matters"
                inverse
              />
              <p className="mt-5 max-w-xl text-base text-white/82">
                Many peptide products online lack the basic infrastructure
                responsible care depends on:
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {OVERSIGHT_GAPS.map((gap) => (
                  <li
                    key={gap}
                    className="rounded-[20px] border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white/84 backdrop-blur"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-brand-gold" />
                      {gap}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-xl text-base text-white/74">
                We work with licensed pharmacies and medical providers to help
                ensure therapies are professionally reviewed, properly sourced,
                and responsibly managed.
              </p>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className={cn(
                  styles.floatSlow,
                  "pointer-events-none absolute -left-8 top-6 h-28 w-28 rounded-full bg-brand-gold/18 blur-3xl",
                )}
              />
              <div
                className={cn(
                  styles.chrome,
                  "rounded-[28px] border border-white/10 bg-white/[0.06] p-3 backdrop-blur shadow-[0_28px_80px_-40px_rgba(0,0,0,0.6)]",
                )}
              >
                <div className="absolute left-8 top-8 z-10 rounded-full border border-white/30 bg-white/16 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                  Licensed oversight
                </div>
                <ImagePlaceholder
                  id="oversight"
                  maxWidthPx={1100}
                  className="w-full"
                  boxClassName="rounded-[22px] bg-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="membership"
          className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}
        >
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-center">
            <div>
              <SectionHeading
                eyebrow="Membership"
                title="One simple plan. Premium support."
                intro="Designed to feel premium, simple, and supportive — your membership covers provider access, prescription management, and ongoing wellness support."
              />
              <div
                className={cn(
                  styles.chrome,
                  "mt-7 rounded-[28px] border border-black/6 bg-[linear-gradient(160deg,#f5eadf_0%,#efe4d7_46%,#d8c8b4_100%)] p-3 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.34)]",
                )}
              >
                <div className="relative overflow-hidden rounded-[22px]">
                  <div className="absolute left-5 top-5 z-10 rounded-full border border-white/50 bg-white/18 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                    Premium welcome kit
                  </div>
                  <ImagePlaceholder
                    id="membership"
                    maxWidthPx={1000}
                    className="w-full"
                    boxClassName="rounded-[22px] bg-transparent"
                  />
                </div>
              </div>
            </div>

            <div
              className={cn(
                styles.chrome,
                "rounded-[30px] border border-black/6 bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] p-6 shadow-[0_24px_70px_-42px_rgba(15,23,42,0.32)] sm:p-8 lg:p-10",
              )}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/45">
                Membership Includes
              </p>
              <h3 className="mt-3 font-display text-[1.85rem] leading-[1.03] tracking-[-0.045em] text-black md:text-[2.4rem]">
                Everything you need to start, simply.
              </h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {MEMBERSHIP_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="rounded-[18px] border border-black/6 bg-white/80 px-4 py-3 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.38)]"
                  >
                    <div className="flex items-start gap-3 text-sm text-brand-text/78">
                      <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{benefit}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-5 border-t border-black/8 pt-6 md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-brand-text/68">
                  <span className="font-display text-[1.35rem] text-black">
                    $99
                  </span>
                  <span className="mx-1.5">/ month</span>
                  <span>· Cancel anytime</span>
                </p>
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-black px-6 text-white hover:bg-black/90"
                >
                  <Link href="/peptides">Become a Member</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className={darkShell("px-4 py-14 sm:px-8 lg:px-10 lg:py-16")}>
          <div aria-hidden className="absolute inset-0 opacity-32">
            <ImagePlaceholder
              id="final-cta"
              maxWidthPx={2200}
              hideLabel
              className="!max-w-none"
              boxClassName="h-full w-full rounded-none border-none"
            />
          </div>
          <div
            aria-hidden
            className={cn(
              styles.gradientShift,
              "absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(218,167,92,0.26),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(184,204,228,0.18),transparent_24%),linear-gradient(180deg,rgba(8,23,51,0.18),rgba(8,23,51,0.72))]",
            )}
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Ready to begin"
              title="Start Optimizing Your Wellness"
              intro="Join the membership and explore provider-guided peptide therapies designed to support recovery, energy, metabolism, longevity, and performance."
              inverse
              align="center"
            />
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 bg-white px-6 text-black hover:bg-white/92"
              >
                <Link href="/peptides" className="inline-flex items-center gap-2">
                  Explore Our Peptides
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-white/78">
              {[
                "Licensed pharmacies",
                "Provider-guided",
                "Private & secure",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 backdrop-blur"
                >
                  <ChevronRight className="h-4 w-4 text-brand-gold-light" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default PremiumHomeExperience;
