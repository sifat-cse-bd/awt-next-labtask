"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import api from "@/lib/api";
import ProductForm, { type ProductFormPayload } from "@/custom_components/ProductForm";

type NestErrorResponse = {
  message?: string | string[];
  error?: string;
  statusCode?: number;
};

function formatBackendError(err: unknown): string[] {
  if (axios.isAxiosError<NestErrorResponse>(err)) {
    const msg = err.response?.data?.message;
    if (Array.isArray(msg)) {
      return msg.map(String);
    }
    if (typeof msg === "string" && msg.trim()) {
      return [msg];
    }
    if (err.message) {
      return [err.message];
    }
  }
  return ["Failed to create product."];
}

export default function NewProductPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleCreate = async (payload: ProductFormPayload) => {
    try {
      setSubmitting(true);
      setErrors([]);

      await api.post("/products", payload);

      router.push("/products");
      router.refresh();
    } catch (err) {
      console.error(err);
      setErrors(formatBackendError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Add Product</h1>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          <ul className="list-disc space-y-1 pl-5">
            {errors.map((msg, idx) => (
              <li key={`${idx}-${msg}`}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      <ProductForm
        submitLabel="Create Product"
        submitting={submitting}
        onSubmit={handleCreate}
      />
    </section>
  );
}