"use client";

import { Button } from "@/components/Button";
import { useCart } from "@/store/cart-context";
import type { Product } from "@/types/product";

export function AddToCartButton({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { addItem } = useCart();

  return (
    <Button
      onClick={() => addItem(product)}
      className={compact ? "min-h-10 flex-1 px-4 py-2" : ""}
    >
      Add to cart
    </Button>
  );
}
