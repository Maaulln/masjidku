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
    const links = screen.getAllByText("Daftar Gratis")
    const link = links[0].closest("a")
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
