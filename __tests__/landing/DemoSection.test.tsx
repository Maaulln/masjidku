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

  test("first tab content shows by default", () => {
    render(<DemoSection />)
    expect(screen.getByText("Tampilan halaman publik yang dilihat jamaah dan donatur.")).toBeInTheDocument()
  })

  test("switching tab changes content", () => {
    render(<DemoSection />)
    fireEvent.click(screen.getByRole("button", { name: "Dashboard Pengurus" }))
    expect(screen.getByText("Panel kontrol lengkap untuk pengurus masjid.")).toBeInTheDocument()
  })
})
