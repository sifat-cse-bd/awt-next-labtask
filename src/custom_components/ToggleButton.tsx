"use client";

import { useState } from "react";
import api, { errorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ToggleButton({
  product,
  onChange,
}: {
  product: Product;
  onChange: (p: Product) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  async function toggle() {
    setBusy(true);
    setErrors([]);
    try {
      await api.patch(`/products/${product.id}/toggle`);
      const res = await api.get<Product | { data: Product }>(
        `/products/${product.id}`
      );

      const updated = "data" in res.data ? res.data.data : res.data;
      onChange(updated);
    } catch (e) {
      setErrors(errorMessages(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        disabled={busy}
        className="rounded border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-900 hover:bg-slate-200 disabled:opacity-50"
      >
        {busy ? "Updating..." : "Toggle Active"}
      </button>

      {errors.length > 0 && (
        <div className="mt-1 space-y-0.5 text-xs text-red-600">
          {errors.map((msg, i) => (
            <p key={i}>{msg}</p>
          ))}
        </div>
      )}
    </div>
  );
}