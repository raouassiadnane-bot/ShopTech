"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";
import { fetchSales } from "../store/salesSlice";

export default function Home() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.items);

  // ✅ AI state (TOP LEVEL)
  const [aiReport, setAiReport] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchSales());
  }, [dispatch]);

  // ✅ AI STOCK ANALYSIS FUNCTION
  const analyzeStockWithAI = async () => {
    setLoadingAI(true);
    const res = await fetch("/api/ai/stock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ products }),
    });

    const data = await res.json();
    setAiReport(data.analysis);
    setLoadingAI(false);
  };

  const totalProducts = products.length;

  const totalQuantity = products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const totalStockValue = products.reduce(
    (sum, product) => sum + product.quantity * product.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total products</p>
          <p className="text-2xl font-semibold">{totalProducts}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total quantity in stock</p>
          <p className="text-2xl font-semibold">{totalQuantity}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total stock value</p>
          <p className="text-2xl font-semibold">{totalStockValue} DH</p>
        </div>
      </div>

      {/* AI BUTTON */}
      <button
        onClick={analyzeStockWithAI}
        className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-xl shadow"
      >
        {loadingAI ? "Analyzing..." : "Analyze Stock with AI"}
      </button>

      {/* AI RESULT */}
      {aiReport && (
        <div className="mt-6 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">AI Stock Analysis</h2>
          <pre className="whitespace-pre-wrap text-gray-700">
            {aiReport}
          </pre>
        </div>
      )}
    </div>
  );
}
