"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">V</span>
            </div>
            <span className="font-serif text-xl font-bold text-primary hidden sm:inline">VIETEX</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Trang chủ
            </Link>
            <Link href="/products" className="text-foreground hover:text-accent transition-colors">
              Sản phẩm
            </Link>
            <Link href="/about" className="text-foreground hover:text-accent transition-colors">
              Về chúng tôi
            </Link>
            <Link href="/blog" className="text-foreground hover:text-accent transition-colors">
              Tin tức
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent transition-colors">
              Liên hệ
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg">
              Trang chủ
            </Link>
            <Link href="/products" className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg">
              Sản phẩm
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg">
              Về chúng tôi
            </Link>
            <Link href="/blog" className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg">
              Tin tức
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg">
              Liên hệ
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
