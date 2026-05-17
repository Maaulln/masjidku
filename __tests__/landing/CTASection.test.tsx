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

  test("renders Daftar Gratis link to /register", () => {
    render(<CTASection />)
    const link = screen.getByText(/Daftar Gratis Sekarang/i).closest("a")
    expect(link).toHaveAttribute("href", "/register")
  })

  test("renders Lihat Demo link to /al-ikhlas-demo", () => {
    render(<CTASection />)
    const link = screen.getByText(/Lihat Demo Masjid/i).closest("a")
    expect(link).toHaveAttribute("href", "/al-ikhlas-demo")
  })
})
