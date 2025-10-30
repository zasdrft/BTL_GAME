"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              ShopHub
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Products
            </Link>
            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-indigo-600 transition-colors"
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          <div className="flex md:hidden">
            <Link
              href="/cart"
              className="relative rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            >
              <span className="text-xl">🛒</span>
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="flex md:hidden border-t border-gray-200 py-2 space-x-4">
          <Link
            href="/"
            className="text-sm text-gray-700 hover:text-indigo-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm text-gray-700 hover:text-indigo-600 transition-colors"
          >
            Products
          </Link>
        </div>
      </nav>
    </header>
  );
}
