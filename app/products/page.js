"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/productsSlice";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // hydration fix
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  if (!mounted) return null;
  if (status === "loading") return <p>Loading products...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products List</h1>

      {products.length === 0 && <p>No products available</p>}

      {products.length > 0 && (
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Quantity</th>
              <th className="p-2 border">Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="text-center">
                <td className="p-2 border">{p.id}</td>
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">{p.category}</td>
                <td className="p-2 border">{p.quantity}</td>
                <td className="p-2 border">{p.price} DH</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
