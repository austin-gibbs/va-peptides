import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#f7f2ec] px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1185px] flex-col gap-5 rounded-[30px] border border-black/6 bg-white/82 px-6 py-8 text-sm text-brand-text/68 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.32)] backdrop-blur md:flex-row md:items-center md:justify-between md:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-text/42">
            Premium peptide care
          </p>
          <p className="mt-3 text-sm leading-6">
            Word-of-mouth preview. Full launch in progress.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/peptides"
            className="rounded-full border border-black/8 bg-[#faf7f2] px-4 py-2.5 text-black transition-colors hover:bg-[#f3eee7]"
          >
            Catalog
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-full border border-black/8 bg-[#faf7f2] px-4 py-2.5 text-black transition-colors hover:bg-[#f3eee7]"
          >
            How it works
          </Link>
          <Link
            href="/faq"
            className="rounded-full border border-black/8 bg-[#faf7f2] px-4 py-2.5 text-black transition-colors hover:bg-[#f3eee7]"
          >
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
