"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";

export default function Home() {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // hydration fix
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  if (!mounted) return null;
  if (status === "loading") return <p>Loading products...</p>;

  const totalProducts = products.length;
  const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Total products: {totalProducts}</p>
      <p>Total quantity in stock: {totalQuantity}</p>
      <p>Total stock value: {totalValue} DH</p>
    </div>
  );
}
