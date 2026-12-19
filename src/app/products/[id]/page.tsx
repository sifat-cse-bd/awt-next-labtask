
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailPageProps = {
    params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
    const { id } = await params;
    const product = products.find((item) => item.id == id);

    if(!product) notFound();

    return (
        <section className="space-y-6">
            <Link href="/products" className="text-sm text-blue-700 underline">
                Back to products
            </Link>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-md mt-2">
                <h1 className="text-2xl font-bold">{product.name}</h1>
                <p><strong>ID:</strong> {product.id}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Description:</strong> {product.description ?? "No description"}</p>
                <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
                <p><strong>Stock:</strong> {product.stock}</p>
                <p><strong>Status:</strong> {product.isActive ? "Active" : "Inactive"}</p>
                <p><strong>Created At:</strong> {product.createdAt.toISOString()}</p>
                <p><strong>Updated At:</strong> {product.updatedAt.toISOString()}</p>
            </div>
        </section>
    );
}