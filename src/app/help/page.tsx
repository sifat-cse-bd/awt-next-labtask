import Link from "next/link";

export default function HelpPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Help</h1>
      <p className="text-slate-600">
        Select Products to browse inventory. Choose View details on a product
        card to see all of its information.
      </p>
      <Link href="/products" className="text-blue-700 underline">
        Browse products
      </Link>
    </section>
  );
}
