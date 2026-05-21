import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-brand-cream flex flex-col items-center justify-center px-6">
      <h1 className="font-display text-6xl font-bold text-brand-navy mb-4">
        404
      </h1>
      <p className="font-body text-brand-muted mb-8">
        This page doesn&apos;t exist yet.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-pill bg-brand-navy text-white font-display font-semibold hover:bg-brand-navy/90 transition-colors"
      >
        Go home
      </Link>
    </main>
  );
}
