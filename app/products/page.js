'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar'; // ✅ Navbar import

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        // ✅ Fetch products from MockAPI
        const res = await axios.get('https://6965fdf6f6de16bde44bc131.mockapi.io/shoptech/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    }
    loadProducts();
  }, []);

  return (
    <div className="p-6">
      {/* ✅ Navbar at the top */}
      <Navbar />

      <h1 className="text-2xl font-bold mb-4">Liste des produits</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id} className="border p-2 mb-2 rounded">
            <p><strong>Nom:</strong> {p.name}</p>
            <p><strong>Catégorie:</strong> {p.category}</p>
            <p><strong>Prix:</strong> €{p.price}</p>
            <p><strong>Quantité:</strong> {p.quantity}</p>
            <p><strong>Description:</strong> {p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
