"use client";

import * as React from "react";
import { toast } from "sonner";
import type { CartAction, CartItemInput } from "@/lib/cart/types";

type CartContextValue = {
  itemCount: number;
  dispatch: (action: CartAction) => void;
  addToCart: (item: CartItemInput) => void;
};

const CartContext = React.createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itemCount, setItemCount] = React.useState(0);

  const dispatch = React.useCallback((action: CartAction) => {
    if (action.type === "cart/add-item") {
      setItemCount((current) => current + (action.payload.quantity ?? 1));
      toast("Coming soon.", {
        description: "Cart + checkout arrive in M3.",
      });
    }
  }, []);

  const addToCart = React.useCallback(
    (item: CartItemInput) => {
      dispatch({ type: "cart/add-item", payload: item });
    },
    [dispatch],
  );

  return (
    <CartContext.Provider value={{ itemCount, dispatch, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
