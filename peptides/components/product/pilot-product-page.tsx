import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Brain,
  Check,
  Clock3,
  Dumbbell,
  FlaskConical,
  Heart,
  Leaf,
  MessageSquare,
  MoonStar,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import {
  ImagePlaceholder,
  Pill,
  PremiumPageFrame,
  PriceTag,
} from "@/components/primitives";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { HomeImageId } from "@/content/home-images";
import type { PeptideFrontmatter } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

type ProductTemplatePageProps = {
  peptide: PeptideFrontmatter;
  content: ReactNode;
  comparisonProduct?: PeptideFrontmatter;
  relatedProducts: PeptideFrontmatter[];
};

type Highlight = {
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
};

type Step = {
  title: string;
  body: string;
};

type Faq = {
  question: string;
  answer: string;
};

type Theme = {
  badge: string;
  heroGradient: string;
  heroGlow: string;
  capsuleGradient: string;
  accentSurface: string;
  compareSurface: string;
};

const PRODUCT_IMAGE_BY_SLUG: Partial<Record<string, HomeImageId>> = {
  "nad-plus": "featured-nad-plus",
  tesamorelin: "featured-tesamorelin",
  "mots-c": "featured-mots-c",
  "cjc-ipamorelin": "featured-cjc-ipamorelin",
};

const termCopy: Record<string, Highlight> = {
  "anti-aging": {
    title: "Healthy aging support",
    body:
      "Often explored in programs centered on resilience, recovery, and long-horizon wellness goals.",
    icon: Sparkles,
  },
  "biological age": {
    title: "Aging-focused protocol",
    body:
      "Used when patients want a plan aligned with long-term vitality and how they feel over time.",
    icon: ShieldCheck,
  },
  "cellular health": {
    title: "Cellular support",
    body:
      "Built for patients who want broad support around resilience, recovery, and foundational wellness.",
    icon: ShieldCheck,
  },
  collagen: {
    title: "Collagen support",
    body:
      "Useful when the goal is stronger connective tissue support, skin health, and overall repair.",
    icon: Sparkles,
  },
  "cognitive enhancement": {
    title: "Sharper cognition",
    body:
      "Selected when patients are focused on attention, clarity, and day-to-day mental performance.",
    icon: Brain,
  },
  "copper peptide": {
    title: "Copper peptide support",
    body:
      "Included in plans aimed at repair, skin support, and the appearance of healthier tissue recovery.",
    icon: Sparkles,
  },
  "deep sleep": {
    title: "Deeper sleep support",
    body:
      "Often considered when more restorative sleep is a priority for recovery, energy, and resilience.",
    icon: MoonStar,
  },
  energy: {
    title: "Steadier energy",
    body:
      "A common fit when patients want more consistent day-to-day stamina and less of the drained feeling.",
    icon: BatteryCharging,
  },
  focus: {
    title: "Focused performance",
    body:
      "Supports goals around mental clarity, task endurance, and staying locked in through demanding days.",
    icon: Brain,
  },
  "growth hormone": {
    title: "Growth hormone signaling",
    body:
      "Typically used in plans centered on recovery, sleep quality, and body composition support.",
    icon: Dumbbell,
  },
  "gut health": {
    title: "Digestive support",
    body:
      "Chosen when the care plan is focused on recovery that also touches inflammation and gut comfort.",
    icon: Leaf,
  },
  hormone: {
    title: "Hormone support",
    body:
      "Useful when the goal is to align treatment with libido, hormone balance, and performance-related concerns.",
    icon: Heart,
  },
  inflammation: {
    title: "Inflammation support",
    body:
      "Often part of recovery-oriented protocols where calming irritation and promoting repair both matter.",
    icon: Leaf,
  },
  "insulin resistance": {
    title: "Metabolic support",
    body:
      "Relevant for patients whose goals overlap with metabolic efficiency, weight management, and resilience.",
    icon: Activity,
  },
  libido: {
    title: "Libido support",
    body:
      "Selected when the treatment goal is improved desire, responsiveness, and confidence around intimacy.",
    icon: Heart,
  },
  "lean body mass": {
    title: "Lean mass support",
    body:
      "A strong fit when preserving or supporting muscle is part of the broader wellness or performance goal.",
    icon: Dumbbell,
  },
  metabolism: {
    title: "Metabolic rhythm",
    body:
      "Often used when patients want support around energy production, weight goals, and day-to-day wellness.",
    icon: Activity,
  },
  mitochondria: {
    title: "Mitochondrial support",
    body:
      "Focused on how efficiently cells create and use energy, especially during high demand or recovery.",
    icon: BatteryCharging,
  },
  mobility: {
    title: "Mobility and repair",
    body:
      "A fit for patients who want support returning to movement, training, and more comfortable function.",
    icon: Activity,
  },
  mood: {
    title: "Mood resilience",
    body:
      "Useful when treatment goals include steadier emotional regulation and day-to-day stress tolerance.",
    icon: Sparkles,
  },
  "neurological function": {
    title: "Neurological support",
    body:
      "Often explored when the goal is better clarity, cognitive resilience, and mental steadiness.",
    icon: Brain,
  },
  "pro-long life": {
    title: "Longevity support",
    body:
      "Aligned with long-term wellness goals where patients want a plan built around sustainable vitality.",
    icon: Sparkles,
  },
  recovery: {
    title: "Recovery support",
    body:
      "Fits well for patients who want better bounce-back from training, travel, injuries, or high stress.",
    icon: ShieldCheck,
  },
  "sex drive": {
    title: "Sex drive support",
    body:
      "Built for patients who want a provider-guided option focused on desire and sexual wellness goals.",
    icon: Heart,
  },
  "sexual arousal": {
    title: "Responsiveness support",
    body:
      "Commonly explored when the goal is stronger responsiveness and more confidence in intimacy.",
    icon: Heart,
  },
  "sexual function": {
    title: "Sexual function",
    body:
      "Used in plans that support function, performance, and the broader hormone-wellness picture.",
    icon: Heart,
  },
  "skin support": {
    title: "Skin-focused repair",
    body:
      "Relevant when a patient wants repair support that also touches skin quality and collagen pathways.",
    icon: Sparkles,
  },
  sleep: {
    title: "Sleep quality",
    body:
      "Often part of protocols designed to improve restorative sleep and the recovery that depends on it.",
    icon: MoonStar,
  },
  strength: {
    title: "Strength goals",
    body:
      "Used when the care plan is shaped around training performance, output, and resilience under load.",
    icon: Dumbbell,
  },
  "stress resilience": {
    title: "Stress resilience",
    body:
      "Selected when patients want support staying more steady, adaptable, and mentally durable.",
    icon: ShieldCheck,
  },
  "stress response": {
    title: "Stress response",
    body:
      "Built for patients who want a calmer, more recoverable response to physical or mental load.",
    icon: ShieldCheck,
  },
  "telomere length": {
    title: "Longevity pathways",
    body:
      "Often discussed in healthy-aging protocols centered on repair, vitality, and durable long-term support.",
    icon: Sparkles,
  },
  testosterone: {
    title: "Testosterone support",
    body:
      "Relevant for patients focused on drive, performance, and hormone-related quality-of-life goals.",
    icon: Heart,
  },
  "tissue repair": {
    title: "Repair and rebuilding",
    body:
      "A natural fit when healing support, tissue recovery, and getting back to activity are priorities.",
    icon: ShieldCheck,
  },
  "weight loss": {
    title: "Body composition support",
    body:
      "Often chosen when patients are pairing treatment with exercise, nutrition, and provider guidance around body goals.",
    icon: Activity,
  },
};

const themeByCategory: Record<string, Theme> = {
  "cognitive-mood-support": {
    badge: "Cognitive & mood support",
    heroGradient: "bg-[linear-gradient(145deg,#9aa7cb_0%,#7886b0_42%,#4f628f_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_22%_18%,rgba(255,255,255,0.4),transparent_28%),radial-gradient(circle_at_78%_16%,rgba(255,255,255,0.2),transparent_24%),radial-gradient(circle_at_72%_78%,rgba(241,236,255,0.2),transparent_30%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#eef2fb_0%,#d6deef_56%,#adb8d5_100%)]",
    accentSurface: "bg-[#e7ebf6]",
    compareSurface: "bg-[#e5e9f5]",
  },
  "energy-metabolism": {
    badge: "Energy & metabolism",
    heroGradient: "bg-[linear-gradient(145deg,#c7b096_0%,#af8f72_42%,#876f5b_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.45),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.22),transparent_22%),radial-gradient(circle_at_70%_78%,rgba(245,239,231,0.28),transparent_30%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#fbf8f2_0%,#f4e7c8_56%,#dbc892_100%)]",
    accentSurface: "bg-[#f0e5d2]",
    compareSurface: "bg-[#f0e5d2]",
  },
  "hormone-sexual-wellness": {
    badge: "Hormone & sexual wellness",
    heroGradient: "bg-[linear-gradient(145deg,#d6a9a6_0%,#b87e80_40%,#85585c_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.42),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.18),transparent_24%),radial-gradient(circle_at_70%_78%,rgba(255,235,239,0.2),transparent_28%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#fbf4f3_0%,#f1d8d7_56%,#ddb1b2_100%)]",
    accentSurface: "bg-[#f3dfdd]",
    compareSurface: "bg-[#f1dada]",
  },
  "longevity-healthy-aging": {
    badge: "Longevity & healthy aging",
    heroGradient: "bg-[linear-gradient(145deg,#c3b899_0%,#968c69_42%,#6a634b_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.42),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.18),transparent_24%),radial-gradient(circle_at_70%_78%,rgba(246,244,229,0.22),transparent_30%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#faf8f0_0%,#ece6c8_56%,#d6ca97_100%)]",
    accentSurface: "bg-[#eee7cb]",
    compareSurface: "bg-[#eee6cb]",
  },
  "recovery-repair": {
    badge: "Recovery & repair",
    heroGradient: "bg-[linear-gradient(145deg,#afbcba_0%,#78908d_42%,#4f6d69_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.42),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.2),transparent_24%),radial-gradient(circle_at_70%_78%,rgba(235,246,243,0.22),transparent_28%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#f5f8f7_0%,#dde8e5_56%,#b5c8c2_100%)]",
    accentSurface: "bg-[#dfeae7]",
    compareSurface: "bg-[#dde8e5]",
  },
  "sleep-recovery": {
    badge: "Sleep & recovery",
    heroGradient: "bg-[linear-gradient(145deg,#7f8aa8_0%,#55607e_42%,#303954_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.32),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_70%_78%,rgba(225,232,250,0.16),transparent_28%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#f1f3f8_0%,#d9dfeb_56%,#aab6d2_100%)]",
    accentSurface: "bg-[#e3e7f2]",
    compareSurface: "bg-[#dfe4f0]",
  },
  "weight-loss-body-composition": {
    badge: "Body composition",
    heroGradient: "bg-[linear-gradient(145deg,#d3b48f_0%,#c0865a_42%,#8f613e_100%)]",
    heroGlow:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.42),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.18),transparent_24%),radial-gradient(circle_at_70%_78%,rgba(255,238,227,0.22),transparent_28%)]",
    capsuleGradient: "bg-[linear-gradient(180deg,#fbf7f2_0%,#f0ddcb_56%,#ddb18f_100%)]",
    accentSurface: "bg-[#f1dfcf]",
    compareSurface: "bg-[#f0e0d0]",
  },
};

const defaultTheme: Theme = {
  badge: "Provider-guided therapy",
  heroGradient: "bg-[linear-gradient(145deg,#c7b096_0%,#af8f72_42%,#876f5b_100%)]",
  heroGlow:
    "bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.45),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.22),transparent_22%),radial-gradient(circle_at_70%_78%,rgba(245,239,231,0.28),transparent_30%)]",
  capsuleGradient: "bg-[linear-gradient(180deg,#fbf8f2_0%,#f4e7c8_56%,#dbc892_100%)]",
  accentSurface: "bg-[#f0e5d2]",
  compareSurface: "bg-[#f0e5d2]",
};

const defaultHighlightFallbacks = [
  "Provider-guided protocol",
  "Dosing snapshot",
  "What patients monitor",
];

function sectionShell(className?: string) {
  return cn(
    "overflow-hidden rounded-[28px] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04),0_18px_50px_rgba(15,23,42,0.06)]",
    className,
  );
}

function formatWeeks(supplyWeeks: number) {
  return `${supplyWeeks}-week supply`;
}

function humanizeTerm(term: string) {
  return term
    .split("-")
    .join(" ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function lowerizeTerm(term: string) {
  return humanizeTerm(term).toLowerCase();
}

function joinList(items: string[]) {
  if (items.length <= 1) {
    return items[0] ?? "";
  }

  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }

  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}

function shortenText(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trimEnd()}...`;
}

function getTheme(peptide: PeptideFrontmatter) {
  return peptide.categories
    .map((category) => themeByCategory[category])
    .find(Boolean) ?? defaultTheme;
}

function getHeroBullets(peptide: PeptideFrontmatter) {
  const focusTerms = peptide.tags.slice(0, 2).map(lowerizeTerm);
  const focusLine = focusTerms.length
    ? `Commonly explored for ${joinList(focusTerms)} support.`
    : "Built around provider-guided peptide therapy and consistent follow-up.";
  const doseLine = peptide.injectedPerDose.startsWith("Not listed")
    ? "Exact dosing is reviewed during provider evaluation and refined to your goals."
    : `Current dosing snapshot lists ${peptide.injectedPerDose}.`;

  return [
    focusLine,
    `${formatWeeks(peptide.supplyWeeks)} with provider-guided dosing and fulfillment.`,
    doseLine,
  ];
}

function getFallbackHighlight(peptide: PeptideFrontmatter, key: string): Highlight {
  const hasProtocolDetails = !peptide.protocol.startsWith("Not listed");

  switch (key) {
    case "Provider-guided protocol":
      return {
        title: "Provider-guided protocol",
        body: hasProtocolDetails
          ? `Current source protocol: ${shortenText(peptide.protocol, 110)}`
          : "Your provider will confirm dosing, frequency, and administration based on your goals, history, and treatment context.",
        icon: FlaskConical,
      };
    case "Dosing snapshot":
      return {
        title: "Dosing snapshot",
        body: `Each order is built around ${formatWeeks(peptide.supplyWeeks)}, with ${peptide.concentration} and ${peptide.injectedPerDose}.`,
        icon: Package,
      };
    default:
      return {
        title: "What patients monitor",
        body: `The current source notes possible side effects including ${shortenText(peptide.sideEffects, 100)}.`,
        icon: ShieldCheck,
      };
  }
}

function getHighlights(peptide: PeptideFrontmatter) {
  const mappedHighlights = peptide.tags
    .map((tag) => termCopy[tag] ?? {
      title: humanizeTerm(tag),
      body: `Often used in care plans centered on ${lowerizeTerm(tag)} and guided by provider oversight.`,
      icon: Sparkles,
    })
    .slice(0, 4);

  const titles = new Set(mappedHighlights.map((item) => item.title));
  const highlights = [...mappedHighlights];

  for (const fallback of defaultHighlightFallbacks) {
    if (highlights.length >= 4) {
      break;
    }

    const nextHighlight = getFallbackHighlight(peptide, fallback);
    if (!titles.has(nextHighlight.title)) {
      highlights.push(nextHighlight);
      titles.add(nextHighlight.title);
    }
  }

  return highlights.slice(0, 4);
}

function getSteps(peptide: PeptideFrontmatter): Step[] {
  const hasProtocolDetails = !peptide.protocol.startsWith("Not listed");

  return [
    {
      title: "Join the membership",
      body:
        "Start with the VA Health peptide membership so your provider can review goals, history, and the broader treatment plan behind your order.",
    },
    {
      title: "Complete provider review",
      body: `Your intake is evaluated to confirm whether ${peptide.title} fits your goals, history, and the kind of support you actually need.`,
    },
    {
      title: "Receive a personalized protocol",
      body: hasProtocolDetails
        ? `If prescribed, your plan is aligned with the current source protocol of ${shortenText(peptide.protocol, 92)} and adjusted when appropriate.`
        : "If prescribed, your provider sets the dosing schedule, administration plan, and follow-up rhythm based on your goals and history.",
    },
    {
      title: "Stay supported between orders",
      body:
        "Membership keeps you connected for follow-up questions, refill planning, and adjustments as your goals or response to treatment evolve.",
    },
  ];
}

function getSupportItems(peptide: PeptideFrontmatter) {
  return [
    `A provider-guided ${peptide.title} treatment plan tied to your goals`,
    "Access to dosage adjustments and protocol support",
    "Messaging for follow-up questions between visits",
    "Monthly membership benefits that support repeat ordering",
    "A pharmacy fulfillment workflow built around provider approval",
  ];
}

function getBestFor(peptide: PeptideFrontmatter) {
  const productSpecific = peptide.tags.slice(0, 3).map((tag) => humanizeTerm(tag));
  const defaults = [
    "Provider-guided dosing and follow-up",
    "Patients who want a structured protocol",
    "Goals that benefit from pharmacy fulfillment and support",
  ];

  return [...productSpecific, ...defaults].slice(0, 4);
}

function getFaqs(peptide: PeptideFrontmatter, comparisonProduct?: PeptideFrontmatter): Faq[] {
  const focusTerms = peptide.tags.slice(0, 3).map(lowerizeTerm);
  const comparisonTitle = comparisonProduct?.title ?? "other peptide options";
  const hasProtocolDetails = !peptide.protocol.startsWith("Not listed");
  const hasSideEffectDetails = !peptide.sideEffects.startsWith("Not listed");

  return [
    {
      question: `Who is ${peptide.title} usually a strong fit for?`,
      answer: `${peptide.title} is commonly considered when the goal is ${joinList(focusTerms)}. A provider determines whether it fits your history, current symptoms, and broader treatment goals.`,
    },
    {
      question: `How is ${peptide.title} typically dosed?`,
      answer: hasProtocolDetails
        ? `The current source protocol lists ${peptide.protocol}. Your provider may adjust the plan based on response, history, and what is clinically appropriate for you.`
        : `The current source does not list a fixed public protocol for ${peptide.title}. Your provider will determine dosing, frequency, and administration based on your evaluation and goals.`,
    },
    {
      question: `How long does one order of ${peptide.title} last?`,
      answer: `This product is currently set up as a ${formatWeeks(peptide.supplyWeeks)}. Refill timing and continuation decisions still run through provider review and active membership status.`,
    },
    {
      question: `How does ${peptide.title} compare with ${comparisonTitle}?`,
      answer: `The best comparison depends on your goals. ${peptide.title} may make more sense when your plan is centered on ${joinList(focusTerms)}, while ${comparisonTitle} may fit a simpler or different starting point. A provider can help decide which is more appropriate.`,
    },
    {
      question: `What side effects are listed for ${peptide.title}?`,
      answer: hasSideEffectDetails
        ? `The current source notes ${peptide.sideEffects}. Final counseling, risk review, and any decision to continue or adjust treatment comes from your provider.`
        : `A standardized side-effect summary is not listed in the current source for ${peptide.title}. Your provider will review expected tolerability, monitoring, and any relevant precautions during evaluation.`,
    },
    {
      question: "Is this page medical advice?",
      answer:
        "No. This page is educational. Prescription eligibility, dosing, and treatment recommendations are determined by a licensed provider after reviewing your intake and goals.",
    },
  ];
}

function getComparisonPoints(peptide: PeptideFrontmatter, comparisonProduct?: PeptideFrontmatter) {
  if (!comparisonProduct) {
    return [
      "A provider can help compare this peptide with other options based on goals, response, and protocol fit.",
      "The right starting point depends on whether your priority is simplicity, body systems targeted, or follow-up needs.",
      "Treatment decisions should be made through provider review rather than price alone.",
    ];
  }

  return [
    `${comparisonProduct.title} can be a better fit when the main goal is ${joinList(
      comparisonProduct.tags.slice(0, 2).map(lowerizeTerm),
    )}.`,
    `${peptide.title} is often the stronger match when the focus is ${joinList(
      peptide.tags.slice(0, 2).map(lowerizeTerm),
    )}.`,
    "A provider can help decide whether to start with one therapy, pair treatments later, or take a simpler first step.",
  ];
}

function ProductHeroVisual({
  peptide,
  theme,
}: {
  peptide: PeptideFrontmatter;
  theme: Theme;
}) {
  const imageId = PRODUCT_IMAGE_BY_SLUG[peptide.slug];

  return (
    <div
      className={cn(
        "relative min-h-[320px] overflow-hidden rounded-[26px] sm:min-h-[420px] xl:min-h-[640px]",
        theme.heroGradient,
      )}
    >
      <div className={cn("absolute inset-0", theme.heroGlow)} />
      {imageId ? (
        <>
          <ImagePlaceholder
            id={imageId}
            maxWidthPx={1400}
            hideLabel
            className="h-full w-full !max-w-none"
            boxClassName="h-full w-full rounded-[26px] border-none bg-transparent"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,51,0.08)_0%,rgba(8,23,51,0.18)_40%,rgba(8,23,51,0.46)_100%)]" />
          <div className="absolute right-7 top-6 rounded-full border border-white/40 bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
            {peptide.title}
          </div>
          <div className="absolute inset-x-6 bottom-6 rounded-[22px] border border-white/24 bg-white/14 p-5 text-white backdrop-blur-md sm:inset-x-8 sm:bottom-8 sm:p-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
              {theme.badge}
            </p>
            <p className="mt-3 max-w-xs font-display text-[1.8rem] leading-[1.02] tracking-[-0.045em] sm:text-[2.2rem]">
              {peptide.title}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/84">
              {peptide.excerpt}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="absolute -left-6 bottom-8 h-40 w-40 rounded-full border border-white/20 bg-white/10 blur-xl" />
          <div className="absolute bottom-12 right-8 rounded-full border border-white/35 bg-white/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white/85 backdrop-blur">
            {theme.badge}
          </div>
          <div className="absolute right-7 top-6 rounded-full border border-white/40 bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
            {peptide.title}
          </div>

          <div
            className={cn(
              "absolute left-1/2 top-1/2 h-[74%] w-[82px] -translate-x-1/2 -translate-y-1/2 rounded-[34px] border border-white/55 shadow-[0_28px_70px_rgba(17,28,42,0.22)]",
              theme.capsuleGradient,
            )}
          >
            <div className="absolute left-1/2 top-[8%] h-[20%] w-[52px] -translate-x-1/2 rounded-[16px] bg-[linear-gradient(180deg,#f7f3eb_0%,#efe4cf_100%)]" />
            <div className="absolute left-1/2 top-[34%] h-[30%] w-[46px] -translate-x-1/2 rounded-[16px] bg-[linear-gradient(180deg,#ffffff_0%,#f9f5ee_100%)] shadow-inner" />
            <div className="absolute left-1/2 top-[38%] h-[22%] w-[30px] -translate-x-1/2 rounded-[12px] bg-[linear-gradient(180deg,#d3e5aa_0%,#8fa85e_100%)]" />
            <div className="absolute inset-x-[18px] bottom-[15%] h-[2px] rounded-full bg-black/10" />
          </div>
        </>
      )}
    </div>
  );
}

function HighlightCard({
  highlight,
  theme,
}: {
  highlight: Highlight;
  theme: Theme;
}) {
  const Icon = highlight.icon;

  return (
    <article className={cn("flex h-full flex-col rounded-[18px] p-6", theme.accentSurface)}>
      <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-brand-navy">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-display text-[1.45rem] leading-tight text-brand-navy">
        {highlight.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-brand-text/70">{highlight.body}</p>
    </article>
  );
}

export function ProductTemplatePage({
  peptide,
  content,
  comparisonProduct,
  relatedProducts,
}: ProductTemplatePageProps) {
  const theme = getTheme(peptide);
  const hasSideEffectDetails = !peptide.sideEffects.startsWith("Not listed");
  const heroBullets = getHeroBullets(peptide);
  const highlights = getHighlights(peptide);
  const steps = getSteps(peptide);
  const supportItems = getSupportItems(peptide);
  const bestFor = getBestFor(peptide);
  const faqs = getFaqs(peptide, comparisonProduct);
  const comparisonPoints = getComparisonPoints(peptide, comparisonProduct);

  return (
    <PremiumPageFrame>
        <section className={sectionShell()}>
          <div className="mx-auto grid max-w-[1144px] gap-6 px-4 pb-8 pt-4 sm:px-8 sm:pb-10 lg:px-10 lg:pb-[60px] xl:grid-cols-[minmax(0,756px)_331px] xl:gap-12">
            <ProductHeroVisual peptide={peptide} theme={theme} />

            <div className="pt-2 xl:pt-[56px]">
              <p className="text-[15px] leading-7 text-brand-text/75">{theme.badge}</p>
              <h1 className="mt-2 font-display text-[2rem] leading-[0.98] tracking-[-0.06em] text-black sm:text-[2.5rem] md:text-[3.875rem] md:leading-[0.97]">
                {peptide.title}
              </h1>

              <p className="mt-4 text-[15px] leading-6 text-brand-text/72 md:text-base md:leading-7">
                {peptide.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {peptide.tags.map((tag) => (
                  <Pill
                    key={tag}
                    variant="outline"
                    className="border-black/10 bg-black/[0.02] px-3 py-1 text-[12px] text-black/75"
                  >
                    {humanizeTerm(tag)}
                  </Pill>
                ))}
              </div>

              <ul className="mt-6 space-y-3 pl-5 text-[15px] leading-6 text-black/72 marker:text-black">
                {heroBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PriceTag
                  priceUsd={peptide.priceUsd}
                  supplyWeeks={peptide.supplyWeeks}
                  className="bg-black px-5 py-2.5 text-[15px] font-medium text-white"
                />
                <p className="text-sm leading-6 text-brand-text/65">
                  Monthly membership required for provider review and support.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <AddToCartButton
                  item={{
                    slug: peptide.slug,
                    title: peptide.title,
                    priceUsd: peptide.priceUsd,
                    supplyWeeks: peptide.supplyWeeks,
                  }}
                  className="h-12 w-full bg-black px-6 text-white hover:bg-black/90"
                />
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full border-black/15 bg-white text-black hover:bg-black/[0.03]"
                >
                  <Link href="#is-it-right-for-you">See if it fits your goals</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="h-12 w-full justify-start px-6 text-black/65 hover:bg-black/[0.02] hover:text-black"
                >
                  <Link href="#how-it-works">How the protocol works</Link>
                </Button>
              </div>

              <Accordion type="single" collapsible className="mt-5 border-t border-black/8 pt-1">
                <AccordionItem value="what-is-it" className="border-black/8">
                  <AccordionTrigger className="py-4 text-base font-medium text-black hover:text-black/80">
                    Meet {peptide.title}
                  </AccordionTrigger>
                  <AccordionContent className="pr-0 text-sm leading-6 text-brand-text/72">
                    {peptide.excerpt} This product is presented inside the VA Health product template so patients can review benefits, protocol details, support, and next-step options in a consistent way.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="snapshot" className="border-black/8">
                  <AccordionTrigger className="py-4 text-base font-medium text-black hover:text-black/80">
                    Protocol snapshot
                  </AccordionTrigger>
                  <AccordionContent className="pr-0">
                    <dl className="grid gap-3 text-sm text-brand-text/75">
                      <div className="grid gap-1">
                        <dt className="text-[11px] uppercase tracking-[0.18em] text-brand-text/45">Concentration</dt>
                        <dd>{peptide.concentration}</dd>
                      </div>
                      <div className="grid gap-1">
                        <dt className="text-[11px] uppercase tracking-[0.18em] text-brand-text/45">Protocol</dt>
                        <dd>{peptide.protocol}</dd>
                      </div>
                      <div className="grid gap-1">
                        <dt className="text-[11px] uppercase tracking-[0.18em] text-brand-text/45">Per dose</dt>
                        <dd>{peptide.injectedPerDose}</dd>
                      </div>
                    </dl>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="what-to-know" className="border-black/8">
                  <AccordionTrigger className="py-4 text-base font-medium text-black hover:text-black/80">
                    What to know
                  </AccordionTrigger>
                  <AccordionContent className="pr-0 text-sm leading-6 text-brand-text/72">
                    {hasSideEffectDetails
                      ? `The current source notes possible side effects including ${peptide.sideEffects}. Final prescribing guidance and ongoing monitoring come from your provider.`
                      : `A standardized side-effect summary is not listed in the current source for ${peptide.title}. Your provider will review tolerability, precautions, and what to monitor during evaluation.`}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <div className="border-t border-black/6 px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]">
            <div className="mx-auto max-w-[1144px]">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display text-[1.8rem] leading-[1.02] tracking-[-0.04em] text-black md:text-[3.2rem] md:leading-[0.97]">
                    Why patients look to {peptide.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-text/68 md:text-base">
                    Structured around the outcomes and support themes patients most often ask about before choosing a provider-guided peptide protocol.
                  </p>
                </div>
                <Link
                  href="#faq"
                  className="inline-flex h-10 items-center rounded-full bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-black/90"
                >
                  Learn more
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {highlights.map((highlight) => (
                  <HighlightCard key={highlight.title} highlight={highlight} theme={theme} />
                ))}
              </div>

              <div className="mt-6 space-y-2 text-xs leading-5 text-brand-text/55">
                <p>
                  Educational content only. Results, fit, and continuation depend on provider evaluation, adherence, and individual response.
                </p>
                <p>
                  Prices shown reflect medication cost and supply window listed in the current content source. Membership requirements and prescription approval still apply.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:items-center">
            <div className={cn("relative min-h-[320px] overflow-hidden rounded-[24px]", theme.heroGradient)}>
              <div className={cn("absolute inset-0", theme.heroGlow)} />
              <div className="absolute left-7 top-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
                <FlaskConical className="h-3.5 w-3.5" />
                Provider guided
              </div>
              <div className="absolute inset-x-7 bottom-7 rounded-[20px] bg-white/18 p-5 text-white backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-white/80">Membership-backed care</p>
                <p className="mt-3 max-w-xs font-display text-[1.8rem] leading-[1.05] tracking-[-0.04em]">
                  Review, prescribe, fulfill, and support.
                </p>
                <p className="mt-3 max-w-sm text-sm leading-6 text-white/85">
                  Every product page now follows the same premium path from education to protocol review, checkout intent, and follow-up support.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-[1.8rem] leading-[1.02] tracking-[-0.04em] text-black md:text-[3.2rem] md:leading-[0.97]">
                How it works
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-text/68 md:text-base">
                The workflow stays consistent across every peptide page so patients understand exactly how evaluation, prescribing, and pharmacy fulfillment fit together.
              </p>

              <ol className="mt-7 grid gap-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ffc671] text-[11px] font-medium text-black">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-black">{step.title}</p>
                      <p className="mt-1 text-sm leading-6 text-brand-text/68">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <Button asChild className="mt-7 h-12 bg-black px-6 text-white hover:bg-black/90">
                <Link href="#support">
                  Membership support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="support" className={sectionShell("px-4 py-8 text-center sm:px-8 lg:px-10 lg:py-[60px]")}>
          <div className="mx-auto max-w-[680px]">
            <h2 className="font-display text-[2rem] leading-[0.98] tracking-[-0.05em] text-black md:text-[3.8rem] md:leading-[0.96]">
              Get complete support in one membership
            </h2>
            <p className="mt-4 text-sm leading-6 text-brand-text/68 md:text-base">
              Every product page now pairs medication education with the same support story, so the membership value is clear before a patient commits.
            </p>

            <div className="mx-auto mt-8 grid max-w-[420px] gap-3">
              {supportItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-full bg-[#f3eee7] px-5 py-4 text-left text-sm leading-6 text-brand-text/78"
                >
                  <span>{item}</span>
                  <Check className="ml-3 h-4 w-4 shrink-0 text-brand-navy" />
                </div>
              ))}
            </div>

            <Button asChild className="mt-7 h-12 bg-black px-6 text-white hover:bg-black/90">
              <Link href="#is-it-right-for-you">See the fit guide</Link>
            </Button>
          </div>
        </section>

        <section id="education" className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)]">
            <div>
              <h2 className="font-display text-[1.85rem] leading-[1.02] tracking-[-0.05em] text-black md:text-[3rem] md:leading-[0.97]">
                About the therapy
              </h2>
              <p className="mt-4 text-sm leading-6 text-brand-text/68 md:text-base">
                The educational MDX remains intact inside the new template so each product page keeps its unique clinical and patient-facing details.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#faf7f2] p-6 sm:p-8">
              <div className="mdx-content">{content}</div>
            </div>
          </div>
        </section>

        <section
          id="is-it-right-for-you"
          className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)] lg:items-start">
            <div>
              <h2 className="font-display text-[1.85rem] leading-[1.02] tracking-[-0.05em] text-black md:text-[3rem] md:leading-[0.97]">
                Is {peptide.title} the right fit?
              </h2>
              <p className="mt-4 text-sm leading-6 text-brand-text/68 md:text-base">
                Use this comparison block to understand where {peptide.title} sits relative to another nearby option in the catalog before provider review.
              </p>
              <Button asChild className="mt-6 h-12 bg-black px-6 text-white hover:bg-black/90">
                <Link href="#faq">Review common questions</Link>
              </Button>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-black/6">
              <div className="grid grid-cols-2">
                <div className={cn("border-b border-black/6 p-5 text-center", theme.compareSurface)}>
                  <p className="font-display text-xl text-black">{peptide.title}</p>
                </div>
                <div className="border-b border-black/6 bg-white p-5 text-center">
                  <p className="font-display text-xl text-black">
                    {comparisonProduct?.title ?? "Another option"}
                  </p>
                </div>

                <div className={cn("p-5", theme.compareSurface)}>
                  <p className="text-sm text-brand-text/66">Starts at</p>
                  <p className="mt-1 font-display text-[1.7rem] leading-none text-black">
                    ${peptide.priceUsd}
                  </p>
                  <p className="mt-1 text-sm text-brand-text/66">{formatWeeks(peptide.supplyWeeks)}</p>
                  <ul className="mt-5 grid gap-3 text-sm leading-6 text-brand-text/78">
                    {bestFor.map((point) => (
                      <li key={point} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-black" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-5">
                  <p className="text-sm text-brand-text/66">Starts at</p>
                  <p className="mt-1 font-display text-[1.7rem] leading-none text-black">
                    {comparisonProduct ? `$${comparisonProduct.priceUsd}` : "Varies"}
                  </p>
                  <p className="mt-1 text-sm text-brand-text/66">
                    {comparisonProduct ? formatWeeks(comparisonProduct.supplyWeeks) : "Based on product"}
                  </p>
                  <ul className="mt-5 grid gap-3 text-sm leading-6 text-brand-text/78">
                    {comparisonPoints.map((point) => (
                      <li key={point} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-brand-navy" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-black/6 px-5 py-4 text-xs leading-5 text-brand-text/58">
                Comparison context is educational. Product selection and prescribing decisions should still be finalized through provider review.
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={sectionShell("px-4 py-8 sm:px-8 lg:px-10 lg:py-[60px]")}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)]">
            <div>
              <h2 className="font-display text-[1.85rem] leading-[1.02] tracking-[-0.05em] text-black md:text-[3rem] md:leading-[0.97]">
                Frequently asked questions
              </h2>
              <Button asChild className="mt-5 h-12 bg-black px-6 text-white hover:bg-black/90">
                <Link href="/peptides">
                  Back to all peptides
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div>
              <Accordion type="single" collapsible>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question} className="border-black/8">
                    <AccordionTrigger className="py-5 text-base font-medium text-black hover:text-black/80">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pr-0 text-sm leading-6 text-brand-text/68">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {relatedProducts.length ? (
                <div className="mt-10 border-t border-black/6 pt-8">
                  <p className="text-xs uppercase tracking-[0.18em] text-brand-text/45">Explore next</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {relatedProducts.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/peptides/${product.slug}`}
                        className="rounded-[18px] border border-black/8 bg-[#faf7f2] p-4 transition-colors hover:bg-[#f3eee7]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-lg leading-tight text-black">{product.title}</p>
                            <p className="mt-2 text-sm leading-5 text-brand-text/65">{product.excerpt}</p>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-text/45" />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 text-xs text-brand-text/55">
                          <span className="inline-flex items-center gap-1">
                            <Package className="h-3.5 w-3.5" />
                            {formatWeeks(product.supplyWeeks)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="h-3.5 w-3.5" />
                            ${product.priceUsd}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="px-1 pt-2">
          <div className="mx-auto max-w-[1144px] rounded-[24px] border border-black/6 bg-white/70 px-5 py-4 backdrop-blur">
            <div className="flex flex-col gap-3 text-xs leading-5 text-brand-text/55 md:flex-row md:items-center md:justify-between">
              <p>
                Provider-guided peptide care with pricing, dosing context, membership support, and related product pathways all presented in one consistent product template.
              </p>
              <div className="flex flex-wrap gap-3 text-brand-text/65">
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Member support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="h-3.5 w-3.5" />
                  Provider review
                </span>
              </div>
            </div>
          </div>
        </section>
    </PremiumPageFrame>
  );
}

export { ProductTemplatePage as PilotProductPage };
