"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductProps = {
  product: Product;
  children?: ReactNode;
};

export default function ProductCard({ product, children }: ProductProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{product.name}</h2>

        <span
          className={`${styles.badge} ${
            product.isActive ? styles.active : styles.inactive
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className={styles.category}>{product.category}</p>

      <p className={styles.description}>
        {product.description ?? "No description"}
      </p>

      <div className={styles.meta}>
        <p className={styles.price}>{product.price} tk.</p>
        <p className={styles.stock}>Stock: {product.stock}</p>
      </div>

      <div>
        <Link href={`/products/${product.id}`}>
          View details
        </Link>

        {children}
      </div>
    </div>
  );
}
