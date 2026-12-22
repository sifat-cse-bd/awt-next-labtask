
"use client";

import { useCallback, useEffect, useState } from "react";
import api from "@/lib/api";
import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";
import Link from "next/link";

export interface ProductsResponse {
  message: string;
  count: number;
  data: Product[];
}

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

  // Fetch All Products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<ProductsResponse>("/products");
      setProducts(response.data?.data);
      
    } catch (err) {
      console.error(err);
      setError("Failed to load data!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Search Products
  const searchProduct = async (term: string) => {
    const cleanKeyword = term.trim();

    if (!cleanKeyword) {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get<ProductsResponse>("/products/search", {
        params: {
          keyword: cleanKeyword,
        },
      });

      setProducts(
        Array.isArray(response.data?.data) ? response.data.data : []
      );
    } catch (err) {
      console.error(err);
      setError("Failed to search products!");
    } finally {
      setLoading(false);
    }
  };

  // Handle Search Form
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    searchProduct(keyword);
  };

  // Get Unique Categories
  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Products</h1>

      {/* Category Links */}
      <div className="w-276 space-y-1 flex  flex-row">

        <div className="flex flex-3 flex-row flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className=" h-4 text-sm transition-duration-ease-in-out hover:border-b border-b-slate-800 pb-4"
            >
              {category}
            </Link>
          ))}
        </div>
        <Link href="products/new" className="p-1.5 text-sm text-white rounded-sm bg-green-700">Add Product</Link>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="flex w-full max-w-260 items-center gap-1.5 rounded-md border-2 border-slate-300 p-1 text-sm transition-colors duration-150 ease-in-out hover:border-slate-400 focus-within:border-slate-500"
      >
        <label htmlFor="product-search" className="sr-only">
          Search Product
        </label>

        <input
          id="product-search"
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search product..."
          className="min-w-0 flex-1 bg-transparent px-1.5 py-0.5 text-slate-900 outline-none placeholder:text-slate-400"
        />

        <button
          type="submit"
          className="shrink-0 rounded-sm bg-slate-800 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-slate-700"
        >
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}

      {!loading && error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No Products yet!</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
