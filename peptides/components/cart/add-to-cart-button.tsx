"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import type { CartItemInput } from "@/lib/cart/types";

type AddToCartButtonProps = {
  item: CartItemInput;
  className?: string;
};

export function AddToCartButton({ item, className }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <Button
      type="button"
      variant="gold"
      className={className}
      onClick={() => addToCart(item)}
    >
      <ShoppingCart className="h-4 w-4" />
      Add to cart
    </Button>
  );
}
