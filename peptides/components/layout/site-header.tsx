"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { CartIndicator } from "@/components/layout/cart-indicator";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/peptides", label: "Peptides" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  if (href === "/peptides") {
    return (
      pathname === "/peptides" ||
      pathname.startsWith("/peptides/") ||
      pathname.startsWith("/categories/") ||
      pathname.startsWith("/stacks/")
    );
  }

  return pathname === href;
}

export function SiteHeader({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <header className={cn("sticky top-0 z-40 px-3 pt-3 sm:px-4", className)}>
      <div className="mx-auto max-w-[1217px]">
        <div className="flex min-h-16 items-center justify-between gap-4 rounded-full border border-black/6 bg-white/82 px-4 py-2.5 shadow-[0_18px_45px_-34px_rgba(15,23,42,0.35)] backdrop-blur sm:px-5">
          <Link
            href="/"
            className="font-display text-base font-semibold tracking-[-0.03em] text-black sm:text-lg"
          >
            VA Health <span className="text-brand-gold">&amp;</span> Wellness
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href as Route}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActivePath(pathname, link.href)
                    ? "bg-black text-white shadow-[0_12px_28px_-22px_rgba(15,23,42,0.5)]"
                    : "text-black/72 hover:bg-black/[0.03] hover:text-black",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <CartIndicator className="border-black/10 bg-white/72 text-black shadow-[0_10px_24px_-20px_rgba(15,23,42,0.45)]" />
            <details className="relative md:hidden">
              <summary
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-black/10 bg-white/72 text-black shadow-[0_10px_24px_-20px_rgba(15,23,42,0.45)] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream [&::-webkit-details-marker]:hidden"
              >
                <span className="sr-only">Open navigation menu</span>
                <Menu className="h-5 w-5" />
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(320px,calc(100vw-1.5rem))] overflow-hidden rounded-[28px] border border-black/8 bg-[linear-gradient(180deg,#fffdfa_0%,#f6efe6_100%)] shadow-[0_30px_80px_-40px_rgba(15,23,42,0.4)]">
                <div className="border-b border-black/6 px-6 pb-5 pt-6">
                  <p className="font-display text-[1.7rem] leading-[1.02] tracking-[-0.04em] text-black">
                    VA Health <span className="text-brand-gold">&amp;</span>{" "}
                    Wellness
                  </p>
                </div>
                <div className="px-4 py-4">
                  <nav className="grid gap-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href as Route}
                        className={cn(
                          "rounded-[20px] border px-4 py-4 text-base font-medium transition-colors",
                          isActivePath(pathname, link.href)
                            ? "border-black bg-black text-white"
                            : "border-black/8 bg-white/72 text-black/78 hover:bg-white",
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-8 rounded-[24px] border border-black/8 bg-white/78 p-5 shadow-[0_18px_45px_-36px_rgba(15,23,42,0.3)]">
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
                      Premium peptide care
                    </p>
                    <p className="mt-3 text-sm leading-6 text-brand-text/72">
                      Move between the homepage, catalog, education pages, and
                      FAQs without dropping out of the new premium experience.
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
