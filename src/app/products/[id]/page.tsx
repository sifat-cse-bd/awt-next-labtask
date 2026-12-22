"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import type { Product } from "@/types/product";

function formatDate(value?: string) {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let active = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${id}`);
        const data = response.data?.data ?? response.data;

        if (active) {
          setProduct(data ?? null);
        }
      } catch (err: unknown) {
        if (!active) return;
        setProduct(null);

        const axiosErr = err as {
          response?: { status?: number; data?: { message?: string } };
        };

        if (axiosErr.response?.status === 404) {
          setError(axiosErr.response.data?.message || "Product not found");
        } else {
          setError("Failed to load product.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Link href="/products" className="text-sm text-blue-700 underline">
          Back to products
        </Link>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-4">
        <Link href="/products" className="text-sm text-blue-700 underline">
          Back to products
        </Link>
        <p>Product not found</p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <Link href="/products" className="text-sm text-blue-700 underline">
        Back to products
      </Link>

      <div className="mt-2 space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-md">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p><strong>ID:</strong> {product.id}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Description:</strong> {product.description ?? "No description"}</p>
        <p><strong>Price:</strong> ${Number(product.price).toFixed(2)}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}</p>
        <p><strong>Created At:</strong> {formatDate(product.createdAt.toString())}</p>
        <p><strong>Updated At:</strong> {formatDate(product.updatedAt.toString())}</p>
      </div>
    </section>
  );
}
