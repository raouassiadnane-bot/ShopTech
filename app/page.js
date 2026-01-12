'use client';

export default function HomePage() {
  return (
    <main className="p-6">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-6">ShopTech Dashboard</h1>

      {/* Stats section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Stock total</h2>
          <p className="text-xl font-semibold">120</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Valeur du stock</h2>
          <p className="text-xl font-semibold">€25,000</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Produits vendus</h2>
          <p className="text-xl font-semibold">45</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-sm text-gray-500">Valeur des ventes</h2>
          <p className="text-xl font-semibold">€12,500</p>
        </div>
      </div>

      {/* Placeholder for chart */}
      <div className="bg-white shadow rounded p-6 mb-8">
        <h2 className="text-lg font-bold mb-4">Graphique des ventes</h2>
        <p className="text-gray-500">[Chart will go here]</p>
      </div>

      {/* Placeholder for sales table */}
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
            <tr>
              <td className="border p-2">Laptop X</td>
              <td className="border p-2">Électronique</td>
              <td className="border p-2">2</td>
              <td className="border p-2">€1200</td>
              <td className="border p-2">2026-01-10</td>
            </tr>
            <tr>
              <td className="border p-2">Chaise</td>
              <td className="border p-2">Mobilier</td>
              <td className="border p-2">5</td>
              <td className="border p-2">€80</td>
              <td className="border p-2">2026-01-09</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
