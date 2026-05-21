import Link from "next/link";
import {
  PremiumHeroBadge,
  PremiumPageFrame,
  premiumSectionShell as sectionShell,
} from "@/components/primitives/premium-page-shell";

export default function NotFound() {
  return (
    <PremiumPageFrame className="min-h-[70vh]">
      <section
        className={sectionShell(
          "flex min-h-[420px] items-center justify-center px-6 py-16 sm:px-10",
        )}
      >
        <div className="max-w-2xl text-center">
          <PremiumHeroBadge>404</PremiumHeroBadge>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[0.95] tracking-[-0.06em] text-black sm:text-[3.4rem] md:text-[4.5rem]">
            This page doesn&apos;t exist yet.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-brand-text/68">
            The route you tried to open is not available in the current preview.
            Head back to the homepage to continue exploring the new site
            experience.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-full bg-black px-6 font-display text-sm font-medium text-white transition-colors hover:bg-black/90"
            >
              Go home
            </Link>
          </div>
        </div>
      </section>
    </PremiumPageFrame>
  );
}
