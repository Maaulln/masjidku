"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { MosqueIcon } from "@/components/landing/icons"
import type { NavLink } from "@/types"

const NAV_LINKS: NavLink[] = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Tentang", href: "#tentang" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-amber-50/95 backdrop-blur-md shadow-sm border-b border-amber-100"
          : "bg-amber-50/80 backdrop-blur-sm"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <MosqueIcon size={28} />
          <span className="text-lg font-extrabold text-amber-900 tracking-tight">
            MasjidKu
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-amber-800 hover:text-amber-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:block text-sm font-medium text-amber-700 hover:text-amber-600 transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold rounded-lg px-4 py-2 transition-colors"
          >
            Daftar Gratis
          </Link>
        </div>
      </div>
    </header>
  )
}
