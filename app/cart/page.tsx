import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your TechBazaar cart, update quantities, and view totals.",
};

export default function CartPage() {
  return <CartView />;
}
