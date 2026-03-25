"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <Link href="/" className="text-xl font-bold">
        DevShop
      </Link>

      <Link href="/cart" className="relative">
        Giỏ hàng
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 w-5 h-5 rounded-full text-xs flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </Link>
    </header>
  );
}