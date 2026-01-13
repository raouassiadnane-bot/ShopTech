'use client';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../../Store/productsSlice';
import Navbar from '../../components/Navbar';


export default function AddProductPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', category: '', price: '', quantity: '', description: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct({
      name: form.name,
      category: form.category,
      price: Number(form.price),
      quantity: Number(form.quantity),
      description: form.description,
    }));
    alert('✅ Product added successfully!');
    setForm({ name: '', category: '', price: '', quantity: '', description: '' });
  };

  return (
    <div className="p-6">
      <Navbar />
      <h1 className="text-2xl font-bold mb-4">Ajouter un produit</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Nom" className="border p-2 w-full" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Catégorie" className="border p-2 w-full" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Prix" className="border p-2 w-full" />
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantité" className="border p-2 w-full" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 w-full" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Ajouter</button>
      </form>
    </div>
  );
}
