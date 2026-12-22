"use client";

import { FormEvent, useEffect, useState } from "react";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

export type ProductFormPayload = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues?: Partial<ProductFormValues>;
  submitLabel?: string;
  submitting?: boolean;
  onSubmit: (payload: ProductFormPayload) => Promise<void> | void;
};

const DEFAULT_VALUES: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function ProductForm({
  initialValues,
  submitLabel = "Save Product",
  submitting = false,
  onSubmit,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setValues({
      ...DEFAULT_VALUES,
      ...initialValues,
    });
  }, [initialValues]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = values.name.trim();
    const trimmedCategory = values.category.trim();
    const parsedPrice = Number(values.price);

    if (!trimmedName) {
      setFormError("Product name is required.");
      return;
    }

    if (!trimmedCategory) {
      setFormError("Category is required.");
      return;
    }

    if (values.price.trim() === "" || Number.isNaN(parsedPrice)) {
      setFormError("Price must be a valid number.");
      return;
    }

    const payload: ProductFormPayload = {
      name: trimmedName,
      price: parsedPrice,
      category: trimmedCategory,
      isActive: values.isActive,
    };

    const trimmedDescription = values.description.trim();
    if (trimmedDescription !== "") {
      payload.description = trimmedDescription;
    }

    const trimmedStock = values.stock.trim();
    if (trimmedStock !== "") {
      const parsedStock = Number(trimmedStock);
      if (Number.isNaN(parsedStock)) {
        setFormError("Stock must be a valid number.");
        return;
      }
      payload.stock = parsedStock;
    }

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      {formError && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div>
        <label htmlFor="product-name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={values.name}
          onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="e.g. iPhone 20 pro max"
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <div>
        <label
          htmlFor="product-description"
          className="mb-1 block text-sm font-medium"
        >
          Description (optional)
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={values.description}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Optional product description..."
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="product-price"
            className="mb-1 block text-sm font-medium"
          >
            Price
          </label>
          <input
            id="product-price"
            type="number"
            step="any"
            value={values.price}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, price: e.target.value }))
            }
            placeholder="e.g. 1299.99"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label
            htmlFor="product-stock"
            className="mb-1 block text-sm font-medium"
          >
            Stock (optional)
          </label>
          <input
            id="product-stock"
            type="number"
            step="1"
            value={values.stock}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, stock: e.target.value }))
            }
            placeholder="e.g. 100"
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="product-category"
          className="mb-1 block text-sm font-medium"
        >
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={values.category}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, category: e.target.value }))
          }
          placeholder="e.g. Electronics"
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="product-is-active"
          type="checkbox"
          checked={values.isActive}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, isActive: e.target.checked }))
          }
          className="h-4 w-4 rounded border-slate-300"
        />
        <label htmlFor="product-is-active" className="text-sm font-medium">
          Active
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}