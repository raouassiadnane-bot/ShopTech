'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar'; // ✅ Navbar import

export default function HomePage() {
  const [stats, setStats] = useState({
    totalStock: 0,
    stockValue: 0,
    productsSold: 0,
    salesValue: 0,
  });
  const [sales, setSales] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        // ✅ Fetch products
        const productsRes = await axios.get('https://6965fdf6f6de16bde44bc131.mockapi.io/shoptech/products');
        const products = productsRes.data;

        // ✅ Fetch sales
        const salesRes = await axios.get('https://6965fdf6f6de16bde44bc131.mockapi.io/shoptech/sales');
        const salesData = salesRes.data;

        // ✅ Calculate stats
        const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
        const stockValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
        const productsSold = salesData.reduce((sum, s) => sum + s.quantity, 0);
        const salesValue = salesData.reduce((sum, s) => sum + s.unitPrice * s.quantity, 0);

        setStats({ totalStock, stockValue, productsSold, salesValue });
        setSales(salesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }

    fetchData();
  }, []);

  return (
    <main className="p-6">
      {/* ✅ Navbar at the top */}
      <Navbar />

      <h1 className="text-2xl font-bold mb-6">ShopTech Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Stock total</h2>
          <p className="text-xl font-semibold">{stats.totalStock}</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Valeur du stock</h2>
          <p className="text-xl font-semibold">€{stats.stockValue}</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Produits vendus</h2>
          <p className="text-xl font-semibold">{stats.productsSold}</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Valeur des ventes</h2>
          <p className="text-xl font-semibold">€{stats.salesValue}</p>
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white shadow rounded p-6">
        <h2 className="text-lg font-bold mb-4">Dernières ventes</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Produit</th>
              <th className="border p-2 text-left">Catégorie</th>
              <th className="border p-2 text-left">Quantité</th>
              <th className="border p-2 text-left">Prix unitaire</th>
              <th className="border p-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr key={s.id}>
                <td className="border p-2">{s.productName}</td>
                <td className="border p-2">{s.category}</td>
                <td className="border p-2">{s.quantity}</td>
                <td className="border p-2">€{s.unitPrice}</td>
                <td className="border p-2">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
