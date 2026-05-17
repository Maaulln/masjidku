# MasjidKu Sub-Proyek 1 — Foundation + Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Setup fondasi proyek Next.js 14 + Supabase + shadcn/ui + Framer Motion, kemudian implementasi landing page MasjidKu (`/`) dengan 8 section, palette Warm Community (amber), dan SVG icon senada.

**Architecture:** Monolith modern — Next.js 14 App Router di Vercel, Supabase sebagai BaaS. Landing page adalah Server Component yang merender Client Components (Navbar scroll-detect, Hero animasi, Demo tab). Route group `(public)` untuk halaman tanpa auth.

**Tech Stack:** Next.js 14 App Router · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion · Supabase (client init saja) · Jest + React Testing Library

---

## File Map

```
masjidku/                              ← root proyek (dibuat Task 1)
├── app/
│   ├── layout.tsx                     ← Root layout: font, metadata global (Task 5)
│   ├── globals.css                    ← Tailwind directives + CSS vars amber (Task 2)
│   ├── (public)/
│   │   ├── layout.tsx                 ← Layout grup publik: wraps Navbar+Footer (Task 5)
│   │   └── page.tsx                   ← Landing page — assembly semua section (Task 16)
│   └── (auth)/
│       ├── login/page.tsx             ← Placeholder login page (Task 16)
│       └── register/page.tsx          ← Placeholder register page (Task 16)
├── components/
│   ├── ui/                            ← shadcn/ui auto-generated (Task 2)
│   │   └── button.tsx
│   └── landing/
│       ├── icons.tsx                  ← Semua SVG icon landing page (Task 6)
│       ├── Navbar.tsx                 ← Sticky navbar + scroll detect (Task 7)
│       ├── HeroSection.tsx            ← Hero + Framer Motion fade-in (Task 8)
│       ├── FeaturesSection.tsx        ← 6 feature cards + stagger (Task 9)
│       ├── HowItWorksSection.tsx      ← 3 steps (Task 10)
│       ├── StatsSection.tsx           ← 4 statistik (Task 11)
│       ├── DemoSection.tsx            ← Tab switcher (Task 12)
│       ├── TestimoniSection.tsx       ← 3 testimoni cards (Task 13)
│       ├── CTASection.tsx             ← Full-width amber CTA (Task 14)
│       └── Footer.tsx                 ← 4-kolom footer (Task 15)
├── lib/
│   └── supabase/
│       ├── client.ts                  ← Browser Supabase client (Task 4)
│       └── server.ts                  ← Server Supabase client (Task 4)
├── types/
│   └── index.ts                       ← Global TypeScript types (Task 5)
├── __mocks__/
│   └── framer-motion.tsx              ← Mock Framer Motion untuk Jest (Task 3)
├── jest.config.ts                     ← Jest config (Task 3)
├── jest.setup.ts                      ← Jest setup (Task 3)
├── tailwind.config.ts                 ← Tailwind + amber palette (Task 2)
├── .env.local                         ← Env vars (Task 4)
└── package.json
```

---

## Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts` (auto-generated)

- [ ] **Step 1: Buat project Next.js 14**

Jalankan dari direktori parent (`~/Documents/Project/`):

```bash
cd ~/Documents/Project
npx create-next-app@latest masjid \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --import-alias "@/*"
cd masjid
```

Jawab prompt jika muncul: pilih default (Yes untuk semua).

- [ ] **Step 2: Install dependencies utama**

```bash
npm install framer-motion @supabase/supabase-js @supabase/ssr zustand
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest ts-node
```

- [ ] **Step 3: Install shadcn/ui CLI**

```bash
npx shadcn@latest init
```

Ketika prompt muncul:
- Style: **Default**
- Base color: **Yellow** (paling dekat ke amber; kita override manual di globals.css)
- CSS variables: **Yes**

- [ ] **Step 4: Add shadcn/ui Button component**

```bash
npx shadcn@latest add button
```

- [ ] **Step 5: Verifikasi struktur folder**

```bash
ls -la
```

Expected: `app/`, `components/`, `lib/`, `public/`, `tailwind.config.ts`, `package.json` ada semua.

- [ ] **Step 6: Commit**

```bash
git init
git add .
git commit -m "feat: initialize Next.js 14 project with shadcn/ui and dependencies"
```

---

## Task 2: Konfigurasi Tailwind + Amber Palette

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Override tailwind.config.ts**

Ganti seluruh isi `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
```

- [ ] **Step 2: Override globals.css dengan amber palette**

Ganti seluruh isi `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Amber / Warm Community palette */
    --background: 48 100% 97%;        /* amber-50 #fffbeb */
    --foreground: 28 72% 20%;         /* amber-900 #78350f */

    --card: 0 0% 100%;
    --card-foreground: 28 72% 20%;

    --primary: 32 95% 44%;            /* amber-600 #d97706 */
    --primary-foreground: 0 0% 100%;

    --secondary: 45 93% 92%;          /* yellow-100 #fef3c7 */
    --secondary-foreground: 28 72% 30%;

    --muted: 45 93% 88%;              /* yellow-200 #fde68a */
    --muted-foreground: 28 60% 40%;

    --accent: 38 92% 50%;             /* amber-500 */
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;

    --border: 45 80% 80%;
    --input: 45 80% 85%;
    --ring: 32 95% 44%;

    --radius: 0.75rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
  html {
    scroll-behavior: smooth;
  }
}
```

- [ ] **Step 3: Verifikasi Tailwind berjalan**

```bash
npm run dev
```

Buka `http://localhost:3000`. Halaman default Next.js muncul tanpa error.
Ctrl+C untuk stop.

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.ts app/globals.css
git commit -m "feat: configure Tailwind with Warm Community amber palette"
```

---

## Task 3: Setup Jest + React Testing Library

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Create: `__mocks__/framer-motion.tsx`
- Modify: `package.json` (tambah scripts)

- [ ] **Step 1: Buat jest.config.ts**

```typescript
// jest.config.ts
import type { Config } from "jest"
import nextJest from "next/jest.js"

const createJestConfig = nextJest({ dir: "./" })

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterFramework: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^framer-motion$": "<rootDir>/__mocks__/framer-motion.tsx",
    "^@/(.*)$": "<rootDir>/$1",
  },
  testMatch: ["**/__tests__/**/*.test.tsx", "**/__tests__/**/*.test.ts"],
}

export default createJestConfig(config)
```

- [ ] **Step 2: Buat jest.setup.ts**

```typescript
// jest.setup.ts
import "@testing-library/jest-dom"
```

- [ ] **Step 3: Buat __mocks__/framer-motion.tsx**

```tsx
// __mocks__/framer-motion.tsx
import React from "react"

type AnyProps = Record<string, unknown>

const stripMotionProps = ({
  initial, animate, exit, variants, transition,
  whileHover, whileInView, whileTap, viewport,
  ...rest
}: AnyProps) => rest

const createMotionComponent = (tag: string) =>
  React.forwardRef(({ children, ...props }: AnyProps, ref: React.Ref<unknown>) => {
    const cleaned = stripMotionProps(props)
    return React.createElement(tag, { ...cleaned, ref }, children)
  })

export const motion = new Proxy({} as Record<string, ReturnType<typeof createMotionComponent>>, {
  get: (_, key: string) => createMotionComponent(key),
})

export const AnimatePresence = ({ children }: { children: React.ReactNode }) => <>{children}</>
export const useAnimation = () => ({ start: jest.fn(), stop: jest.fn() })
export const useInView = () => true
export const useMotionValue = (initial: number) => ({ get: () => initial, set: jest.fn() })
```

- [ ] **Step 4: Tambah test script ke package.json**

Buka `package.json`, tambahkan di `"scripts"`:

```json
"test": "jest",
"test:watch": "jest --watch",
"test:ci": "jest --ci"
```

- [ ] **Step 5: Buat folder __tests__ dan smoke test**

```bash
mkdir -p __tests__/landing
```

Buat file `__tests__/landing/smoke.test.tsx`:

```tsx
// __tests__/landing/smoke.test.tsx
import { render, screen } from "@testing-library/react"

function PlaceholderPage() {
  return <main><h1>MasjidKu</h1></main>
}

test("placeholder renders", () => {
  render(<PlaceholderPage />)
  expect(screen.getByText("MasjidKu")).toBeInTheDocument()
})
```

- [ ] **Step 6: Jalankan test**

```bash
npm test
```

Expected output:
```
PASS  __tests__/landing/smoke.test.tsx
Tests: 1 passed
```

- [ ] **Step 7: Commit**

```bash
git add jest.config.ts jest.setup.ts __mocks__/ __tests__/ package.json
git commit -m "feat: setup Jest + React Testing Library with framer-motion mock"
```

---

## Task 4: Setup Supabase Client

**Files:**
- Create: `lib/supabase/client.ts`
- Create: `lib/supabase/server.ts`
- Create: `.env.local`

- [ ] **Step 1: Buat .env.local**

```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF
```

> Isi nilai yang sebenarnya dari Supabase dashboard (Settings → API). Untuk saat ini landing page tidak memanggil Supabase, jadi nilai placeholder tidak masalah.

- [ ] **Step 2: Buat lib/supabase/client.ts**

```bash
mkdir -p lib/supabase
```

```typescript
// lib/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

- [ ] **Step 3: Buat lib/supabase/server.ts**

```typescript
// lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Server Component — cookie set akan diabaikan
          }
        },
      },
    }
  )
}
```

- [ ] **Step 4: Tambah .env.local ke .gitignore**

Pastikan `.gitignore` memiliki baris:
```
.env.local
.env*.local
```

- [ ] **Step 5: Commit (tanpa .env.local)**

```bash
git add lib/supabase/client.ts lib/supabase/server.ts .gitignore
git commit -m "feat: setup Supabase browser and server clients"
```

---

## Task 5: Types + Root Layout + Public Layout

**Files:**
- Create: `types/index.ts`
- Modify: `app/layout.tsx`
- Create: `app/(public)/layout.tsx`

- [ ] **Step 1: Buat types/index.ts**

```bash
mkdir -p types
```

```typescript
// types/index.ts

export type Role =
  | "super_admin"
  | "bendahara"
  | "sekretaris"
  | "takmir"
  | "jamaah"

export type MasjidStatus = "aktif" | "nonaktif" | "trial"

export type NavLink = {
  label: string
  href: string
}

export type Feature = {
  id: string
  title: string
  description: string
}

export type Step = {
  number: number
  title: string
  description: string
}

export type Stat = {
  value: string
  label: string
}

export type Testimoni = {
  id: string
  quote: string
  name: string
  role: string
  masjid: string
  initial: string
}
```

- [ ] **Step 2: Update app/layout.tsx**

```tsx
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
```

- [ ] **Step 3: Buat app/(public)/layout.tsx**

```bash
mkdir -p "app/(public)"
```

```tsx
// app/(public)/layout.tsx
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
```

> Navbar dan Footer belum ada — akan dibuat di Task 7 dan Task 15. Layout ini akan error sampai kedua komponen tersebut dibuat. Lanjutkan.

- [ ] **Step 4: Commit**

```bash
git add types/ app/layout.tsx "app/(public)/layout.tsx"
git commit -m "feat: add TypeScript types, root layout, and public route group layout"
```

---

## Task 6: Shared SVG Icons

**Files:**
- Create: `components/landing/icons.tsx`

- [ ] **Step 1: Tulis test**

Buat `__tests__/landing/icons.test.tsx`:

```tsx
// __tests__/landing/icons.test.tsx
import { render } from "@testing-library/react"
import {
  MosqueIcon, StarIcon, PlusIcon, PlayIcon,
  ClockIcon, CheckIcon, MoneyIcon, QrisIcon,
  PrayerIcon, PeopleIcon, CalendarIcon, KeyIcon,
} from "@/components/landing/icons"

const ICONS = [
  MosqueIcon, StarIcon, PlusIcon, PlayIcon,
  ClockIcon, CheckIcon, MoneyIcon, QrisIcon,
  PrayerIcon, PeopleIcon, CalendarIcon, KeyIcon,
]

test.each(ICONS)("%s renders without error", (Icon) => {
  const { container } = render(<Icon />)
  expect(container.querySelector("svg")).toBeInTheDocument()
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- icons
```

Expected: FAIL — `Cannot find module '@/components/landing/icons'`

- [ ] **Step 3: Buat components/landing/icons.tsx**

```bash
mkdir -p components/landing
```

```tsx
// components/landing/icons.tsx

type IconProps = {
  className?: string
  size?: number
}

export const MosqueIcon = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="15" width="20" height="11" rx="2" fill="#92400e" />
    <rect x="8" y="19" width="5" height="7" rx="1" fill="#fde68a" />
    <rect x="15" y="19" width="5" height="7" rx="1" fill="#fde68a" />
    <path d="M10 15 Q14 9 18 15" fill="#d97706" />
    <rect x="13" y="4" width="2" height="7" fill="#d97706" />
    <circle cx="14" cy="3.5" r="1.5" fill="#d97706" />
    <path d="M7 15 Q14 11 21 15" stroke="#d97706" strokeWidth="0.5" fill="none" />
  </svg>
)

export const StarIcon = ({ size = 14, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" className={className}>
    <polygon points="7,1 8.8,5.2 13,5.6 10,8.4 10.8,13 7,10.8 3.2,13 4,8.4 1,5.6 5.2,5.2" />
  </svg>
)

export const PlusIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const PlayIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M5.5 4.5l5 2.5-5 2.5V4.5z" fill="currentColor" />
  </svg>
)

export const ClockIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="5.5" />
    <path d="M7 4v3l2 1" strokeLinecap="round" />
  </svg>
)

export const CheckIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 7l3 3 7-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const MoneyIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="2" y="6" width="18" height="13" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M2 10h18" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="11" cy="14.5" r="2" fill="#d97706" />
    <path d="M6 6V4a5 5 0 0110 0v2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const QrisIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="2" y="5" width="18" height="13" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M2 10h18M6 5V3M16 5V3" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="14" r="2" fill="#d97706" />
  </svg>
)

export const PrayerIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="8" stroke="#d97706" strokeWidth="1.5" />
    <path d="M11 7v4l3 1.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const PeopleIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="9" cy="8" r="3.5" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="15" cy="8" r="2.5" stroke="#d97706" strokeWidth="1.5" />
    <path d="M3 19c0-3.5 2.7-6 6-6s6 2.5 6 6" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 13c2 0.5 3.5 2 3.5 4.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const CalendarIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="3" y="4" width="16" height="15" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M3 9h16M8 4V2M14 4V2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="13" r="1" fill="#d97706" />
    <circle cx="11" cy="13" r="1" fill="#d97706" />
    <circle cx="14" cy="13" r="1" fill="#d97706" />
  </svg>
)

export const KeyIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="3" y="7" width="16" height="11" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M7 7V5a4 4 0 018 0v2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="13" r="2" fill="#d97706" />
  </svg>
)

export const ArrowRightIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const RegisterIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <path d="M11 2l2 5h6l-4.5 3.5L16 17l-5-3.5L6 17l1.5-6.5L3 7h6z" stroke="#d97706" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

export const SetupIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="4" y="4" width="14" height="14" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M8 11h6M11 8v6" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const StartIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <path d="M5 11l4 4 8-8" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- icons
```

Expected: `PASS  __tests__/landing/icons.test.tsx`

- [ ] **Step 5: Commit**

```bash
git add components/landing/icons.tsx __tests__/landing/icons.test.tsx
git commit -m "feat: add shared SVG icons for landing page"
```

---

## Task 7: Navbar Component

**Files:**
- Create: `components/landing/Navbar.tsx`
- Create: `__tests__/landing/Navbar.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/Navbar.test.tsx
import { render, screen, fireEvent, act } from "@testing-library/react"
import { Navbar } from "@/components/landing/Navbar"

// Mock next/link
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

describe("Navbar", () => {
  test("renders logo text", () => {
    render(<Navbar />)
    expect(screen.getByText("MasjidKu")).toBeInTheDocument()
  })

  test("renders all nav links", () => {
    render(<Navbar />)
    expect(screen.getByText("Fitur")).toBeInTheDocument()
    expect(screen.getByText("Cara Kerja")).toBeInTheDocument()
    expect(screen.getByText("Testimoni")).toBeInTheDocument()
    expect(screen.getByText("Tentang")).toBeInTheDocument()
  })

  test("renders Masuk and Daftar Gratis buttons", () => {
    render(<Navbar />)
    expect(screen.getByText("Masuk")).toBeInTheDocument()
    expect(screen.getByText("Daftar Gratis")).toBeInTheDocument()
  })

  test("Daftar Gratis links to /register", () => {
    render(<Navbar />)
    const link = screen.getByText("Daftar Gratis").closest("a")
    expect(link).toHaveAttribute("href", "/register")
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- Navbar
```

Expected: FAIL — `Cannot find module '@/components/landing/Navbar'`

- [ ] **Step 3: Buat Navbar.tsx**

```tsx
// components/landing/Navbar.tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MosqueIcon } from "@/components/landing/icons"
import type { NavLink } from "@/types"

const NAV_LINKS: NavLink[] = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Tentang", href: "#tentang" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-amber-50/95 backdrop-blur-md shadow-sm border-b border-amber-100"
          : "bg-amber-50/80 backdrop-blur-sm"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <MosqueIcon size={28} />
          <span className="text-lg font-extrabold text-amber-900 tracking-tight">
            MasjidKu
          </span>
        </Link>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-amber-800 hover:text-amber-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:block text-sm font-medium text-amber-700 hover:text-amber-600 transition-colors"
          >
            Masuk
          </Link>
          <Button
            asChild
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg"
          >
            <Link href="/register">Daftar Gratis</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- Navbar
```

Expected: `PASS  __tests__/landing/Navbar.test.tsx`

- [ ] **Step 5: Commit**

```bash
git add components/landing/Navbar.tsx __tests__/landing/Navbar.test.tsx
git commit -m "feat: add sticky Navbar with scroll detection and amber palette"
```

---

## Task 8: Hero Section

**Files:**
- Create: `components/landing/HeroSection.tsx`
- Create: `__tests__/landing/HeroSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/HeroSection.test.tsx
import { render, screen } from "@testing-library/react"
import { HeroSection } from "@/components/landing/HeroSection"

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

describe("HeroSection", () => {
  test("renders main headline", () => {
    render(<HeroSection />)
    expect(screen.getByText(/Masjid Modern/i)).toBeInTheDocument()
    expect(screen.getByText(/Komunitas Kuat/i)).toBeInTheDocument()
  })

  test("renders Daftar Gratis button linking to /register", () => {
    render(<HeroSection />)
    const link = screen.getAllByText("Daftar Gratis")[0].closest("a")
    expect(link).toHaveAttribute("href", "/register")
  })

  test("renders Lihat Demo button linking to /al-ikhlas-demo", () => {
    render(<HeroSection />)
    const link = screen.getByText("Lihat Demo").closest("a")
    expect(link).toHaveAttribute("href", "/al-ikhlas-demo")
  })

  test("renders trust badges", () => {
    render(<HeroSection />)
    expect(screen.getByText("100% Gratis Selamanya")).toBeInTheDocument()
    expect(screen.getByText("Setup 5 Menit")).toBeInTheDocument()
    expect(screen.getByText("Transparan & Amanah")).toBeInTheDocument()
  })

  test("renders dashboard preview stats", () => {
    render(<HeroSection />)
    expect(screen.getByText("Total Donasi Bulan Ini")).toBeInTheDocument()
    expect(screen.getByText("Jamaah Terdaftar")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- HeroSection
```

Expected: FAIL — `Cannot find module '@/components/landing/HeroSection'`

- [ ] **Step 3: Buat HeroSection.tsx**

```tsx
// components/landing/HeroSection.tsx
"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const TRUST_BADGES = [
  { icon: StarIcon, label: "100% Gratis Selamanya" },
  { icon: ClockIcon, label: "Setup 5 Menit" },
  { icon: CheckIcon, label: "Transparan & Amanah" },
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
        {/* Left: Copy */}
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
            <Button
              asChild
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold gap-2 rounded-xl shadow-md shadow-amber-200"
            >
              <Link href="/register">
                <PlusIcon size={14} /> Daftar Gratis
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-amber-600 text-amber-700 hover:bg-amber-50 font-bold gap-2 rounded-xl"
            >
              <Link href="/al-ikhlas-demo">
                <PlayIcon size={14} /> Lihat Demo
              </Link>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-5">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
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

        {/* Right: Dashboard Preview */}
        <motion.div
          className="w-full md:w-72 flex-shrink-0"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <div className="bg-white rounded-2xl p-5 shadow-2xl shadow-amber-200/60 border border-amber-100">
            {/* Window dots */}
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
            {/* Header bar */}
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-3">
              <p className="text-xs font-semibold text-amber-900">Dashboard Masjid Al-Ikhlas</p>
            </div>
            {/* Stats */}
            {PREVIEW_STATS.map(({ label, value }) => (
              <div
                key={label}
                className="bg-amber-50 border border-yellow-200 rounded-lg p-3 mb-2 flex justify-between items-center"
              >
                <div>
                  <p className="text-[10px] text-amber-700 mb-0.5">{label}</p>
                  <p className="text-sm font-extrabold text-amber-600">{value}</p>
                </div>
                <div className="w-8 h-5 opacity-60">
                  <svg viewBox="0 0 32 20" fill="none">
                    <polyline
                      points="0,18 8,12 16,8 24,4 32,2"
                      stroke="#d97706"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- HeroSection
```

Expected: `PASS  __tests__/landing/HeroSection.test.tsx`

- [ ] **Step 5: Commit**

```bash
git add components/landing/HeroSection.tsx __tests__/landing/HeroSection.test.tsx
git commit -m "feat: add Hero section with Framer Motion animations and dual CTA"
```

---

## Task 9: Features Section

**Files:**
- Create: `components/landing/FeaturesSection.tsx`
- Create: `__tests__/landing/FeaturesSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/FeaturesSection.test.tsx
import { render, screen } from "@testing-library/react"
import { FeaturesSection } from "@/components/landing/FeaturesSection"

describe("FeaturesSection", () => {
  test("renders section heading", () => {
    render(<FeaturesSection />)
    expect(screen.getByText(/Semua yang Dibutuhkan/i)).toBeInTheDocument()
  })

  test("renders all 6 feature titles", () => {
    render(<FeaturesSection />)
    expect(screen.getByText("Manajemen Keuangan")).toBeInTheDocument()
    expect(screen.getByText("Donasi Online")).toBeInTheDocument()
    expect(screen.getByText("Jadwal Sholat Otomatis")).toBeInTheDocument()
    expect(screen.getByText("Manajemen Jamaah")).toBeInTheDocument()
    expect(screen.getByText("Kegiatan & Event")).toBeInTheDocument()
    expect(screen.getByText("Booking Fasilitas")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- FeaturesSection
```

- [ ] **Step 3: Buat FeaturesSection.tsx**

```tsx
// components/landing/FeaturesSection.tsx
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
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
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- FeaturesSection
```

Expected: `PASS  __tests__/landing/FeaturesSection.test.tsx`

- [ ] **Step 5: Commit**

```bash
git add components/landing/FeaturesSection.tsx __tests__/landing/FeaturesSection.test.tsx
git commit -m "feat: add Features section with 6 amber icon cards and stagger animation"
```

---

## Task 10: How It Works Section

**Files:**
- Create: `components/landing/HowItWorksSection.tsx`
- Create: `__tests__/landing/HowItWorksSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/HowItWorksSection.test.tsx
import { render, screen } from "@testing-library/react"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"

describe("HowItWorksSection", () => {
  test("renders section heading", () => {
    render(<HowItWorksSection />)
    expect(screen.getByText(/3 Langkah Mudah/i)).toBeInTheDocument()
  })

  test("renders all 3 steps", () => {
    render(<HowItWorksSection />)
    expect(screen.getByText("Daftarkan Masjid")).toBeInTheDocument()
    expect(screen.getByText("Setup & Sesuaikan")).toBeInTheDocument()
    expect(screen.getByText("Mulai Kelola")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- HowItWorksSection
```

- [ ] **Step 3: Buat HowItWorksSection.tsx**

```tsx
// components/landing/HowItWorksSection.tsx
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
              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[60%] w-[80%] h-px bg-amber-700" />
              )}

              {/* Icon circle */}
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
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- HowItWorksSection
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/HowItWorksSection.tsx __tests__/landing/HowItWorksSection.test.tsx
git commit -m "feat: add How It Works section with 3-step process on dark amber background"
```

---

## Task 11: Stats Section

**Files:**
- Create: `components/landing/StatsSection.tsx`
- Create: `__tests__/landing/StatsSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/StatsSection.test.tsx
import { render, screen } from "@testing-library/react"
import { StatsSection } from "@/components/landing/StatsSection"

describe("StatsSection", () => {
  test("renders all 4 statistics", () => {
    render(<StatsSection />)
    expect(screen.getByText("500+")).toBeInTheDocument()
    expect(screen.getByText("Rp 2M+")).toBeInTheDocument()
    expect(screen.getByText("10.000+")).toBeInTheDocument()
    expect(screen.getByText("34")).toBeInTheDocument()
  })

  test("renders stat labels", () => {
    render(<StatsSection />)
    expect(screen.getByText("Masjid Terdaftar")).toBeInTheDocument()
    expect(screen.getByText("Donasi Tersalur")).toBeInTheDocument()
    expect(screen.getByText("Jamaah Aktif")).toBeInTheDocument()
    expect(screen.getByText("Provinsi")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- StatsSection
```

- [ ] **Step 3: Buat StatsSection.tsx**

```tsx
// components/landing/StatsSection.tsx
"use client"

import { motion } from "framer-motion"
import type { Stat } from "@/types"

const STATS: Stat[] = [
  { value: "500+", label: "Masjid Terdaftar" },
  { value: "Rp 2M+", label: "Donasi Tersalur" },
  { value: "10.000+", label: "Jamaah Aktif" },
  { value: "34", label: "Provinsi" },
]

export function StatsSection() {
  return (
    <section className="bg-yellow-100 py-16">
      <div className="container">
        <h2 className="text-2xl font-black text-amber-900 text-center mb-10">
          Dipercaya Masjid di Seluruh Indonesia
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ value, label }, idx) => (
            <motion.div
              key={label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <p className="text-4xl font-black text-amber-600 mb-1">{value}</p>
              <p className="text-sm font-medium text-amber-800/70">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- StatsSection
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/StatsSection.tsx __tests__/landing/StatsSection.test.tsx
git commit -m "feat: add Stats section with 4 key metrics"
```

---

## Task 12: Demo Section

**Files:**
- Create: `components/landing/DemoSection.tsx`
- Create: `__tests__/landing/DemoSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/DemoSection.test.tsx
import { render, screen, fireEvent } from "@testing-library/react"
import { DemoSection } from "@/components/landing/DemoSection"

describe("DemoSection", () => {
  test("renders section heading", () => {
    render(<DemoSection />)
    expect(screen.getByText(/Lihat Langsung/i)).toBeInTheDocument()
  })

  test("renders all 3 tabs", () => {
    render(<DemoSection />)
    expect(screen.getByRole("button", { name: "Halaman Publik Masjid" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Dashboard Pengurus" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Form Donasi" })).toBeInTheDocument()
  })

  test("first tab is active by default", () => {
    render(<DemoSection />)
    expect(screen.getByText("Tampilan halaman publik yang dilihat jamaah dan donatur.")).toBeInTheDocument()
  })

  test("switching tab changes content", () => {
    render(<DemoSection />)
    fireEvent.click(screen.getByRole("button", { name: "Dashboard Pengurus" }))
    expect(screen.getByText("Panel kontrol lengkap untuk pengurus masjid.")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- DemoSection
```

- [ ] **Step 3: Buat DemoSection.tsx**

```tsx
// components/landing/DemoSection.tsx
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

type Tab = {
  id: string
  label: string
  emoji: string
  description: string
  preview: string
}

const TABS: Tab[] = [
  {
    id: "publik",
    label: "Halaman Publik Masjid",
    emoji: "🕌",
    description: "Tampilan halaman publik yang dilihat jamaah dan donatur.",
    preview: "Profil masjid, jadwal sholat, berita, dan tombol donasi — semua dalam satu halaman yang bisa dibagikan ke siapa saja.",
  },
  {
    id: "dashboard",
    label: "Dashboard Pengurus",
    emoji: "📊",
    description: "Panel kontrol lengkap untuk pengurus masjid.",
    preview: "Statistik donasi, daftar jamaah, laporan keuangan, dan manajemen kegiatan — semuanya dalam satu dashboard yang intuitif.",
  },
  {
    id: "donasi",
    label: "Form Donasi",
    emoji: "💳",
    description: "Form donasi yang mudah diisi oleh donatur.",
    preview: "Pilihan metode pembayaran lengkap (QRIS, transfer, e-wallet), konfirmasi instan, dan riwayat donasi otomatis tersimpan.",
  },
]

export function DemoSection() {
  const [activeTab, setActiveTab] = useState(TABS[0].id)
  const currentTab = TABS.find((t) => t.id === activeTab)!

  return (
    <section className="bg-amber-50 py-20">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-amber-900 mb-3">
            Lihat Langsung Tampilan Platform
          </h2>
          <p className="text-amber-800/70 text-base">
            Klik tab untuk melihat tampilan berbeda
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-amber-600 text-white shadow-md shadow-amber-200"
                  : "bg-white border border-amber-200 text-amber-800 hover:border-amber-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Preview area */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="bg-white border-2 border-amber-100 rounded-2xl p-10 text-center shadow-sm"
            >
              <div className="text-5xl mb-4">{currentTab.emoji}</div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">
                {currentTab.description}
              </h3>
              <p className="text-sm text-amber-800/70 max-w-md mx-auto leading-relaxed">
                {currentTab.preview}
              </p>
              <p className="text-xs text-amber-500 mt-6">
                Screenshot akan ditambahkan setelah halaman ini dibangun
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- DemoSection
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/DemoSection.tsx __tests__/landing/DemoSection.test.tsx
git commit -m "feat: add Demo section with animated tab switcher"
```

---

## Task 13: Testimoni Section

**Files:**
- Create: `components/landing/TestimoniSection.tsx`
- Create: `__tests__/landing/TestimoniSection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/TestimoniSection.test.tsx
import { render, screen } from "@testing-library/react"
import { TestimoniSection } from "@/components/landing/TestimoniSection"

describe("TestimoniSection", () => {
  test("renders section heading", () => {
    render(<TestimoniSection />)
    expect(screen.getByText(/Kata Pengurus Masjid/i)).toBeInTheDocument()
  })

  test("renders all 3 testimonials", () => {
    render(<TestimoniSection />)
    expect(screen.getByText("Ust. Ahmad Fauzi")).toBeInTheDocument()
    expect(screen.getByText("Pak Rudi Santoso")).toBeInTheDocument()
    expect(screen.getByText("Ibu Siti Rahayu")).toBeInTheDocument()
  })

  test("renders star ratings", () => {
    render(<TestimoniSection />)
    const ratings = screen.getAllByText("★★★★★")
    expect(ratings).toHaveLength(3)
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- TestimoniSection
```

- [ ] **Step 3: Buat TestimoniSection.tsx**

```tsx
// components/landing/TestimoniSection.tsx
"use client"

import { motion } from "framer-motion"
import type { Testimoni } from "@/types"

const TESTIMONIALS: Testimoni[] = [
  {
    id: "1",
    quote:
      "Sebelumnya kami catat keuangan di buku manual. Sekarang laporan bulanan langsung bisa dilihat jamaah secara transparan. Alhamdulillah.",
    name: "Ust. Ahmad Fauzi",
    role: "Bendahara",
    masjid: "Masjid Al-Ikhlas, Medan",
    initial: "A",
  },
  {
    id: "2",
    quote:
      "Donasi online via QRIS meningkat 3x lipat sejak pakai MasjidKu. Jamaah yang di luar kota pun bisa berdonasi dengan mudah.",
    name: "Pak Rudi Santoso",
    role: "Ketua DKM",
    masjid: "Masjid Ar-Rahman, Jakarta",
    initial: "R",
  },
  {
    id: "3",
    quote:
      "Pendataan jamaah yang tadinya ribet sekarang rapi dan bisa dicari kapan saja. Sangat membantu kerja sekretariat kami.",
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
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- TestimoniSection
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/TestimoniSection.tsx __tests__/landing/TestimoniSection.test.tsx
git commit -m "feat: add Testimoni section with 3 testimonial cards on dark amber background"
```

---

## Task 14: CTA Section

**Files:**
- Create: `components/landing/CTASection.tsx`
- Create: `__tests__/landing/CTASection.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/CTASection.test.tsx
import { render, screen } from "@testing-library/react"
import { CTASection } from "@/components/landing/CTASection"

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

describe("CTASection", () => {
  test("renders headline", () => {
    render(<CTASection />)
    expect(screen.getByText(/Daftarkan Masjid Anda Sekarang/i)).toBeInTheDocument()
  })

  test("renders Daftar Gratis button to /register", () => {
    render(<CTASection />)
    const link = screen.getByText(/Daftar Gratis Sekarang/i).closest("a")
    expect(link).toHaveAttribute("href", "/register")
  })

  test("renders Lihat Demo button to /al-ikhlas-demo", () => {
    render(<CTASection />)
    const link = screen.getByText(/Lihat Demo Masjid/i).closest("a")
    expect(link).toHaveAttribute("href", "/al-ikhlas-demo")
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- CTASection
```

- [ ] **Step 3: Buat CTASection.tsx**

```tsx
// components/landing/CTASection.tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"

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
          <Button
            asChild
            size="lg"
            className="bg-white text-amber-700 hover:bg-amber-50 font-black text-base rounded-xl shadow-lg px-8"
          >
            <Link href="/register">Daftar Gratis Sekarang →</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 font-bold text-base rounded-xl px-8"
          >
            <Link href="/al-ikhlas-demo">Lihat Demo Masjid</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- CTASection
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/CTASection.tsx __tests__/landing/CTASection.test.tsx
git commit -m "feat: add CTA section with dual action buttons on amber gradient"
```

---

## Task 15: Footer

**Files:**
- Create: `components/landing/Footer.tsx`
- Create: `__tests__/landing/Footer.test.tsx`

- [ ] **Step 1: Tulis test**

```tsx
// __tests__/landing/Footer.test.tsx
import { render, screen } from "@testing-library/react"
import { Footer } from "@/components/landing/Footer"

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

describe("Footer", () => {
  test("renders brand name", () => {
    render(<Footer />)
    expect(screen.getByText("MasjidKu")).toBeInTheDocument()
  })

  test("renders copyright", () => {
    render(<Footer />)
    expect(screen.getByText(/2025 MasjidKu/i)).toBeInTheDocument()
  })

  test("renders platform links", () => {
    render(<Footer />)
    expect(screen.getByText("Fitur")).toBeInTheDocument()
    expect(screen.getByText("Cara Kerja")).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Jalankan test — pastikan FAIL**

```bash
npm test -- Footer
```

- [ ] **Step 3: Buat Footer.tsx**

```tsx
// components/landing/Footer.tsx
import Link from "next/link"
import { MosqueIcon } from "@/components/landing/icons"

const FOOTER_LINKS = {
  Platform: [
    { label: "Fitur", href: "#fitur" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Demo", href: "/al-ikhlas-demo" },
    { label: "Daftar Gratis", href: "/register" },
  ],
  Dukungan: [
    { label: "Panduan", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Hubungi Kami", href: "mailto:halo@masjidku.id" },
  ],
  "Ikuti Kami": [
    { label: "Instagram", href: "#" },
    { label: "WhatsApp", href: "#" },
    { label: "YouTube", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-amber-950 pt-14 pb-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <MosqueIcon size={24} />
              <span className="font-extrabold text-amber-200 text-base">MasjidKu</span>
            </div>
            <p className="text-xs text-amber-400/70 leading-relaxed max-w-[180px]">
              Platform manajemen masjid digital untuk Indonesia yang transparan dan modern.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-xs text-amber-400/60 hover:text-amber-300 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-amber-800/50 pt-6 flex flex-col sm:flex-row justify-between gap-2 items-center">
          <p className="text-xs text-amber-500/50">
            © 2025 MasjidKu. Dibuat dengan ❤️ untuk kemajuan masjid Indonesia.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-amber-500/50 hover:text-amber-400 transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-xs text-amber-500/50 hover:text-amber-400 transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 4: Jalankan test — pastikan PASS**

```bash
npm test -- Footer
```

- [ ] **Step 5: Commit**

```bash
git add components/landing/Footer.tsx __tests__/landing/Footer.test.tsx
git commit -m "feat: add Footer with 4-column layout on dark amber background"
```

---

## Task 16: Landing Page Assembly + Placeholder Auth Pages

**Files:**
- Create: `app/(public)/page.tsx`
- Create: `app/(auth)/login/page.tsx`
- Create: `app/(auth)/register/page.tsx`

- [ ] **Step 1: Buat landing page**

```bash
# Pastikan direktori sudah ada
mkdir -p "app/(public)" "app/(auth)/login" "app/(auth)/register"
```

```tsx
// app/(public)/page.tsx
import { HeroSection } from "@/components/landing/HeroSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { StatsSection } from "@/components/landing/StatsSection"
import { DemoSection } from "@/components/landing/DemoSection"
import { TestimoniSection } from "@/components/landing/TestimoniSection"
import { CTASection } from "@/components/landing/CTASection"

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <DemoSection />
      <TestimoniSection />
      <CTASection />
    </>
  )
}
```

- [ ] **Step 2: Buat placeholder login page**

```tsx
// app/(auth)/login/page.tsx
import Link from "next/link"

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8 w-full max-w-sm text-center">
        <h1 className="text-2xl font-black text-amber-900 mb-2">Masuk ke MasjidKu</h1>
        <p className="text-sm text-amber-700/70 mb-6">
          Halaman login akan segera tersedia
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
```

- [ ] **Step 3: Buat placeholder register page**

```tsx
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
```

- [ ] **Step 4: Jalankan semua test sekaligus**

```bash
npm test
```

Expected: semua test PASS (tidak ada yang merah).

- [ ] **Step 5: Commit**

```bash
git add "app/(public)/page.tsx" "app/(auth)/login/page.tsx" "app/(auth)/register/page.tsx"
git commit -m "feat: assemble landing page from sections and add placeholder auth pages"
```

---

## Task 17: Build Verification

**Files:** tidak ada file baru

- [ ] **Step 1: Jalankan dev server dan cek visual**

```bash
npm run dev
```

Buka `http://localhost:3000` dan verifikasi:
- [ ] Navbar muncul sticky dengan logo mosque SVG
- [ ] Hero section: headline, 2 tombol CTA, preview dashboard
- [ ] Features: 6 card amber dengan icon SVG senada
- [ ] How It Works: 3 step di atas background amber gelap
- [ ] Stats: 4 angka besar
- [ ] Demo: tab switcher berfungsi (klik ganti konten)
- [ ] Testimoni: 3 card di background amber sangat gelap
- [ ] CTA: gradient amber dengan 2 tombol
- [ ] Footer: 4 kolom di background amber-950
- [ ] Scroll ke bawah: navbar berubah (backdrop blur aktif)

Buka `http://localhost:3000/login` → halaman placeholder login muncul.
Buka `http://localhost:3000/register` → halaman placeholder register muncul.

Ctrl+C untuk stop.

- [ ] **Step 2: Build production check**

```bash
npm run build
```

Expected output berakhir dengan:
```
✓ Compiled successfully
Route (app)                              Size     First Load JS
┌ ○ /                                   ...
├ ○ /login                              ...
└ ○ /register                           ...
```

Tidak boleh ada error merah. Warning tentang image optimization boleh diabaikan.

- [ ] **Step 3: Jalankan semua test final**

```bash
npm test -- --ci
```

Expected: semua test PASS.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete sub-project 1 — MasjidKu foundation and landing page MVP"
```

---

## Ringkasan Sub-Proyek 1

Setelah semua task selesai, yang sudah ada:

| Komponen | Status |
|---|---|
| Next.js 14 App Router setup | ✅ |
| Tailwind amber palette | ✅ |
| shadcn/ui dengan Button | ✅ |
| Framer Motion animations | ✅ |
| Supabase client (browser + server) | ✅ |
| Jest + React Testing Library | ✅ |
| SVG Icons library | ✅ |
| Navbar sticky | ✅ |
| Hero section | ✅ |
| Features section | ✅ |
| How It Works section | ✅ |
| Stats section | ✅ |
| Demo section (tabs) | ✅ |
| Testimoni section | ✅ |
| CTA section | ✅ |
| Footer | ✅ |
| Landing page (`/`) | ✅ |
| Placeholder auth pages | ✅ |

**Sub-proyek berikutnya:** Sub-Proyek 2 — Auth System + Onboarding Masjid  
*(Supabase Auth, login/register fungsional, middleware proteksi route, form pendaftaran masjid baru)*
