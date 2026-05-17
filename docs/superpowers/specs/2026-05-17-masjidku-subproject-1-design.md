# MasjidKu — Sub-Proyek 1: Foundation + Landing Page

**Tanggal:** 2026-05-17  
**Status:** Disetujui — siap implementasi  
**Fase platform:** Sub-proyek 1 dari 5 (Foundation + Landing Page)

---

## Konteks

MasjidKu adalah platform SaaS multi-masjid untuk manajemen masjid digital di Indonesia. Platform ini menggunakan arsitektur monolith modern berbasis Next.js 14 App Router dengan Supabase sebagai backend-as-a-service.

Sub-proyek 1 mencakup:
1. Setup fondasi proyek (Next.js, Supabase, Tailwind, shadcn/ui, Framer Motion)
2. Struktur folder sesuai arsitektur
3. Landing page platform (`masjidku.id/`)

Sub-proyek selanjutnya (2–5) bergantung pada fondasi ini.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend & Backend | Next.js 14 App Router |
| Database & Auth | Supabase (PostgreSQL + Auth + Storage + Realtime) |
| Styling | Tailwind CSS |
| Komponen UI | shadcn/ui |
| Animasi | Framer Motion |
| State Management | Zustand |
| Deployment | Vercel |
| Email | Resend |
| Payment | Midtrans |
| Storage tambahan | Cloudinary |
| Iklan sholat | Aladhan API |

---

## Visual Design

**Palette:** Warm Community (Design C)
- Primary: `amber-600` (#d97706)
- Background: `amber-50` (#fffbeb) / `yellow-100` (#fef3c7)
- Text utama: `amber-900` (#78350f)
- Text sekunder: `amber-800` (#92400e)
- Aksen: `yellow-200` (#fde68a)
- Footer / dark: `amber-950` (#3b1a08)

**Icons:** SVG custom, senada satu tema (gaya outline tipis, warna amber)

**Animasi (Framer Motion):**
- Hero: fade-in + slide-up saat halaman pertama load
- Fitur: stagger reveal (card muncul satu per satu saat scroll)
- Cara kerja: step-by-step reveal saat masuk viewport
- CTA: subtle pulse pada tombol utama

---

## Struktur Folder

```
masjidku/
├── app/
│   ├── (public)/
│   │   └── page.tsx              ← Landing page platform
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   └── layout.tsx            ← Protected layout (middleware)
│   └── api/
│       └── donasi/
│           ├── create/route.ts
│           └── webhook/route.ts
├── components/
│   ├── ui/                       ← shadcn/ui base components
│   ├── landing/                  ← Komponen khusus landing page
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── DemoSection.tsx
│   │   ├── TestimoniSection.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── dashboard/
│   └── public/                   ← Komponen halaman publik masjid (sub-proyek 3)
├── lib/
│   ├── supabase/
│   │   ├── client.ts             ← Browser client
│   │   ├── server.ts             ← Server client
│   │   └── middleware.ts
│   ├── utils.ts
│   └── constants.ts
├── hooks/
├── types/
│   └── index.ts                  ← Type definitions global
├── supabase/
│   └── migrations/               ← SQL migration files
└── public/
    └── icons/                    ← SVG assets
```

---

## Landing Page — Sections

### 1. Navbar
- Logo (SVG masjid + teks "MasjidKu")
- Link: Fitur · Cara Kerja · Testimoni · Tentang
- Tombol kanan: "Masuk" (ghost) + "Daftar Gratis" (primary amber)
- Sticky, blur backdrop saat scroll

### 2. Hero Section
- Badge: "Platform #1 Manajemen Masjid Indonesia"
- Headline: "Masjid Modern, Komunitas Kuat"
- Subheadline: penjelasan singkat value proposition
- **Dua CTA button:**
  - "Daftar Gratis" → `/register` (halaman onboarding masjid)
  - "Lihat Demo" → `/al-ikhlas-demo` (slug masjid contoh statis)
- Trust badges: Gratis · Setup 5 Menit · Transparan & Amanah
- Preview dashboard mini (screenshot/mockup di sisi kanan)
- Animasi: fade-in + slide-up (Framer Motion)

### 3. Fitur Utama
- 6 feature card dalam grid 3 kolom:
  1. Manajemen Keuangan
  2. Donasi Online (QRIS, transfer, e-wallet)
  3. Jadwal Sholat Otomatis
  4. Manajemen Jamaah
  5. Kegiatan & Event
  6. Booking Fasilitas
- Setiap card: SVG icon (amber) + judul + deskripsi singkat
- Animasi: stagger reveal saat scroll masuk viewport

### 4. Cara Kerja
- 3 langkah dengan connector arrow:
  1. Daftarkan Masjid (5 menit)
  2. Setup & Sesuaikan (foto, pengurus, role)
  3. Mulai Kelola (keuangan, donasi, jamaah)
- Background: gradient amber gelap (kontras dengan section lain)
- Animasi: step reveal berurutan

### 5. Statistik / Social Proof
- 4 angka: 500+ Masjid · Rp 2M+ Donasi · 10.000+ Jamaah · 34 Provinsi
- Untuk MVP: angka ini bersifat aspirasional, diupdate manual
- Background: yellow-100

### 6. Demo / Preview Platform
- 3 tab yang bisa diklik:
  - "Halaman Publik Masjid" → screenshot halaman `/[slug]/`
  - "Dashboard Pengurus" → screenshot dashboard
  - "Form Donasi" → screenshot form donasi
- Untuk MVP: gambar statis (screenshot dari desain)
- Tab switch dianimasikan dengan Framer Motion

### 7. Testimoni
- 3 card testimoni dari pengurus masjid
- Untuk MVP: dummy data (akan diganti feedback nyata nanti)
- Setiap card: bintang 5 · quote · avatar + nama + role + masjid
- Background: amber-900 (gelap, kontras)

### 8. CTA Penutup
- Headline: "Daftarkan Masjid Anda Sekarang"
- Subtext: "Gratis selamanya · Setup 5 menit · Tidak perlu keahlian teknis"
- Dua tombol: "Daftar Gratis Sekarang →" + "Lihat Demo Masjid"
- Background: gradient amber (amber-600 → amber-400)

### 9. Footer
- Kolom: Brand + tagline · Platform · Dukungan · Ikuti Kami
- Social media: Instagram, WhatsApp, YouTube
- Link legal: Kebijakan Privasi · Syarat & Ketentuan
- Background: amber-950 (coklat sangat gelap)

---

## Supabase — Setup Awal

Schema minimal untuk sub-proyek 1 (landing page saja — belum auth):

```sql
-- Tidak ada tabel baru untuk landing page statis.
-- Schema lengkap (masjid, profiles, transaksi, dll.) 
-- diimplementasi di sub-proyek 2 (Auth + Onboarding).
```

Yang perlu dikonfigurasi di Supabase untuk sub-proyek 1:
- Project baru dibuat
- Environment variables disiapkan di `.env.local`
- Supabase client (`lib/supabase/client.ts` & `server.ts`) diinisialisasi

---

## Halaman Demo Masjid (Statis)

Untuk CTA "Lihat Demo":
- Slug: `/al-ikhlas-demo` atau parameter query `?demo=true`
- Isi: halaman publik masjid statis (hardcoded data contoh)
- Diimplementasi di sub-proyek 3, tapi landing page cukup link ke halaman placeholder dulu

---

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Variabel untuk Midtrans, Cloudinary, Resend, WA API — disiapkan di sub-proyek berikutnya.

---

## Out of Scope (Sub-Proyek 1)

- Auth / login / register (→ sub-proyek 2)
- Halaman publik masjid `/[slug]/` yang fungsional (→ sub-proyek 3)
- Dashboard pengurus (→ sub-proyek 4 & 5)
- Integrasi Midtrans, Aladhan API, Resend, WA API (→ sub-proyek berikutnya)
- Database migrations penuh (→ sub-proyek 2)

---

## Catatan Aesthetic

Aesthetic landing page sengaja dibuat fungsional dulu untuk MVP. Polish visual (micro-interactions, custom font, ilustrasi, gradient halus) akan ditingkatkan setelah semua fitur MVP berjalan.

---

*Sub-proyek selanjutnya: Sub-Proyek 2 — Auth System + Onboarding Masjid*
