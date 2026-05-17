# Arsitektur Sistem — MasjidKu

Dokumen ini menjelaskan arsitektur teknis platform MasjidKu secara menyeluruh, mulai dari struktur aplikasi, database, hingga alur data antar komponen.

---

## Daftar Isi

- [Gambaran Umum](#gambaran-umum)
- [Arsitektur Aplikasi](#arsitektur-aplikasi)
- [Arsitektur Multi-Masjid](#arsitektur-multi-masjid)
- [Struktur Database](#struktur-database)
- [Alur Autentikasi & Otorisasi](#alur-autentikasi--otorisasi)
- [Alur Donasi Online](#alur-donasi-online)
- [Integrasi Eksternal](#integrasi-eksternal)
- [Keamanan](#keamanan)
- [Skalabilitas](#skalabilitas)

---

## Gambaran Umum

MasjidKu menggunakan arsitektur **monolith modern** berbasis Next.js dengan Supabase sebagai backend-as-a-service. Pendekatan ini dipilih untuk:

- Kecepatan development di fase MVP
- Biaya infrastruktur mendekati nol di awal
- Kemudahan scaling di masa depan

```
┌─────────────────────────────────────────────────────┐
│                    PENGGUNA                          │
│         Browser / Mobile (PWA)                       │
└─────────────────────┬───────────────────────────────┘
                      │ HTTPS
┌─────────────────────▼───────────────────────────────┐
│                   VERCEL                             │
│              Next.js 14 App Router                   │
│                                                      │
│  ┌─────────────────┐   ┌──────────────────────────┐ │
│  │  React Server   │   │     API Routes           │ │
│  │  Components     │   │  /api/donasi             │ │
│  │  (SSR/SSG)      │   │  /api/notifikasi         │ │
│  │                 │   │  /api/laporan            │ │
│  └─────────────────┘   └──────────────────────────┘ │
└──────────────┬──────────────────┬───────────────────┘
               │                  │
    ┌──────────▼──────┐  ┌────────▼────────┐
    │    SUPABASE      │  │  LAYANAN LUAR   │
    │                  │  │                 │
    │  • PostgreSQL    │  │  • Midtrans     │
    │  • Auth          │  │  • Cloudinary   │
    │  • Storage       │  │  • Resend       │
    │  • Realtime      │  │  • WA API       │
    │  • Row Level     │  │  • Aladhan API  │
    │    Security      │  │   (jadwal sholat│
    └──────────────────┘  └─────────────────┘
```

---

## Arsitektur Aplikasi

### Routing Strategy

Platform menggunakan **slug-based routing** untuk membedakan halaman tiap masjid:

```
masjidku.id/                        → Landing page platform
masjidku.id/[slug]/                 → Halaman publik masjid
masjidku.id/[slug]/kegiatan         → Daftar kegiatan masjid
masjidku.id/[slug]/donasi           → Form donasi
masjidku.id/dashboard/              → Dashboard pengurus (protected)
masjidku.id/dashboard/keuangan      → Manajemen keuangan
masjidku.id/dashboard/jamaah        → Manajemen jamaah
masjidku.id/dashboard/kegiatan      → Manajemen kegiatan
masjidku.id/dashboard/fasilitas     → Manajemen fasilitas
masjidku.id/dashboard/pengaturan    → Pengaturan masjid & role
```

### Layer Aplikasi

```
┌─────────────────────────────────────┐
│           Presentation Layer         │
│   React Components + Tailwind CSS   │
│   Server Components + Client Comp.  │
└────────────────┬────────────────────┘
                 │
┌────────────────▼────────────────────┐
│           Business Logic Layer       │
│   Next.js Server Actions / API      │
│   Validasi, kalkulasi, otorisasi    │
└────────────────┬────────────────────┘
                 │
┌────────────────▼────────────────────┐
│             Data Layer               │
│   Supabase Client + RLS Policies    │
│   PostgreSQL Queries                │
└─────────────────────────────────────┘
```

---

## Arsitektur Multi-Masjid

Setiap masjid adalah **tenant** dalam sistem. Data diisolasi menggunakan kolom `masjid_id` di setiap tabel, dikombinasikan dengan **Row Level Security (RLS)** Supabase.

```
PLATFORM MASJIDKU
│
├── Masjid Al-Ikhlas (id: uuid-001, slug: "al-ikhlas-medan")
│   ├── Pengurus (Super Admin, Bendahara, Sekretaris, Takmir)
│   ├── Jamaah
│   ├── Keuangan
│   ├── Kegiatan
│   └── Fasilitas
│
├── Masjid Ar-Rahman (id: uuid-002, slug: "ar-rahman-jakarta")
│   ├── Pengurus
│   ├── Jamaah
│   └── ...
│
└── Masjid ... (dst)
```

**Prinsip isolasi data:**
- Setiap query secara otomatis difilter berdasarkan `masjid_id` via RLS
- Pengurus masjid A tidak bisa mengakses data masjid B
- Platform Admin (pemilik platform) bisa akses semua masjid

---

## Struktur Database

### Tabel Utama

```sql
-- Masjid (tenant utama)
masjid
  id            uuid PRIMARY KEY
  slug          text UNIQUE           -- URL identifier
  nama          text
  alamat        text
  kota          text
  provinsi      text
  latitude      float
  longitude     float
  foto_url      text
  deskripsi     text
  status        enum (aktif, nonaktif, trial)
  created_at    timestamptz

-- User (terintegrasi Supabase Auth)
profiles
  id            uuid REFERENCES auth.users
  masjid_id     uuid REFERENCES masjid
  nama_lengkap  text
  no_hp         text
  foto_url      text
  role          enum (super_admin, bendahara, sekretaris, takmir, jamaah)
  created_at    timestamptz

-- Keuangan
transaksi
  id            uuid PRIMARY KEY
  masjid_id     uuid REFERENCES masjid
  jenis         enum (pemasukan, pengeluaran)
  kategori      enum (infak, zakat, donasi, operasional, renovasi, dll)
  jumlah        bigint                -- dalam rupiah
  keterangan    text
  bukti_url     text
  dicatat_oleh  uuid REFERENCES profiles
  tanggal       date
  created_at    timestamptz

-- Donasi Online
donasi
  id            uuid PRIMARY KEY
  masjid_id     uuid REFERENCES masjid
  donatur_id    uuid REFERENCES profiles  -- nullable (anonim)
  nama_donatur  text                      -- untuk anonim
  jumlah        bigint
  metode        enum (qris, transfer, gopay, ovo, dana)
  status        enum (pending, sukses, gagal)
  payment_id    text                      -- ID dari payment gateway
  pesan         text
  created_at    timestamptz

-- Kegiatan
kegiatan
  id            uuid PRIMARY KEY
  masjid_id     uuid REFERENCES masjid
  judul         text
  deskripsi     text
  tanggal       date
  waktu_mulai   time
  waktu_selesai time
  lokasi        text
  kapasitas     int
  poster_url    text
  dibuat_oleh   uuid REFERENCES profiles
  created_at    timestamptz

-- Pendaftaran Kegiatan
pendaftaran
  id            uuid PRIMARY KEY
  kegiatan_id   uuid REFERENCES kegiatan
  jamaah_id     uuid REFERENCES profiles
  status        enum (terdaftar, hadir, tidak_hadir)
  created_at    timestamptz

-- Fasilitas
fasilitas
  id            uuid PRIMARY KEY
  masjid_id     uuid REFERENCES masjid
  nama          text                  -- "Aula Utama", "Ruang Kelas"
  kapasitas     int
  deskripsi     text
  foto_url      text

-- Booking Fasilitas
booking
  id            uuid PRIMARY KEY
  fasilitas_id  uuid REFERENCES fasilitas
  masjid_id     uuid REFERENCES masjid
  pemohon_id    uuid REFERENCES profiles
  keperluan     text
  tanggal       date
  waktu_mulai   time
  waktu_selesai time
  status        enum (pending, disetujui, ditolak)
  created_at    timestamptz

-- Konten (Berita & Pengumuman)
konten
  id            uuid PRIMARY KEY
  masjid_id     uuid REFERENCES masjid
  jenis         enum (berita, pengumuman, tausiyah)
  judul         text
  isi           text
  cover_url     text
  penulis_id    uuid REFERENCES profiles
  dipublikasi   bool DEFAULT false
  created_at    timestamptz
```

### Row Level Security (RLS) — Contoh

```sql
-- Jamaah hanya bisa lihat data masjid mereka sendiri
CREATE POLICY "jamaah_lihat_kegiatan_masjid_sendiri"
ON kegiatan FOR SELECT
USING (
  masjid_id = (
    SELECT masjid_id FROM profiles WHERE id = auth.uid()
  )
);

-- Hanya bendahara & super admin yang bisa insert transaksi
CREATE POLICY "keuangan_hanya_bendahara"
ON transaksi FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid()
    AND masjid_id = transaksi.masjid_id
    AND role IN ('super_admin', 'bendahara')
  )
);
```

---

## Alur Autentikasi & Otorisasi

```
1. User buka masjidku.id/[slug]/login
          │
2. Input email + password
          │
3. Supabase Auth memverifikasi
          │
4. Token JWT dikembalikan → disimpan di cookie (httpOnly)
          │
5. Middleware Next.js cek token di setiap request
          │
6. Ambil profile + role dari tabel profiles
          │
7. Redirect sesuai role:
   ├── super_admin  → /dashboard/pengaturan
   ├── bendahara    → /dashboard/keuangan
   ├── sekretaris   → /dashboard/kegiatan
   ├── takmir       → /dashboard/fasilitas
   └── jamaah       → /dashboard/profil
```

---

## Alur Donasi Online

```
Donatur isi form donasi
          │
          ▼
Next.js API Route /api/donasi/create
  - Validasi input
  - Simpan donasi (status: pending) ke Supabase
          │
          ▼
Request ke Midtrans API
  - Buat transaksi
  - Dapatkan payment_url / QRIS
          │
          ▼
Donatur diarahkan ke halaman pembayaran
          │
     ┌────┴────┐
  Sukses     Gagal
     │          │
     ▼          ▼
Midtrans    Update status
webhook     donasi = gagal
/api/donasi/webhook
     │
     ▼
Update donasi = sukses
     │
     ▼
Insert ke tabel transaksi (pemasukan)
     │
     ▼
Kirim email konfirmasi ke donatur (via Resend)
     │
     ▼
Notifikasi ke bendahara masjid
```

---

## Integrasi Eksternal

| Layanan | Kegunaan | Endpoint / SDK |
|---|---|---|
| **Aladhan API** | Jadwal sholat otomatis | `api.aladhan.com/v1/timingsByCity` |
| **Midtrans** | Payment gateway donasi | `@midtrans/midtrans-node` |
| **Cloudinary** | Upload & optimasi foto | `cloudinary` npm |
| **Resend** | Email transaksional | `resend` npm |
| **WA Cloud API** | Notifikasi WhatsApp blast | Meta WhatsApp Business API |
| **Supabase Realtime** | Update dashboard live | Built-in Supabase |

---

## Keamanan

- **Autentikasi:** Supabase Auth (JWT, refresh token via httpOnly cookie)
- **Otorisasi:** Row Level Security (RLS) di level database
- **Input validation:** Zod schema validation di server actions
- **CSRF:** Dihandle otomatis oleh Next.js Server Actions
- **Rate limiting:** Vercel Edge Middleware untuk endpoint donasi & login
- **Data sensitif:** Tidak disimpan di client, hanya di server/database
- **Payment:** Semua transaksi lewat webhook Midtrans yang diverifikasi signature-nya

---

## Skalabilitas

### Fase 1 — MVP (0-100 masjid, free tier)
- Vercel Hobby (gratis)
- Supabase Free (500MB database)
- Estimasi biaya: **Rp 0/bulan**

### Fase 2 — Growth (100-1.000 masjid)
- Vercel Pro ($20/bulan)
- Supabase Pro ($25/bulan)
- Estimasi biaya: **~Rp 700rb/bulan**

### Fase 3 — Scale (1.000+ masjid)
- Pertimbangkan database sharding per wilayah
- CDN untuk aset foto masjid
- Supabase Enterprise atau migrasi ke self-hosted PostgreSQL
- Estimasi biaya: **~Rp 2-5jt/bulan** (sudah tertutup revenue)

---

*Dokumen ini bersifat living document dan akan diperbarui seiring perkembangan platform.*
