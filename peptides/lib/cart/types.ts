export type CartItemInput = {
  slug: string;
  title: string;
  priceUsd: number;
  supplyWeeks: number;
  quantity?: number;
};

export type CartAction = { type: "cart/add-item"; payload: CartItemInput };
