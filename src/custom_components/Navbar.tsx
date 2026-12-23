"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-4">
        <Link href="/">
          <span className="font-bold">Product Inventory</span>
        </Link>
        <Suspense fallback={<NavigationLinks pathname={null} />}>
          <ActiveNavigationLinks />
        </Suspense>
      </nav>
    </header>
  );
}

function ActiveNavigationLinks() {
  const pathname = usePathname();
  return <NavigationLinks pathname={pathname} />;
}

function NavigationLinks({ pathname }: { pathname: string | null }) {
  return (
    <>
      {navItems.map((item) => {
        const isActive =
          pathname !== null &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-sm font-medium transition ${
              isActive
                ? "rounded-md bg-blue-600 px-3 py-1.5 text-white"
                : "rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-blue-700"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}