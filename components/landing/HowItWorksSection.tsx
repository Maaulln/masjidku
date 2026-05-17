"use client"

import { motion } from "framer-motion"
import { RegisterIcon, SetupIcon, StartIcon } from "@/components/landing/icons"
import type { Step } from "@/types"

type StepWithIcon = Step & { Icon: React.FC<{ size?: number }> }

const STEPS: StepWithIcon[] = [
  {
    number: 1,
    title: "Daftarkan Masjid",
    description: "Isi nama, alamat, dan data dasar masjid. Selesai dalam 5 menit, tanpa perlu kartu kredit.",
    Icon: RegisterIcon,
  },
  {
    number: 2,
    title: "Setup & Sesuaikan",
    description: "Upload foto masjid, tambahkan pengurus, dan atur akses role untuk setiap anggota tim.",
    Icon: SetupIcon,
  },
  {
    number: 3,
    title: "Mulai Kelola",
    description: "Catat keuangan, terima donasi online, dan kelola jamaah dari mana saja kapan saja.",
    Icon: StartIcon,
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="bg-gradient-to-br from-amber-900 to-amber-800 py-20"
    >
      <div className="container">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-black text-amber-50 mb-3">
            Mulai dalam 3 Langkah Mudah
          </h2>
          <p className="text-amber-200/80 text-base max-w-md mx-auto">
            Tanpa perlu keahlian teknis. Pengurus masjid mana pun bisa langsung pakai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map(({ number, title, description, Icon }, idx) => (
            <motion.div
              key={number}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {idx < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[60%] w-[80%] h-px bg-amber-700" />
              )}
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mb-5 shadow-lg shadow-amber-900/50 z-10">
                <Icon size={26} />
              </div>
              <h3 className="text-base font-bold text-amber-100 mb-2">{title}</h3>
              <p className="text-sm text-amber-200/75 leading-relaxed max-w-xs">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
