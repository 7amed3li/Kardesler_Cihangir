"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

// The order drawer chunk (the largest on the site) downloads only once
// the cart actually has items or the drawer is opened.
const OrderFlow = dynamic(() => import("./OrderFlow"), { ssr: false });

export default function OrderFlowWrapper() {
  const pathname = usePathname();
  const { cartCount, isCartOpen } = useAppContext();

  const isMenuOrDish = pathname?.endsWith("/menu") || pathname?.includes("/menu/") || pathname?.includes("/dish/");
  if (!isMenuOrDish || pathname?.startsWith("/admin")) return null;
  if (cartCount === 0 && !isCartOpen) return null;
  return <OrderFlow />;
}
