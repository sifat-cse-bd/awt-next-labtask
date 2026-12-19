"use client"

import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
export default function ProductPage() {
    return (
        <section className="space-y-6">
            <h1 className="text-2xl font-bold">Products</h1>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product} />
                ))
                }
            </div>
        </section>
    );
}