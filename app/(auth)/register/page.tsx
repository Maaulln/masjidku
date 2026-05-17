// app/(auth)/register/page.tsx
import Link from "next/link"

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8 w-full max-w-sm text-center">
        <h1 className="text-2xl font-black text-amber-900 mb-2">Daftarkan Masjid</h1>
        <p className="text-sm text-amber-700/70 mb-6">
          Halaman pendaftaran akan segera tersedia
        </p>
        <Link
          href="/"
          className="text-sm text-amber-600 hover:underline font-medium"
        >
          ← Kembali ke beranda
        </Link>
      </div>
    </main>
  )
}
