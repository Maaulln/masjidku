import Link from "next/link"

export function CTASection() {
  return (
    <section className="bg-gradient-to-br from-amber-600 to-amber-500 py-20">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
          Daftarkan Masjid Anda Sekarang
        </h2>
        <p className="text-amber-100 text-base mb-10 max-w-md mx-auto">
          Gratis selamanya · Setup 5 menit · Tidak perlu keahlian teknis
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="inline-block bg-white text-amber-700 hover:bg-amber-50 font-black text-base rounded-xl shadow-lg px-8 py-3 transition-colors"
          >
            Daftar Gratis Sekarang →
          </Link>
          <Link
            href="/al-ikhlas-demo"
            className="inline-block border-2 border-white text-white hover:bg-white/10 font-bold text-base rounded-xl px-8 py-3 transition-colors"
          >
            Lihat Demo Masjid
          </Link>
        </div>
      </div>
    </section>
  )
}
