"use client";

import type { ProductsResponse } from "./products/page";
import { useEffect, useState } from "react";
import api from "@/lib/api";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function HomePage() {
  const [products, setProducts] = useState<ProductsResponse>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const [response] = await Promise.all([
        api.get<ProductsResponse>("/products"),
        wait(500),
      ]);
      setProducts(response.data);
    } catch (error) {
      await wait(500);
      setError("Could not load inventory summary right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const stats = [
    {
      label: "Total Products",
      value: products?.count ?? 0,
    },
    {
      label: "Active Products",
      value: products?.data?.filter((item) => item.isActive).length ?? 0,
    },
    {
      label: "Total Stock",
      value:
        products?.data?.reduce(
          (sum, item) => sum + Number(item.stock ?? 0),
          0
        ) ?? 0,
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Product Inventory Dashboard</h1>
        <p className="mt-1 text-slate-600">
          Track catalog availability, stock counts, and product details at a glance.
        </p>
      </div>

      {error && !loading ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800"
        >
          <div>
            <p className="font-semibold">Failed to load dashboard</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
          <button
            type="button"
            onClick={fetchProducts}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-shadow hover:shadow-lg"
            >
              <p className="text-sm font-medium text-slate-600">{stat.label}</p>
              {loading ? (
                <div
                  aria-hidden="true"
                  className="mt-2 h-9 w-16 animate-pulse rounded bg-slate-200"
                />
              ) : (
                <p className="mt-2 text-3xl font-semibold text-blue-700">
                  {stat.value}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <section id="help" className="space-y-2 border-t border-slate-200 pt-6">
        <h2 className="text-xl font-semibold">Need help?</h2>
        <p className="text-slate-600">
          Browse products to check inventory, or open a product to see its full
          details.
        </p>
      </section>
    </section>
  );
}
