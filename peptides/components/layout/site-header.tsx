import Link from "next/link";
import type { Route } from "next";
import { CartIndicator } from "@/components/layout/cart-indicator";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/peptides", label: "Peptides" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-40 border-b border-brand-navy/10 bg-white/90 backdrop-blur", className)}>
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg font-semibold text-brand-navy">
          VA Health <span className="text-brand-gold">&amp;</span> Wellness
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href as Route}
              className="text-sm font-medium text-brand-navy/85 transition-colors hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <CartIndicator />
      </div>
    </header>
  );
}
