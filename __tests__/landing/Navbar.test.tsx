import { render, screen } from "@testing-library/react"
import { Navbar } from "@/components/landing/Navbar"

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
