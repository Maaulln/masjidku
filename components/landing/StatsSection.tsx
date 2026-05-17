"use client"

import { motion } from "framer-motion"
import type { Stat } from "@/types"

const STATS: Stat[] = [
  { value: "500+", label: "Masjid Terdaftar" },
  { value: "Rp 2M+", label: "Donasi Tersalur" },
  { value: "10.000+", label: "Jamaah Aktif" },
  { value: "34", label: "Provinsi" },
]

export function StatsSection() {
  return (
    <section className="bg-yellow-100 py-16">
      <div className="container">
        <h2 className="text-2xl font-black text-amber-900 text-center mb-10">
          Dipercaya Masjid di Seluruh Indonesia
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ value, label }, idx) => (
            <motion.div
              key={label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <p className="text-4xl font-black text-amber-600 mb-1">{value}</p>
              <p className="text-sm font-medium text-amber-800/70">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
