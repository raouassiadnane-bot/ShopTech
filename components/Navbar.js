'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex space-x-6">
      {/* Link to Home */}
      <Link href="/" className="hover:text-yellow-300">🏠 Home</Link>

      {/* Link to Products */}
      <Link href="/products" className="hover:text-yellow-300">📦 Products</Link>

      {/* Link to Add Product */}
      <Link href="/Add-Product" className="hover:text-yellow-300">➕ Add Product</Link>
    </nav>
  );
}
