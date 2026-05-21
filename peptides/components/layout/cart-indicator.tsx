"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { cn } from "@/lib/utils";

export function CartIndicator({ className }: { className?: string }) {
  const { itemCount } = useCart();

  return (
    <Link
      href="#"
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-brand-navy/20 px-4 py-2 text-sm font-medium text-brand-navy",
        className,
      )}
      onClick={(event) => {
        event.preventDefault();
      }}
    >
      <ShoppingCart className="h-4 w-4" />
      Cart
      <span className="rounded-full bg-brand-gold px-2 py-0.5 text-xs text-brand-navy">
        {itemCount}
      </span>
    </Link>
  );
}
