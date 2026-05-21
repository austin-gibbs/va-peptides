import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | VA Health & Wellness Peptides",
    default: "VA Health & Wellness Peptides",
  },
  description:
    "Premium peptide therapy programs — personalized protocols, expert guidance, and monthly membership benefits.",
  robots: {
    // noindex until soft launch (M5 will remove this)
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#02225a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Fonts — Outfit (display) + Inter (body) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <Toaster position="top-right" />
        </CartProvider>
      </body>
    </html>
  );
}
