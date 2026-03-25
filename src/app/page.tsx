"use client";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Danh sách Sản phẩm</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded-lg shadow">
            <img src={product.image} className="w-full h-40 object-cover mb-4" />
            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-red-500 font-bold">
              {product.price.toLocaleString("vi-VN")} VNĐ
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full bg-blue-600 text-white py-2 rounded mt-2"
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}