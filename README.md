# 🕌 MasjidKu — Platform Manajemen Masjid Digital

> Platform multi-masjid berbasis web untuk membantu pengurus masjid mengelola keuangan, kegiatan, jamaah, dan donasi secara transparan dan efisien.

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Role & Akses](#role--akses)
- [Tech Stack](#tech-stack)
- [Memulai](#memulai)
- [Struktur Folder](#struktur-folder)
- [Environment Variables](#environment-variables)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

---

## Tentang Proyek

**MasjidKu** adalah platform SaaS multi-masjid yang memungkinkan setiap masjid memiliki halaman manajemen sendiri di bawah satu platform. Dibangun dengan pendekatan *mobile-first* dan dirancang untuk kemudahan pengurus masjid yang tidak memiliki latar belakang teknis.

**Fase saat ini:** MVP — validasi pasar (bulan pertama, free tier)

---

## Fitur Utama

### Publik (tanpa login)
- Profil & informasi masjid
- Jadwal sholat otomatis (berdasarkan koordinat masjid)
- Berita & pengumuman
- Form donasi online (QRIS, transfer bank, e-wallet)

### Jamaah (login)
- Riwayat donasi pribadi
- Pendaftaran kegiatan & event
- Notifikasi kegiatan masjid
- Profil & data keluarga

### Pengurus (Takmir, Sekretaris, Bendahara, Super Admin)
- Dashboard analitik masjid
- Manajemen kegiatan & kalender
- Laporan keuangan (pemasukan, pengeluaran, infak, zakat)
- Manajemen data jamaah
- Booking & manajemen fasilitas
- Blast notifikasi (WhatsApp / email)
- Manajemen konten (berita, pengumuman, galeri)

---

## Role & Akses

| Role | Deskripsi |
|---|---|
| **Super Admin** | Akses penuh, kelola role & pengaturan platform |
| **Bendahara** | Kelola keuangan, verifikasi donasi, laporan zakat |
| **Sekretaris** | Kelola konten, kegiatan, data jamaah |
| **Takmir / Operator** | Kelola fasilitas, jadwal harian, inventaris |
| **Jamaah** | Donasi, daftar kegiatan, lihat riwayat pribadi |
| **Publik** | Akses read-only halaman publik masjid |

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend & Backend | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage + Cloudinary |
| Deployment | Vercel |
| Email | Resend |
| Payment | Midtrans / Xendit |
| Styling | Tailwind CSS |
| State Management | Zustand |

---

## Memulai

### Prasyarat

- Node.js >= 18
- npm atau pnpm
- Akun [Supabase](https://supabase.com) (gratis)
- Akun [Vercel](https://vercel.com) (gratis)

### Instalasi

```bash
# Clone repository
git clone https://github.com/username/masjidku.git
cd masjidku

# Install dependencies
npm install

# Salin environment variables
cp .env.example .env.local

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Setup Database

```bash
# Install Supabase CLI
npm install -g supabase

# Login ke Supabase
supabase login

# Jalankan migrasi database
supabase db push
```

---

## Struktur Folder

```
masjidku/
├── app/                        # Next.js App Router
│   ├── (public)/               # Halaman publik (tanpa auth)
│   │   ├── [masjidSlug]/       # Halaman per masjid
│   │   └── page.tsx            # Landing page platform
│   ├── (auth)/                 # Halaman login & register
│   ├── (dashboard)/            # Panel pengurus (protected)
│   │   ├── keuangan/
│   │   ├── kegiatan/
│   │   ├── jamaah/
│   │   ├── fasilitas/
│   │   └── pengaturan/
│   └── api/                    # API Routes
├── components/                 # Komponen UI reusable
│   ├── ui/                     # Komponen dasar (button, input, dll)
│   ├── dashboard/              # Komponen khusus dashboard
│   └── public/                 # Komponen halaman publik
├── lib/                        # Utilities & helpers
│   ├── supabase/               # Supabase client & queries
│   ├── utils.ts
│   └── constants.ts
├── hooks/                      # Custom React hooks
├── types/                      # TypeScript type definitions
├── supabase/
│   └── migrations/             # Database migrations
└── public/                     # Static assets
```

---

## Environment Variables

Salin `.env.example` menjadi `.env.local` dan isi nilai berikut:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Cloudinary (opsional, untuk upload foto)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Resend (email notifikasi)
RESEND_API_KEY=your-resend-api-key

# Payment Gateway (pilih salah satu)
MIDTRANS_SERVER_KEY=your-midtrans-server-key
MIDTRANS_CLIENT_KEY=your-midtrans-client-key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Kontribusi

Proyek ini masih dalam tahap MVP. Kontribusi sangat disambut!

1. Fork repository ini
2. Buat branch fitur: `git checkout -b fitur/nama-fitur`
3. Commit perubahan: `git commit -m 'feat: tambah fitur X'`
4. Push ke branch: `git push origin fitur/nama-fitur`
5. Buat Pull Request

---

## Lisensi

MIT License — bebas digunakan dan dimodifikasi.

---

<p align="center">Dibuat dengan ❤️ untuk kemajuan masjid Indonesia</p>