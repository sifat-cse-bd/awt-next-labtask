import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Product Inventory Dashboard</h1>
        <p className="mt-1 text-slate-600">
          Track catalog availability, stock counts, and product details at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-shadow hover:shadow-lg">
          <p className="text-sm font-medium text-slate-600">Total Products</p>
          <p className="mt-2 text-3xl font-semibold text-blue-700">{totalProducts}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-shadow hover:shadow-lg">
          <p className="text-sm font-medium text-slate-600">Active Products</p>
          <p className="mt-2 text-3xl font-semibold text-blue-700">{activeProducts}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-shadow hover:shadow-lg">
          <p className="text-sm font-medium text-slate-600">Total Stock</p>
          <p className="mt-2 text-3xl font-semibold text-blue-700">{totalStock}</p>
        </div>
      </div>

      <section id="help" className="space-y-2 border-t border-slate-200 pt-6">
        <h2 className="text-xl font-semibold">Need help?</h2>
        <p className="text-slate-600">
          Browse products to check inventory, or open a product to see its full
          details.
        </p>
      </section>
    </section>
  );
}