  "use client";

  import Link from "next/link";

  export default function Navbar() {
    return (
      <nav className="bg-white shadow-md p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">ShopTech</h1>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-blue-500">
              Dashboard
            </Link>
            <Link href="/products" className="text-gray-600 hover:text-blue-500">
              Products
            </Link>
            <Link href="/products/new" className="text-gray-600 hover:text-blue-500">
              Add Product
            </Link>
          </div>
        </div>
      </nav>
    );
  }
