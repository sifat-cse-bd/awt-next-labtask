"use client";

import { FormEvent, useState } from "react";
import api, { errorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

type PriceStockFormProps = {
  product: Product;
  onUpdated: () => void;
};

export default function PriceStockForm({
  product,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors([]);

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (
      price.trim() === "" ||
      stock.trim() === "" ||
      !Number.isFinite(parsedPrice) ||
      !Number.isFinite(parsedStock)
    ) {
      setErrors(["Enter a valid price and stock."]);
      return;
    }

    try {
      setSubmitting(true);
      await api.patch(`/products/${product.id}`, {
        price: parsedPrice,
        stock: parsedStock,
      });
      onUpdated();
    } catch (error) {
      setErrors(errorMessages(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-3">
      <h2 className="text-lg font-semibold">Update price and stock</h2>

      <div>
        <label htmlFor="product-price" className="mb-1 block text-sm font-medium">
          Price
        </label>
        <input
          id="product-price"
          type="number"
          step="any"
          required
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="product-stock" className="mb-1 block text-sm font-medium">
          Stock
        </label>
        <input
          id="product-stock"
          type="number"
          step="1"
          required
          value={stock}
          onChange={(event) => setStock(event.target.value)}
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          <ul className="list-disc space-y-1 pl-5">
            {errors.map((message, index) => (
              <li key={`${index}-${message}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
      >
        {submitting ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
