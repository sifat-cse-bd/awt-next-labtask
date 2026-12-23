"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api, { errorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ToggleButton from "@/custom_components/ToggleButton";
import PriceStockForm from "@/custom_components/PriceStockForm";

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetailContent />
    </Suspense>
  );
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;

    api
      .get<Product | { data: Product }>(`/products/${id}`)
      .then((response) => {
        if (!active) return;
        const data = "data" in response.data ? response.data.data : response.data;
        setProduct(data);
        setError("");
      })
      .catch((err: unknown) => {
        if (!active) return;
        setProduct(null);
        setError(errorMessages(err).join(", "));
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id, version]);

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

  if (!product || String(product.id) !== id) {
    return (
      <div className="space-y-4">
        <Link href="/products" className="text-sm text-blue-700 underline">
          Back to products
        </Link>
        <p>Product not found</p>
      </div>
    );
  }


  const details = [
  { label: "Name", value: product.name },
  { label: "Description", value: product.description ?? "No description" },
  { label: "Price", value: `$${product.price}` },
  { label: "Stock", value: product.stock },
  { label: "Category", value: product.category },
  { label: "Status", value: product.isActive ? "Active" : "Inactive" },
  { label: "Created", value: new Date(product.createdAt).toLocaleString() },
  { label: "Updated", value: new Date(product.updatedAt).toLocaleString() },
];

  return (
    <section className="space-y-6">
      <Link href="/products" className="text-sm text-blue-700 underline">
        Back to products
      </Link>

      <h1 className="text-2xl font-bold">{product.name}</h1>
      <dl className="mb-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 ">
        {(details).map((item) => (
          <div key={item.label} className="contents">
            <dt className="font-medium">{item.label}</dt>
            <dd className="break-words">{String(item.value)}</dd>
          </div>
        ))}
      </dl>

      <div className = "flex gap-2">
        <Link href={`/products/${id}/edit`}>Edit</Link>
        <ToggleButton product = {product} onChange={setProduct}/>
      </div>

      <PriceStockForm
        key={`${product.id}-${product.updatedAt}`}
        product={product}
        onUpdated={() => setVersion((current) => current + 1)}
      />


    </section>
  );
}
