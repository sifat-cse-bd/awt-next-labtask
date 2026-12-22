"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";

interface ProductsResponse {
  message: string;
  count: number;
  data: Product[];
}

export default function CategoryPage() {
  const params = useParams();
  const category = params.category as string;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get<ProductsResponse>(
          `/products/category/${encodeURIComponent(category)}`
        );

        setProducts(
          Array.isArray(response.data?.data)
            ? response.data.data
            : []
        );
      } catch (err) {
        console.error(err);
        setError("Failed to load category products!");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [category]);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">
        Category: {category}
      </h1>

      {loading && <p>Loading...</p>}

      {!loading && error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No products found in this category!</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}
