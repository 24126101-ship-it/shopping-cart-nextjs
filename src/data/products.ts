export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  { id: 1, name: "Áo thun NextJS", price: 250000, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Cốc cafe Developer", price: 150000, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Bàn phím cơ", price: 1200000, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Chuột Logitech", price: 500000, image: "https://via.placeholder.com/150" },
];