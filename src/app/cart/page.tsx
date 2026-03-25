"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useMemo } from "react";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  if (cartItems.length === 0) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Giỏ hàng trống</h1>
        <Link href="/" className="text-blue-500 underline">
          Quay lại mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng của bạn</h1>

      {cartItems.map((item) => (
        <div key={item.id} className="flex justify-between border-b pb-4 mb-4">
          <div>
            <h2 className="font-semibold">{item.name}</h2>
            <p>{item.price.toLocaleString("vi-VN")} VNĐ</p>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
            <button onClick={() => removeFromCart(item.id)} className="text-red-500">
              Xoá
            </button>
          </div>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">
        Tổng tiền: {totalPrice.toLocaleString("vi-VN")} VNĐ
      </h2>
    </div>
  );
}