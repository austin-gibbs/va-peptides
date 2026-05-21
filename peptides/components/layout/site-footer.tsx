import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-navy/10 bg-white">
      <div className="container-site flex flex-col gap-4 py-10 text-sm text-brand-muted md:flex-row md:items-center md:justify-between">
        <p>Word-of-mouth preview. Full launch in progress.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/peptides" className="hover:text-brand-navy">
            Catalog
          </Link>
          <Link href="/how-it-works" className="hover:text-brand-navy">
            How it works
          </Link>
          <Link href="/faq" className="hover:text-brand-navy">
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
