"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

type Tab = {
  id: string
  label: string
  emoji: string
  description: string
  preview: string
}

const TABS: Tab[] = [
  {
    id: "publik",
    label: "Halaman Publik Masjid",
    emoji: "🕌",
    description: "Tampilan halaman publik yang dilihat jamaah dan donatur.",
    preview: "Profil masjid, jadwal sholat, berita, dan tombol donasi — semua dalam satu halaman yang bisa dibagikan ke siapa saja.",
  },
  {
    id: "dashboard",
    label: "Dashboard Pengurus",
    emoji: "📊",
    description: "Panel kontrol lengkap untuk pengurus masjid.",
    preview: "Statistik donasi, daftar jamaah, laporan keuangan, dan manajemen kegiatan — semuanya dalam satu dashboard yang intuitif.",
  },
  {
    id: "donasi",
    label: "Form Donasi",
    emoji: "💳",
    description: "Form donasi yang mudah diisi oleh donatur.",
    preview: "Pilihan metode pembayaran lengkap (QRIS, transfer, e-wallet), konfirmasi instan, dan riwayat donasi otomatis tersimpan.",
  },
]

export function DemoSection() {
  const [activeTab, setActiveTab] = useState(TABS[0].id)
  const currentTab = TABS.find((t) => t.id === activeTab)!

  return (
    <section className="bg-amber-50 py-20">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-amber-900 mb-3">
            Lihat Langsung Tampilan Platform
          </h2>
          <p className="text-amber-800/70 text-base">
            Klik tab untuk melihat tampilan berbeda
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-amber-600 text-white shadow-md shadow-amber-200"
                  : "bg-white border border-amber-200 text-amber-800 hover:border-amber-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="bg-white border-2 border-amber-100 rounded-2xl p-10 text-center shadow-sm"
            >
              <div className="text-5xl mb-4">{currentTab.emoji}</div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">
                {currentTab.description}
              </h3>
              <p className="text-sm text-amber-800/70 max-w-md mx-auto leading-relaxed">
                {currentTab.preview}
              </p>
              <p className="text-xs text-amber-500 mt-6">
                Screenshot akan ditambahkan setelah halaman ini dibangun
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
