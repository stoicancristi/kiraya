'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-gradient-to-r from-green-800 to-green-900 text-white shadow-lg">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold">🎨 Painting Shop</span>
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className={`${isActive('/') ? 'border-b-2 border-green-300' : ''} pb-1 hover:text-green-300 transition`}>
            Home
          </Link>
          <Link href="/shop" className={`${isActive('/shop') ? 'border-b-2 border-green-300' : ''} pb-1 hover:text-green-300 transition`}>
            Shop
          </Link>
          <Link href="/cart" className={`${isActive('/cart') ? 'border-b-2 border-green-300' : ''} pb-1 hover:text-green-300 transition`}>
            🛒 Cart
          </Link>
          <Link href="/admin" className={`${isActive('/admin') ? 'border-b-2 border-green-300' : ''} pb-1 hover:text-green-300 transition`}>
            Admin
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-green-800 px-4 py-4 space-y-3">
          <Link href="/" className="block hover:text-green-300">
            Home
          </Link>
          <Link href="/shop" className="block hover:text-green-300">
            Shop
          </Link>
          <Link href="/cart" className="block hover:text-green-300">
            🛒 Cart
          </Link>
          <Link href="/admin" className="block hover:text-green-300">
            Admin
          </Link>
        </div>
      )}
    </header>
  );
}
