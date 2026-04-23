"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2, SlidersHorizontal } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  images: string[];
}

interface Category {
  _id: string;
  name: string;
  slug: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Categories
        const catRes = await fetch("/api/v1/categories");
        const catData = await catRes.json();
        if (catData.success) setCategories(catData.data);

        // 2. Fetch Products
        const prodRes = await fetch("/api/v1/products");
        const prodData = await prodRes.json();
        if (prodData.success) setProducts(prodData.data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter logic
  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="w-full bg-white font-sans min-h-screen">
      {/* Page Header */}
      <div className="bg-neutral-50 py-16 border-b border-neutral-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl text-neutral-800 tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
            Our Collection
          </h1>
          <p className="text-neutral-500 font-mono text-xs mt-4 tracking-widest uppercase">
            Sourced with precision, designed for excellence.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-2 text-[11px] font-mono uppercase tracking-widest transition-all rounded-full border ${
                selectedCategory === "all" ? "bg-neutral-800 text-white border-neutral-800" : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-800"
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button 
                key={cat._id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-6 py-2 text-[11px] font-mono uppercase tracking-widest transition-all rounded-full border ${
                  selectedCategory === cat.slug ? "bg-neutral-800 text-white border-neutral-800" : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-800"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <SlidersHorizontal size={14} />
            Showing {filteredProducts.length} Results
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <Loader2 size={40} className="animate-spin text-neutral-200" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-32 text-neutral-400 font-mono text-sm">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <Link 
                key={product._id} 
                href={`/products/${product.category}/${product.slug}`} 
                className="group flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-5">
                  <img 
                    src={product.images[0] || "https://via.placeholder.com/600x800"} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                {/* Details */}
                <span className="text-[10px] font-mono text-amber-600 uppercase tracking-[0.2em] mb-2">
                  {product.category}
                </span>
                <h3 className="text-lg font-light text-neutral-800 tracking-wide group-hover:text-neutral-500 transition-colors">
                  {product.name}
                </h3>
                <div className="mt-4 w-0 group-hover:w-full h-[1px] bg-neutral-800 transition-all duration-500"></div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}