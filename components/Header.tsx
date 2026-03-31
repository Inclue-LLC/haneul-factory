"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-green-700 tracking-tight">
              ハヌルファクトリー
            </span>
            <span className="hidden sm:inline text-xs text-gray-400 font-normal">
              Haneul Factory
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/#products" className="hover:text-green-700 transition-colors">
              製品一覧
            </Link>
            <Link href="/#flow" className="hover:text-green-700 transition-colors">
              製造の流れ
            </Link>
            <Link href="/#faq" className="hover:text-green-700 transition-colors">
              よくある質問
            </Link>
            <Link href="/#records" className="hover:text-green-700 transition-colors">
              製造実績
            </Link>
            <a
              href="https://form.run/@inclue-contact"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition-colors"
            >
              お問い合わせ
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-green-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニューを開く"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3 text-sm font-medium text-gray-700">
            <Link href="/#products" className="block hover:text-green-700" onClick={() => setMenuOpen(false)}>
              製品一覧
            </Link>
            <Link href="/#flow" className="block hover:text-green-700" onClick={() => setMenuOpen(false)}>
              製造の流れ
            </Link>
            <Link href="/#faq" className="block hover:text-green-700" onClick={() => setMenuOpen(false)}>
              よくある質問
            </Link>
            <Link href="/#records" className="block hover:text-green-700" onClick={() => setMenuOpen(false)}>
              製造実績
            </Link>
            <a
              href="https://form.run/@inclue-contact"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-green-600 text-white px-4 py-2 rounded-full text-center font-semibold hover:bg-green-700 transition-colors"
            >
              お問い合わせ
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
