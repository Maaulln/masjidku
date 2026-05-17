"use client"

import { motion } from "framer-motion"
import type { Testimoni } from "@/types"

const TESTIMONIALS: Testimoni[] = [
  {
    id: "1",
    quote: "Sebelumnya kami catat keuangan di buku manual. Sekarang laporan bulanan langsung bisa dilihat jamaah secara transparan. Alhamdulillah.",
    name: "Ust. Ahmad Fauzi",
    role: "Bendahara",
    masjid: "Masjid Al-Ikhlas, Medan",
    initial: "A",
  },
  {
    id: "2",
    quote: "Donasi online via QRIS meningkat 3x lipat sejak pakai MasjidKu. Jamaah yang di luar kota pun bisa berdonasi dengan mudah.",
    name: "Pak Rudi Santoso",
    role: "Ketua DKM",
    masjid: "Masjid Ar-Rahman, Jakarta",
    initial: "R",
  },
  {
    id: "3",
    quote: "Pendataan jamaah yang tadinya ribet sekarang rapi dan bisa dicari kapan saja. Sangat membantu kerja sekretariat kami.",
    name: "Ibu Siti Rahayu",
    role: "Sekretaris",
    masjid: "Masjid Nurul Huda, Surabaya",
    initial: "S",
  },
]

export function TestimoniSection() {
  return (
    <section id="testimoni" className="bg-amber-900 py-20">
      <div className="container">
        <h2 className="text-3xl font-black text-amber-50 text-center mb-12">
          Kata Pengurus Masjid
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ id, quote, name, role, masjid, initial }, idx) => (
            <motion.div
              key={id}
              className="bg-white/10 backdrop-blur-sm border border-yellow-200/20 rounded-2xl p-6 flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
            >
              <p className="text-amber-300 text-base">★★★★★</p>
              <p className="text-amber-100 text-sm leading-relaxed italic flex-1">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-yellow-200/20">
                <div className="w-9 h-9 rounded-full bg-amber-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {initial}
                </div>
                <div>
                  <p className="text-amber-200 text-xs font-bold">{name}</p>
                  <p className="text-amber-400 text-xs">
                    {role} · {masjid}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
