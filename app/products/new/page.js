"use client";

import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../../../store/productsSlice"; // you will create this thunk

export default function AddProductPage() {
  const dispatch = useDispatch();
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: 0,
    price: 0,
    description: "",
  });

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct(form)); // make sure you create this thunk in productsSlice
    alert("Product added! (redux store updated)");
    setForm({ name: "", category: "", quantity: 0, price: 0, description: "" });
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
