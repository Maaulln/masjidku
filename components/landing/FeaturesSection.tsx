"use client"

import { motion } from "framer-motion"
import { MoneyIcon, QrisIcon, PrayerIcon, PeopleIcon, CalendarIcon, KeyIcon } from "@/components/landing/icons"
import type { Feature } from "@/types"

type FeatureWithIcon = Feature & { Icon: React.FC<{ size?: number }> }

const FEATURES: FeatureWithIcon[] = [
  {
    id: "keuangan",
    title: "Manajemen Keuangan",
    description: "Catat pemasukan, pengeluaran, infak & zakat. Laporan otomatis transparan untuk jamaah.",
    Icon: MoneyIcon,
  },
  {
    id: "donasi",
    title: "Donasi Online",
    description: "QRIS, transfer bank, e-wallet. Donatur bisa berdonasi kapan saja dari mana saja.",
    Icon: QrisIcon,
  },
  {
    id: "sholat",
    title: "Jadwal Sholat Otomatis",
    description: "Deteksi lokasi masjid, jadwal sholat tampil akurat dan otomatis diperbarui setiap hari.",
    Icon: PrayerIcon,
  },
  {
    id: "jamaah",
    title: "Manajemen Jamaah",
    description: "Data jamaah terpusat, riwayat donasi, dan pendaftaran kegiatan dalam satu tempat.",
    Icon: PeopleIcon,
  },
  {
    id: "kegiatan",
    title: "Kegiatan & Event",
    description: "Buat, promosi, dan kelola pendaftaran event masjid dengan mudah dan efisien.",
    Icon: CalendarIcon,
  },
  {
    id: "fasilitas",
    title: "Booking Fasilitas",
    description: "Kelola peminjaman aula, ruang kelas, dan fasilitas lain secara digital tanpa ribet.",
    Icon: KeyIcon,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
}

export function FeaturesSection() {
  return (
    <section id="fitur" className="bg-amber-50 py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-amber-900 mb-3">
            Semua yang Dibutuhkan Masjid Anda
          </h2>
          <p className="text-amber-800/70 text-base max-w-lg mx-auto">
            6 fitur utama dalam satu platform terintegrasi — tanpa perlu beli software terpisah.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {FEATURES.map(({ id, title, description, Icon }) => (
            <motion.div
              key={id}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 border border-amber-100 hover:border-amber-300 hover:shadow-md hover:shadow-amber-100 transition-all duration-200"
            >
              <div className="w-11 h-11 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-amber-900 mb-1.5">{title}</h3>
              <p className="text-sm text-amber-800/70 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
