// app/layout.tsx
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "MasjidKu — Platform Manajemen Masjid Digital",
  description:
    "Platform multi-masjid berbasis web untuk membantu pengurus masjid mengelola keuangan, kegiatan, jamaah, dan donasi secara transparan dan efisien.",
  keywords: ["masjid", "manajemen masjid", "donasi masjid", "keuangan masjid", "platform masjid"],
  openGraph: {
    title: "MasjidKu",
    description: "Kelola masjid Anda secara digital — transparan, mudah, dan gratis.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geist.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
