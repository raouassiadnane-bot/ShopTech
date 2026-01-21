"use client";

import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../../../store/productsSlice"; // ✅ Redux thunk
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: 0,
    price: 0,
    description: "",
  });

  // Avoid hydration errors
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    });
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct(form))
      .then(() => router.push("/products")) // redirect after adding
      .catch((err) => console.error(err));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add New Product</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="w-full p-2 border" />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="w-full p-2 border" />
        <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} className="w-full p-2 border" />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} className="w-full p-2 border" />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full p-2 border"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
      </form>
    </div>
  );
}
