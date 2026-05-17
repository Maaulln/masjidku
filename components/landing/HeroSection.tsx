"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { StarIcon, PlusIcon, PlayIcon, ClockIcon, CheckIcon } from "@/components/landing/icons"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}

const TRUST_BADGES = [
  { Icon: StarIcon, label: "100% Gratis Selamanya" },
  { Icon: ClockIcon, label: "Setup 5 Menit" },
  { Icon: CheckIcon, label: "Transparan & Amanah" },
]

const PREVIEW_STATS = [
  { label: "Total Donasi Bulan Ini", value: "Rp 4.200.000" },
  { label: "Jamaah Terdaftar", value: "247" },
  { label: "Jadwal Sholat Ashar", value: "15:23 WIB" },
]

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-amber-50 via-yellow-100 to-yellow-200 py-20 md:py-28">
      <div className="container flex flex-col md:flex-row gap-12 items-center">
        <motion.div
          className="flex-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-white border border-yellow-200 rounded-full px-4 py-1.5 text-xs font-semibold text-amber-800 mb-5">
              <StarIcon size={12} className="text-amber-600" />
              Platform #1 Manajemen Masjid Indonesia
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black text-amber-900 leading-tight mb-4"
          >
            Masjid Modern,{" "}
            <span className="text-amber-600">Komunitas Kuat</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-amber-800/80 text-base md:text-lg leading-relaxed mb-8 max-w-md"
          >
            Kelola keuangan, jamaah, donasi, dan kegiatan masjid Anda dalam satu
            platform yang mudah digunakan — transparansi penuh untuk kepercayaan jamaah.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold rounded-xl px-5 py-2.5 shadow-md shadow-amber-200 transition-colors"
            >
              <PlusIcon size={14} /> Daftar Gratis
            </Link>
            <Link
              href="/al-ikhlas-demo"
              className="inline-flex items-center gap-2 border-2 border-amber-600 text-amber-700 hover:bg-amber-50 text-sm font-bold rounded-xl px-5 py-2.5 transition-colors"
            >
              <PlayIcon size={14} /> Lihat Demo
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-5">
            {TRUST_BADGES.map(({ Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-1.5 text-xs font-medium text-amber-800"
              >
                <span className="text-amber-600">
                  <Icon size={14} />
                </span>
                {label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="w-full md:w-72 flex-shrink-0"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
        >
          <div className="bg-white rounded-2xl p-5 shadow-2xl shadow-amber-200/60 border border-amber-100">
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-3">
              <p className="text-xs font-semibold text-amber-900">Dashboard Masjid Al-Ikhlas</p>
            </div>
            {PREVIEW_STATS.map(({ label, value }) => (
              <div
                key={label}
                className="bg-amber-50 border border-yellow-200 rounded-lg p-3 mb-2 flex justify-between items-center"
              >
                <div>
                  <p className="text-[10px] text-amber-700 mb-0.5">{label}</p>
                  <p className="text-sm font-extrabold text-amber-600">{value}</p>
                </div>
                <svg viewBox="0 0 32 20" fill="none" className="w-8 h-5 opacity-60">
                  <polyline points="0,18 8,12 16,8 24,4 32,2" stroke="#d97706" strokeWidth="2" fill="none" />
                </svg>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
