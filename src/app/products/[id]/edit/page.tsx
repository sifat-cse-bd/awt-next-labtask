"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ProductForm, {
  type ProductFormPayload,
  type ProductFormValues,
} from "@/custom_components/ProductForm";
import api, { errorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

type ProductResponse = Product | { data: Product };

function unwrapProduct(response: ProductResponse): Product {
  return "data" in response ? response.data : response;
}

function ErrorMessages({ messages }: { messages: string[] }) {
  return (
    <div
      role="alert"
      className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700"
    >
      <ul className="list-disc space-y-1 pl-5">
        {messages.map((message, index) => (
          <li key={`${index}-${message}`}>{message}</li>
        ))}
      </ul>
    </div>
  );
}

export default function EditProductPage() {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <EditProductForm />
    </Suspense>
  );
}

function EditProductForm() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    api
      .get<ProductResponse>(`/products/${id}`)
      .then((response) => {
        if (isCurrent) {
          setProduct(unwrapProduct(response.data));
        }
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setErrors(errorMessages(error));
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [id]);

  const handleUpdate = async (data: ProductFormPayload) => {
    try {
      setSubmitting(true);
      setErrors([]);
      await api.put(`/products/${id}`, data);
      router.push(`/products/${id}`);
    } catch (error) {
      setErrors(errorMessages(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (!product) {
    return (
      <section className="space-y-4">
        <Link href="/products" className="text-sm text-blue-700 underline">
          Back to products
        </Link>
        {errors.length > 0 ? (
          <ErrorMessages messages={errors} />
        ) : (
          <p>Loading...</p>
        )}
      </section>
    );
  }

  const initialValues: Partial<ProductFormValues> = {
    name: product.name,
    description: product.description ?? "",
    price: String(product.price),
    stock: String(product.stock),
    category: product.category,
    isActive: product.isActive,
  };

  return (
    <section className="space-y-6">
      <Link
        href={`/products/${id}`}
        className="text-sm text-blue-700 underline"
      >
        Back to product
      </Link>

      <h1 className="text-2xl font-bold">Edit Product</h1>

      {errors.length > 0 && <ErrorMessages messages={errors} />}

      <ProductForm
        initialValues={initialValues}
        submitLabel="Update Product"
        submitting={submitting}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
