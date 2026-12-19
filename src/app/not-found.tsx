import Link from "next/link";

export default function NotFound() {
  return (
    <section className="space-y-4 py-12">
      <h1 className="text-3xl font-bold">404 — Page Not Found</h1>
      <p className="text-slate-600">
        The page or product you requested could not be found.
      </p>
      <Link href="/products" className="text-blue-700 underline">
        Back to products
      </Link>
    </section>
  );
}