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
